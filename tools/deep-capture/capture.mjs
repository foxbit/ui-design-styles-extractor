#!/usr/bin/env node
/**
 * deep-capture — captura de design system de sites e apps (inclusive autenticados).
 *
 * Uso:
 *   node capture.mjs <config.json>            # captura completa
 *   node capture.mjs <config.json> --login    # abre navegador visível p/ login manual e salva a sessão
 *   node capture.mjs <config.json> --only=tokens,screens,assets,variants
 *   node capture.mjs <config.json> --only=vars     # só variáveis CSS por tema (rápido)
 *   node capture.mjs <config.json> --only=index    # só regenera capture-output/screenshots/SCREENS.md
 *   node capture.mjs <config.json> --states=a,b    # refaz só esses estados (telas + picks), sem apagar o resto
 *
 * Saída (relativa à pasta do config, ver README):
 *   capture-output/   tokens, computed styles, regras CSS de estado, inventário, screenshots, variantes
 *   source-assets/    fontes, SVGs (ícones, ilustrações, gráficos, arquivos .svg)
 */
import { chromium } from 'playwright';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

const args = process.argv.slice(2);
const cfgPath = args.find((a) => !a.startsWith('--'));
if (!cfgPath) {
  console.error('uso: node capture.mjs <config.json> [--login] [--only=tokens,screens,assets,variants]');
  process.exit(1);
}
const cfg = JSON.parse(fs.readFileSync(cfgPath, 'utf8'));
const root = path.dirname(path.resolve(cfgPath));
const OUT = path.join(root, cfg.outDir || 'capture-output');
const ASSETS = path.join(root, cfg.assetsDir || 'source-assets');
const only = (args.find((a) => a.startsWith('--only=')) || '').slice(7).split(',').filter(Boolean);
const stateFilter = (args.find((a) => a.startsWith('--states=')) || '').slice(9).split(',').filter(Boolean);
const partial = stateFilter.length > 0; // re-captura só alguns estados: atualiza telas e picks, preserva o resto
const want = (k) => (partial ? ['screens', 'picks'].includes(k) : !only.length || only.includes(k));
const viewport = cfg.viewport || { width: 1440, height: 900 };
const shot = { type: 'jpeg', quality: 82, fullPage: ['light'], ...(cfg.screenshot || {}) };
const waitMs = cfg.waitMs ?? 2500;
const statePath = path.join(root, '.auth-state.json'); // nunca commitar (ver .gitignore)

const mkdir = (p) => fs.mkdirSync(p, { recursive: true });
const writeJson = (p, d) => { mkdir(path.dirname(p)); fs.writeFileSync(p, JSON.stringify(d, null, 2)); };
// normaliza o SVG antes de deduplicar: o mesmo ícone com width/class/id diferentes vira um arquivo só
const normalizeSvg = (m) => m
  .replace(/\s(class|style|width|height|id|aria-[\w-]+|role|focusable|data-[\w-]+)="[^"]*"/g, '')
  .replace(/\s+/g, ' ');
const hash = (s) => crypto.createHash('sha1').update(s).digest('hex').slice(0, 10);
const slug = (s) => s.replace(/^\/+|\/+$/g, '').replace(/[^a-z0-9]+/gi, '-').toLowerCase() || 'home';
const log = (...m) => console.log('[deep-capture]', ...m);

// ---------------------------------------------------------------- probes padrão (MUI + genéricos)
const DEFAULT_PROBES = [
  'body', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6',
  '.MuiTypography-h1', '.MuiTypography-h2', '.MuiTypography-h3', '.MuiTypography-h4', '.MuiTypography-h5', '.MuiTypography-h6',
  '.MuiTypography-subtitle1', '.MuiTypography-subtitle2', '.MuiTypography-body1', '.MuiTypography-body2',
  '.MuiTypography-caption', '.MuiTypography-overline',
  'button', '.MuiButton-root', '.MuiIconButton-root', '.MuiFab-root', '.MuiToggleButton-root',
  '.MuiCard-root', '.MuiCardHeader-title', '.MuiCardHeader-subheader', '.MuiPaper-root', '.MuiDialog-paper', '.MuiPopover-paper', '.MuiMenu-paper',
  '.MuiChip-root', '.MuiAvatar-root', '.MuiBadge-badge', '.MuiTooltip-tooltip', '.MuiAlert-root',
  '.MuiTableHead-root .MuiTableCell-root', '.MuiTableBody-root .MuiTableCell-root', '.MuiTableRow-root', '.MuiTablePagination-root',
  '.MuiOutlinedInput-root', '.MuiOutlinedInput-notchedOutline', '.MuiFilledInput-root', '.MuiInputLabel-root', '.MuiFormHelperText-root',
  '.MuiCheckbox-root', '.MuiRadio-root', '.MuiSwitch-root', '.MuiSwitch-track', '.MuiSwitch-thumb', '.MuiSlider-root',
  '.MuiTabs-root', '.MuiTab-root', '.MuiTabs-indicator', '.MuiBreadcrumbs-root', '.MuiPaginationItem-root',
  '.MuiLinearProgress-root', '.MuiLinearProgress-bar', '.MuiCircularProgress-root',
  '.MuiListItemButton-root', '.MuiMenuItem-root', '.MuiDivider-root', '.MuiDrawer-paper', '.MuiAppBar-root', '.MuiStepIcon-root',
  'header', 'nav', 'aside', 'main', 'a', 'input', 'table th', 'table td',
];
const PROPS = [
  'color', 'background-color', 'background-image', 'border-top', 'border-right', 'border-bottom', 'border-left', 'border-radius',
  'box-shadow', 'padding', 'height', 'min-height', 'width', 'gap', 'font-family', 'font-size', 'font-weight', 'line-height',
  'letter-spacing', 'text-transform', 'opacity', 'backdrop-filter', 'transition', 'outline', 'fill', 'stroke',
];

// ---------------------------------------------------------------- funções executadas dentro da página
function pageCollectTokens() {
  const blocks = {};
  const scoped = {};
  const names = new Set();
  const keyframes = [];
  const fontFaces = [];
  const walk = (rules, cond) => {
    for (const r of rules) {
      if (r.cssRules && !r.selectorText) { walk(r.cssRules, (cond ? cond + ' ' : '') + (r.conditionText || r.media?.mediaText || r.name || '')); }
      if (r.type === CSSRule.KEYFRAMES_RULE) keyframes.push(r.cssText);
      if (r.type === CSSRule.FONT_FACE_RULE) {
        const s = r.style;
        const src = s.getPropertyValue('src');
        fontFaces.push({
          family: s.getPropertyValue('font-family').replace(/["']/g, '').trim(),
          weight: s.getPropertyValue('font-weight') || '400', style: s.getPropertyValue('font-style') || 'normal',
          unicodeRange: s.getPropertyValue('unicode-range'), display: s.getPropertyValue('font-display'),
          urls: [...src.matchAll(/url\(["']?([^"')]+)["']?\)/g)].map((m) => new URL(m[1], r.parentStyleSheet?.href || location.href).href),
        });
      }
      if (!r.selectorText || !r.style) continue;
      const sel = r.selectorText;
      if (!/^(:root|html|body|\[data-|:where\(\[data-|\.dark|\.light)/.test(sel)) {
        // variáveis declaradas em componentes (ex.: --layout-nav-vertical-width no root do layout)
        for (let i = 0; i < r.style.length; i++) {
          const p = r.style[i];
          if (!p.startsWith('--')) continue;
          const v = r.style.getPropertyValue(p).trim();
          const list = (scoped[p] ||= []);
          if (list.length < 6 && !list.some((x) => x.value === v)) list.push({ value: v, selector: sel.slice(0, 160), ...(cond ? { media: cond } : {}) });
        }
        continue;
      }
      for (let i = 0; i < r.style.length; i++) {
        const p = r.style[i];
        if (!p.startsWith('--')) continue;
        const key = cond ? `@${cond} ${sel}` : sel;
        (blocks[key] ||= {})[p] = r.style.getPropertyValue(p).trim();
        names.add(p);
      }
    }
  };
  for (const s of document.styleSheets) { try { walk(s.cssRules, ''); } catch { /* cross-origin */ } }
  const cs = getComputedStyle(document.documentElement);
  const resolved = {};
  for (const n of [...names].sort()) resolved[n] = cs.getPropertyValue(n).trim();
  // resolve as variáveis de componente no próprio elemento onde são declaradas (ex.: --nav-item-root-height)
  const scopedResolved = {};
  for (const [n, list] of Object.entries(scoped)) {
    for (const { selector } of list) {
      let el = null;
      for (const part of selector.split(',')) {
        const sel = part.replace(/::?[\w-]+(\([^)]*\))?/g, '').trim();
        try { el = sel && document.querySelector(sel); } catch { el = null; }
        if (el) break;
      }
      const v = el && getComputedStyle(el).getPropertyValue(n).trim();
      if (v) { scopedResolved[n] = v; break; }
    }
  }
  return {
    scheme: document.documentElement.getAttribute('data-color-scheme') || document.documentElement.className,
    blocks, resolved, scoped, scopedResolved, keyframes, fontFaces,
    loadedFonts: [...document.fonts].filter((f) => f.status === 'loaded')
      .map((f) => ({ family: f.family.replace(/["']/g, ''), weight: f.weight, style: f.style, unicodeRange: f.unicodeRange })),
  };
}

function pageProbe({ probes, props, maxPerProbe }) {
  // índice: classe (css-xxxx / Mui* / prefixo do design system) -> regras CSS (inclui :hover, estados e dark)
  const idx = new Map();
  const walk = (rules, cond) => {
    for (const r of rules) {
      if (r.cssRules && !r.selectorText) walk(r.cssRules, r.conditionText || r.media?.mediaText || '');
      if (!r.selectorText) continue;
      for (const m of r.selectorText.matchAll(/\.([\w-]+)/g)) {
        if (!/^css-/.test(m[1])) continue;
        if (!idx.has(m[1])) idx.set(m[1], []);
        idx.get(m[1]).push(cond ? `@media ${cond} { ${r.cssText} }` : r.cssText);
      }
    }
  };
  for (const s of document.styleSheets) { try { walk(s.cssRules, ''); } catch { /* cross-origin */ } }
  const out = {};
  for (const sel of probes) {
    let els;
    try { els = [...document.querySelectorAll(sel)]; } catch { continue; }
    if (!els.length) continue;
    const seen = new Map();
    for (const el of els) {
      const cs = getComputedStyle(el);
      const style = {};
      for (const p of props) {
        const v = cs.getPropertyValue(p);
        if (v && !['none', 'normal', 'auto', '0px', 'rgba(0, 0, 0, 0)', 'all', '0px none rgb(0, 0, 0)'].includes(v)) style[p] = v;
      }
      const sig = JSON.stringify(style);
      if (seen.has(sig)) { seen.get(sig).count++; continue; }
      if (seen.size >= maxPerProbe) continue;
      const classes = [...el.classList];
      const rules = [...new Set(classes.filter((c) => idx.has(c)).flatMap((c) => idx.get(c)))];
      seen.set(sig, {
        count: 1, tag: el.tagName.toLowerCase(),
        classes: classes.filter((c) => !/^css-/.test(c)).join(' '),
        text: (el.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 48),
        style, rules: rules.slice(0, 40),
      });
    }
    out[sel] = [...seen.values()];
  }
  return out;
}

function pageInventory({ classPrefixes }) {
  const counts = {};
  for (const el of document.querySelectorAll('*')) {
    for (const c of el.classList) {
      if (classPrefixes.some((p) => c.startsWith(p))) counts[c] = (counts[c] || 0) + 1;
    }
  }
  return Object.fromEntries(Object.entries(counts).sort((a, b) => b[1] - a[1]));
}

function pageCollectVectors({ iconMaxSize }) {
  const inline = [];
  const svgs = [...document.querySelectorAll('svg')].filter((s) => !s.parentElement?.closest('svg'));
  for (const svg of svgs) {
    const r = svg.getBoundingClientRect();
    if (r.width === 0 && r.height === 0) continue;
    const cls = typeof svg.className === 'string' ? svg.className : svg.className.baseVal;
    const iconSet = (cls.match(/iconify--([\w-]+)/) || [])[1];
    const kind = /apexcharts/.test(cls) || svg.closest('.apexcharts-canvas') ? 'charts'
      : iconSet || Math.max(r.width, r.height) <= iconMaxSize ? 'icons' : 'illustrations';
    const clone = svg.cloneNode(true);
    if (!clone.getAttribute('xmlns')) clone.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
    // resolve currentColor/vars para que o arquivo fique fiel fora do app (mantém o original no manifesto)
    const color = getComputedStyle(svg).color;
    inline.push({
      kind, iconSet: iconSet || null, width: Math.round(r.width), height: Math.round(r.height),
      classes: cls.split(/\s+/).filter((c) => c && !/^css-/.test(c)).join(' '),
      parentClasses: [...(svg.parentElement?.classList || [])].filter((c) => !/^css-/.test(c)).join(' '),
      ariaLabel: svg.getAttribute('aria-label') || svg.closest('[aria-label]')?.getAttribute('aria-label') || null,
      currentColor: color,
      markup: clone.outerHTML,
    });
  }
  const urls = new Set();
  for (const img of document.querySelectorAll('img[src], image[href], use[href]')) {
    const u = img.getAttribute('src') || img.getAttribute('href');
    if (u && !u.startsWith('#') && !u.startsWith('data:')) urls.add(new URL(u, location.href).href);
  }
  for (const el of document.querySelectorAll('*')) {
    const cs = getComputedStyle(el);
    for (const p of ['background-image', 'mask-image', '-webkit-mask-image', 'list-style-image', 'border-image-source']) {
      const v = cs.getPropertyValue(p);
      if (!v || v === 'none') continue;
      for (const m of v.matchAll(/url\(["']?([^"')]+)["']?\)/g)) if (!m[1].startsWith('data:')) urls.add(new URL(m[1], location.href).href);
    }
  }
  return { inline, urls: [...urls] };
}

async function pageIconNames({ iconPrefixes }) {
  // lê os bundles JS em memória (não salva) e extrai os nomes de ícones Iconify referenciados (ex.: "solar:home-2-bold-duotone")
  const srcs = [...document.querySelectorAll('script[src]')].map((s) => s.src);
  for (const l of document.querySelectorAll('link[rel="modulepreload"][href]')) srcs.push(l.href);
  const re = new RegExp(`["'\`]((?:${iconPrefixes.join('|')}):[a-z0-9][a-z0-9-]*)["'\`]`, 'g');
  const names = new Set();
  for (const src of [...new Set(srcs)]) {
    try { const t = await (await fetch(src)).text(); for (const m of t.matchAll(re)) names.add(m[1]); } catch { /* ignora */ }
  }
  return [...names].sort();
}


function pagePick({ pick, props }) {
  // pick = { rótulo: "expressão JS que retorna um elemento (ou lista)" } — para elementos sem classe semântica (ex.: balão de chat)
  const out = {};
  const idx = new Map();
  const walk = (rules, cond) => {
    for (const r of rules) {
      if (r.cssRules && !r.selectorText) walk(r.cssRules, r.conditionText || r.media?.mediaText || '');
      if (!r.selectorText) continue;
      for (const m of r.selectorText.matchAll(/\.(css-[\w-]+)/g)) {
        if (!idx.has(m[1])) idx.set(m[1], []);
        idx.get(m[1]).push(cond ? `@media ${cond} { ${r.cssText} }` : r.cssText);
      }
    }
  };
  for (const s of document.styleSheets) { try { walk(s.cssRules, ''); } catch { /* cross-origin */ } }
  for (const [label, expr] of Object.entries(pick)) {
    let res;
    try { res = new Function(`return (${expr})`)(); } catch (e) { out[label] = { error: String(e) }; continue; }
    const all = res instanceof Element ? [res] : [...(res || [])];
    if (!all.length) { out[label] = { error: 'não encontrado' }; continue; }
    const seenSig = new Set();
    out[label] = all.map((el) => {
      const cs = getComputedStyle(el);
      const style = {};
      for (const p of [...props, 'max-width', 'min-width', 'margin', 'display', 'flex-direction', 'align-items', 'justify-content', 'position', 'top', 'right', 'bottom', 'left', 'z-index', 'overflow']) {
        const v = cs.getPropertyValue(p);
        if (v && !['none', 'normal', 'auto', '0px', 'rgba(0, 0, 0, 0)'].includes(v)) style[p] = v;
      }
      const r = el.getBoundingClientRect();
      return {
        tag: el.tagName.toLowerCase(), classes: [...el.classList].filter((c) => !/^css-/.test(c)).join(' '),
        text: (el.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 60),
        box: { x: Math.round(r.x), y: Math.round(r.y), w: Math.round(r.width), h: Math.round(r.height) },
        style, rules: [...new Set([...el.classList].filter((c) => idx.has(c)).flatMap((c) => idx.get(c)))].slice(0, 30),
      };
    }).filter((it) => {
      // mantém só variações visuais distintas (ex.: contato ativo × normal × não lido)
      const { width, height, ...visual } = it.style;
      const sig = JSON.stringify(visual);
      if (seenSig.has(sig)) return false;
      seenSig.add(sig);
      return true;
    }).slice(0, 8);
  }
  return out;
}

async function runAction(page, a) {
  // ações suportadas: click | hover | fill+text | press | eval | wait | scrollTop
  if (a.click) await page.click(a.click, { timeout: 8000 });
  if (a.hover) await page.hover(a.hover, { timeout: 8000 });
  if (a.fill) await page.fill(a.fill, a.text || '');
  if (a.press) await page.keyboard.press(a.press);
  if (a.eval) await page.evaluate((code) => new Function(code)(), a.eval);
  if (a.scrollTop) await page.evaluate(([sel, top]) => { const el = document.querySelector(sel); if (el) el.scrollTop = top; }, a.scrollTop);
  await page.waitForTimeout(a.wait ?? 500);
}

// ---------------------------------------------------------------- helpers de sessão
async function applyTheme(page, theme) {
  if (!theme) return;
  await page.evaluate((t) => {
    for (const [k, v] of Object.entries(t.localStorage || {})) {
      if (v && typeof v === 'object' && v.__merge) {
        let cur = {}; try { cur = JSON.parse(localStorage.getItem(k) || '{}'); } catch { /* vazio */ }
        localStorage.setItem(k, JSON.stringify({ ...cur, ...v.__merge }));
      } else localStorage.setItem(k, typeof v === 'string' ? v : JSON.stringify(v));
    }
  }, theme);
}

async function settle(page) {
  await page.waitForLoadState('networkidle', { timeout: 15000 }).catch(() => {});
  await page.waitForTimeout(waitMs);
  await page.evaluate(() => document.fonts.ready);
}

async function goto(page, url, theme) {
  await page.goto(url, { waitUntil: 'domcontentloaded' });
  if (theme?.htmlAttr) {
    await page.evaluate((a) => { for (const [k, v] of Object.entries(a)) document.documentElement.setAttribute(k, v); }, theme.htmlAttr);
  }
  await settle(page);
}

async function login(context) {
  const a = cfg.auth;
  if (!a) return;
  if (a.type === 'storage-state') return; // contexto já criado com a sessão salva
  const page = await context.newPage();
  await page.goto(new URL(a.url, cfg.baseUrl).href);
  if (a.type === 'prefilled-form') {
    // formulário de demo já preenchido pelo próprio site: só submete (nenhuma credencial passa por aqui)
    await page.waitForFunction((s) => [...document.querySelectorAll(s)].every((i) => i.value), a.waitFilled || 'input');
  } else if (a.type === 'form') {
    // credenciais vêm SOMENTE de variáveis de ambiente definidas por quem roda o script
    for (const [sel, envName] of Object.entries(a.fields || {})) {
      const v = process.env[envName];
      if (!v) throw new Error(`defina a variável de ambiente ${envName}`);
      await page.fill(sel, v);
    }
  }
  await page.click(a.submit || 'button[type=submit]');
  await page.waitForURL(new RegExp(a.successUrl || '.'), { timeout: 30000 });
  await page.close();
  log('login ok');
}

// ---------------------------------------------------------------- índice das telas (consulta futura)
function writeScreensIndex() {
  const themes = cfg.themes?.length ? cfg.themes : [{ name: 'default' }];
  const routes = cfg.routes || [{ name: 'home', path: '/' }];
  const shotsDir = path.join(OUT, 'screenshots');
  const ext = shot.type === 'png' ? 'png' : 'jpg';
  const rel = (t, n) => (fs.existsSync(path.join(shotsDir, t, n)) ? `[${t}](./${t}/${n})` : '—');
  const lines = [
    `# Telas capturadas — ${cfg.siteName || cfg.id}`, '',
    `Origem: ${cfg.baseUrl} · viewport ${viewport.width}×${viewport.height} · gerado por \`tools/deep-capture\` em ${new Date().toISOString().slice(0, 10)}`, '',
    `| Tela | Rota | ${themes.map((t) => t.name).join(' | ')} | Página inteira |`,
    `| :--- | :--- | ${themes.map(() => ':---:').join(' | ')} | :---: |`,
  ];
  for (const r of routes) {
    const n = r.name || slug(r.path);
    const full = themes.map((t) => rel(t.name, `${n}--full.${ext}`)).filter((x) => x !== '—').join(' · ') || '—';
    lines.push(`| ${n} | \`${r.path}\` | ${themes.map((t) => rel(t.name, `${n}.${ext}`)).join(' | ')} | ${full} |`);
    for (const st of r.states || []) {
      const sn = `${n}--${st.name}`;
      const vp = st.viewport ? ` (${st.viewport.width}×${st.viewport.height})` : '';
      lines.push(`| ↳ ${st.name}${vp} | ${st.description || `\`${st.path || r.path}\``} | ${themes.map((t) => rel(t.name, `${sn}.${ext}`)).join(' | ')} | ${themes.map((t) => rel(t.name, `${sn}--full.${ext}`)).filter((x) => x !== '—').join(' · ') || '—'} |`);
    }
  }
  if (cfg.variants?.length) {
    lines.push('', '## Variantes de configuração', '', '| Variante | Descrição | Arquivo |', '| :--- | :--- | :---: |');
    for (const v of cfg.variants) lines.push(`| ${v.name} | ${v.description || ''} | ${fs.existsSync(path.join(OUT, 'variants', `${v.name}.jpg`)) ? `[ver](../variants/${v.name}.jpg)` : '—'} |`);
  }
  mkdir(shotsDir);
  fs.writeFileSync(path.join(shotsDir, 'SCREENS.md'), lines.join('\n') + '\n');
  log('índice de telas →', path.join(path.relative(root, shotsDir), 'SCREENS.md'));
}


// ---------------------------------------------------------------- main
if (only.length === 1 && only[0] === 'index') { writeScreensIndex(); process.exit(0); }

const browser = await chromium.launch({ headless: !args.includes('--login') });

if (args.includes('--login')) {
  const ctx = await browser.newContext({ viewport });
  const p = await ctx.newPage();
  await p.goto(new URL(cfg.auth?.url || '/', cfg.baseUrl).href);
  log('Faça o login na janela aberta. Quando o app carregar, pressione ENTER aqui.');
  await new Promise((r) => process.stdin.once('data', r));
  await ctx.storageState({ path: statePath });
  log('sessão salva em', statePath);
  await browser.close();
  process.exit(0);
}

const context = await browser.newContext({
  viewport, deviceScaleFactor: cfg.deviceScaleFactor || 1,
  ...(cfg.auth?.type === 'storage-state' && fs.existsSync(statePath) ? { storageState: statePath } : {}),
});
await login(context);
const page = await context.newPage();
const themes = cfg.themes?.length ? cfg.themes : [{ name: 'default' }];
const routes = cfg.routes || [{ name: 'home', path: '/' }];
const probes = [...new Set([...(cfg.probes?.replaceDefaults ? [] : DEFAULT_PROBES), ...(cfg.probes?.extra || [])])];
const classPrefixes = cfg.classPrefixes || ['Mui', 'minimal__', 'iconify'];

// snapshot do localStorage logo após o login: cada tema/variante parte do mesmo estado
await page.goto(new URL(routes[0].path, cfg.baseUrl).href, { waitUntil: 'domcontentloaded' });
await settle(page);
const baseline = await page.evaluate(() => ({ ...localStorage }));
const restore = () => page.evaluate((b) => { for (const [k, v] of Object.entries(b)) localStorage.setItem(k, v); }, baseline);

const inventory = {};
const vectors = new Map(); // hash -> {meta, routes}
const assetUrls = new Map(); // url -> routes
const loadedFonts = new Map();
let fontFaces = [];

  // captura de uma "vista" (rota ou estado): screenshot, estilos computados, picks, inventário, vetores
async function captureView(theme, name, fullPage, pick) {
  if (want('screens')) {
    const dir = path.join(OUT, 'screenshots', theme.name);
    mkdir(dir);
    const ext = shot.type === 'png' ? 'png' : 'jpg';
    const opts = shot.type === 'png' ? { type: 'png' } : { type: 'jpeg', quality: shot.quality };
    await page.screenshot({ ...opts, path: path.join(dir, `${name}.${ext}`) });
    if (shot.fullPage.includes(theme.name) && fullPage) {
      await page.screenshot({ ...opts, fullPage: true, path: path.join(dir, `${name}--full.${ext}`) });
    }
  }

  if (want('tokens')) {
    const probed = await page.evaluate(pageProbe, { probes, props: PROPS, maxPerProbe: cfg.maxPerProbe || 6 });
    for (const [sel, items] of Object.entries(probed)) {
      const agg = (probeAgg[sel] ||= []);
      for (const it of items) {
        const sig = JSON.stringify(it.style);
        const found = agg.find((x) => JSON.stringify(x.style) === sig);
        if (found) { found.count += it.count; if (!found.routes.includes(name)) found.routes.push(name); }
        else if (agg.length < (cfg.maxPerProbeTotal || 12)) agg.push({ ...it, routes: [name] });
      }
    }
    if (theme === themes[0]) inventory[name] = await page.evaluate(pageInventory, { classPrefixes });
  }

  if (want('assets')) {
    const v = await page.evaluate(pageCollectVectors, { iconMaxSize: cfg.iconMaxSize || 40 });
    for (const s of v.inline) {
      const h = hash(normalizeSvg(s.markup));
      if (!vectors.has(h)) vectors.set(h, { ...s, hash: h, themes: [theme.name], routes: [name] });
      else {
        const e = vectors.get(h);
        if (!e.routes.includes(name)) e.routes.push(name);
        if (!e.themes.includes(theme.name)) e.themes.push(theme.name);
      }
    }
    for (const u of v.urls) assetUrls.set(u, [...new Set([...(assetUrls.get(u) || []), name])]);
    const t = await page.evaluate(pageCollectTokens);
    for (const f of t.loadedFonts) loadedFonts.set(`${f.family}|${f.weight}|${f.style}|${f.unicodeRange}`, f);
  }

  if (pick && (want('tokens') || want('picks'))) {
    const picked = await page.evaluate(pagePick, { pick, props: PROPS });
    ((picks[theme.name] ||= {})[name] = picked);
  }
}

const picks = {};
let probeAgg = {};
for (const theme of themes) {
  log('tema', theme.name);
  // aplica o tema numa página do app antes de navegar
  await page.goto(new URL(routes[0].path, cfg.baseUrl).href, { waitUntil: 'domcontentloaded' });
  await restore();
  await applyTheme(page, theme);

  probeAgg = {};
  // --only=vars: só tokens/variáveis (rápido), sem percorrer as rotas
  const themeRoutes = only.length === 1 && only[0] === 'vars' ? [] : routes;
  for (const route of themeRoutes) {
    const url = new URL(route.path, cfg.baseUrl).href;
    try { await goto(page, url, theme); } catch (e) { log('falha', route.path, e.message); continue; }
    const name = route.name || slug(route.path);
    const scheme = await page.evaluate(() => document.documentElement.getAttribute('data-color-scheme') || document.documentElement.className);
    log(' ', theme.name, name, `(html: ${scheme})`);

    if (!partial) await captureView(theme, name, route.fullPage !== false, route.pick);

    // estados interativos da tela (cliques, hover, digitação, outros viewports)
    for (const st of (route.states || []).filter((x) => !partial || stateFilter.includes(x.name))) {
      const label = `${name}--${st.name}`;
      try {
        if (st.viewport) await page.setViewportSize(st.viewport);
        await goto(page, new URL(st.path || route.path, cfg.baseUrl).href, theme);
        for (const act of st.actions || []) await runAction(page, act);
        await page.waitForTimeout(st.waitMs ?? 900);
        log('   estado', label);
        await captureView(theme, label, !!st.fullPage, st.pick);
      } catch (e) { log('estado falhou', label, e.message.split('\n')[0]); }
      if (st.viewport) await page.setViewportSize(viewport);
    }
  }

  if (partial && picks[theme.name]) {
    const f = path.join(OUT, 'picks', `${theme.name}.json`);
    const prev = fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, 'utf8')) : {};
    writeJson(f, { ...prev, ...picks[theme.name] });
  }
  if (want('tokens') || want('vars')) {
    await goto(page, new URL(routes[0].path, cfg.baseUrl).href, theme);
    const t = await page.evaluate(pageCollectTokens);
    writeJson(path.join(OUT, 'css-vars', `${theme.name}.json`), { scheme: t.scheme, resolved: t.resolved, scopedResolved: t.scopedResolved, scoped: t.scoped, blocks: t.blocks });
    if (themeRoutes.length) writeJson(path.join(OUT, 'computed', `${theme.name}.json`), probeAgg);
    if (picks[theme.name]) writeJson(path.join(OUT, 'picks', `${theme.name}.json`), picks[theme.name]);
    if (theme === themes[0]) {
      mkdir(OUT);
      fs.writeFileSync(path.join(OUT, 'keyframes.css'), [...new Set(t.keyframes)].join('\n\n'));
      fontFaces = t.fontFaces;
    }
  }
}

if (want('tokens') && !partial) writeJson(path.join(OUT, 'inventory.json'), inventory);

// ---------------------------------------------------------------- variantes (presets de cor, layout, contraste...)
if (want('variants') && cfg.variants?.length) {
  const results = [];
  for (const v of cfg.variants) {
    await page.goto(new URL(v.route || routes[0].path, cfg.baseUrl).href, { waitUntil: 'domcontentloaded' });
    await restore();
    await applyTheme(page, themes[0]);
    await applyTheme(page, v);
    await goto(page, new URL(v.route || routes[0].path, cfg.baseUrl).href, v);
    if (v.click) { await page.click(v.click).catch(() => log('clique falhou', v.click)); await page.waitForTimeout(1200); }
    const dir = path.join(OUT, 'variants');
    mkdir(dir);
    await page.screenshot({ type: 'jpeg', quality: shot.quality, path: path.join(dir, `${v.name}.jpg`) });
    const vars = await page.evaluate((names) => {
      const cs = getComputedStyle(document.documentElement);
      return Object.fromEntries(names.map((n) => [n, cs.getPropertyValue(n).trim()]));
    }, v.recordVars || []);
    results.push({ name: v.name, description: v.description, vars });
    log('variante', v.name);
  }
  await restore();
  writeJson(path.join(OUT, 'variants.json'), results);
}

// ---------------------------------------------------------------- assets: fontes, SVGs, nomes de ícones
if (want('assets')) {
  // 1) fontes efetivamente carregadas (casadas com as regras @font-face)
  const fontsDir = path.join(ASSETS, 'fonts');
  const fontManifest = [];
  const loaded = [...loadedFonts.values()];
  const faces = cfg.fonts?.downloadAll ? fontFaces : fontFaces.filter((f) => loaded.some((l) => l.family === f.family
    && (l.unicodeRange || 'U+0-10FFFF').replace(/\s/g, '') === (f.unicodeRange || 'U+0-10FFFF').replace(/\s/g, '')));
  for (const f of faces) {
    const url = f.urls.find((u) => /\.woff2(\?|$)/.test(u)) || f.urls[0];
    if (!url) continue;
    try {
      const res = await context.request.get(url);
      if (!res.ok()) throw new Error(res.status());
      const file = `${slug(f.family)}-${slug(String(f.weight))}-${f.style}-${hash(url)}${path.extname(new URL(url).pathname) || '.woff2'}`;
      mkdir(fontsDir);
      fs.writeFileSync(path.join(fontsDir, file), await res.body());
      fontManifest.push({ ...f, file: `fonts/${file}`, sourceUrl: url });
    } catch (e) { log('fonte falhou', url, e.message); }
  }
  writeJson(path.join(OUT, 'fonts.json'), { loaded, faces: fontManifest, allFaces: fontFaces.length });
  log('fontes', fontManifest.length);

  // 2) SVGs inline (ícones / ilustrações / gráficos)
  const svgManifest = [];
  for (const s of vectors.values()) {
    const sub = s.kind === 'icons' ? `icons/${s.iconSet || 'inline'}` : s.kind;
    const file = `svg/${sub}/${s.hash}.svg`;
    mkdir(path.join(ASSETS, 'svg', sub));
    fs.writeFileSync(path.join(ASSETS, file), s.markup);
    const { markup, ...meta } = s;
    svgManifest.push({ ...meta, file });
  }

  // 3) arquivos referenciados (img src / mask-image / background-image)
  const files = [];
  for (const [u, rts] of assetUrls) {
    const ext = path.extname(new URL(u).pathname).toLowerCase();
    const isVector = ext === '.svg';
    const entry = { url: u, routes: rts, type: ext.slice(1) || 'unknown' };
    if (isVector || cfg.downloadRaster) {
      try {
        const res = await context.request.get(u);
        if (!res.ok()) throw new Error(res.status());
        const rel = new URL(u).pathname.replace(/^\/+/, '');
        const file = path.join(isVector ? 'svg/files' : 'img', new URL(u).host === new URL(cfg.baseUrl).host ? rel : `${new URL(u).host}/${rel}`);
        mkdir(path.dirname(path.join(ASSETS, file)));
        fs.writeFileSync(path.join(ASSETS, file), await res.body());
        entry.file = file;
      } catch (e) { entry.error = String(e.message || e); }
    }
    files.push(entry);
  }
  writeJson(path.join(OUT, 'assets-manifest.json'), {
    inlineSvg: svgManifest,
    files,
    counts: {
      icons: svgManifest.filter((s) => s.kind === 'icons').length,
      illustrations: svgManifest.filter((s) => s.kind === 'illustrations').length,
      charts: svgManifest.filter((s) => s.kind === 'charts').length,
      svgFiles: files.filter((f) => f.type === 'svg').length,
      rasterReferenced: files.filter((f) => f.type !== 'svg').length,
    },
  });
  log('svg inline', svgManifest.length, '| arquivos', files.length);

  // 4) nomes de ícones Iconify referenciados nos bundles
  if (cfg.iconPrefixes?.length) {
    await goto(page, new URL(routes[0].path, cfg.baseUrl).href, themes[0]);
    const names = await page.evaluate(pageIconNames, { iconPrefixes: cfg.iconPrefixes });
    const bySet = {};
    for (const n of names) (bySet[n.split(':')[0]] ||= []).push(n);
    writeJson(path.join(OUT, 'icon-names.json'), { total: names.length, bySet });
    log('ícones iconify', names.length);
  }
}

if (want('screens')) writeScreensIndex();

await browser.close();
log('concluído →', path.relative(process.cwd(), OUT));
