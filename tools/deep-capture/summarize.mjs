#!/usr/bin/env node
/**
 * Gera resumos legíveis (para pessoas e LLMs) a partir da saída do capture.mjs:
 *   capture-output/COMPONENTS.md  — specs condensadas por componente (light e dark lado a lado) + regras de estado
 *   capture-output/TOKENS.md      — paleta, tipografia, sombras, opacidades, variáveis de layout
 *   capture-output/ASSETS.md      — fontes, ícones (por coleção), ilustrações, gráficos e arquivos SVG
 *
 * Uso: node summarize.mjs <pasta-do-estilo> [config]   (ex.: ../../styles/minimals.cc capture.chat.config.json)
 */
import fs from 'node:fs';
import path from 'node:path';

const dir = process.argv[2];
if (!dir) { console.error('uso: node summarize.mjs <pasta-do-estilo>'); process.exit(1); }
const cfg = JSON.parse(fs.readFileSync(path.join(dir, process.argv[3] || 'capture.config.json'), 'utf8'));
const OUT = path.join(dir, cfg.outDir || 'capture-output');
const read = (p) => (fs.existsSync(path.join(OUT, p)) ? JSON.parse(fs.readFileSync(path.join(OUT, p), 'utf8')) : null);
const themes = (cfg.themes || [{ name: 'default' }]).map((t) => t.name);

// ---------------------------------------------------------------- helpers de formatação
const hex = (rgb) => {
  const m = String(rgb).match(/rgba?\((\d+),\s*(\d+),\s*(\d+)(?:,\s*([\d.]+))?\)/);
  if (!m) return rgb;
  const h = '#' + [m[1], m[2], m[3]].map((n) => (+n).toString(16).padStart(2, '0')).join('').toUpperCase();
  return m[4] !== undefined && +m[4] < 1 ? `${h}/${Math.round(+m[4] * 100)}%` : h;
};
const colors = (s) => String(s).replace(/rgba?\([^)]+\)/g, (c) => hex(c));
const fontShort = (st) => {
  const fam = (st['font-family'] || '').split(',')[0].replace(/"/g, '');
  return [st['font-weight'], st['font-size'] && `${st['font-size']}/${st['line-height'] || 'normal'}`, fam,
    st['letter-spacing'] && `ls ${st['letter-spacing']}`, st['text-transform'] && st['text-transform']].filter(Boolean).join(' ');
};
const border = (st) => {
  const sides = ['border-top', 'border-right', 'border-bottom', 'border-left'].map((k) => st[k]).filter((v) => v && !/^0px/.test(v));
  if (!sides.length) return '';
  const uniq = [...new Set(sides)];
  return uniq.length === 1 && sides.length === 4 ? colors(uniq[0]) : ['T', 'R', 'B', 'L'].map((s, i) => {
    const v = st[['border-top', 'border-right', 'border-bottom', 'border-left'][i]];
    return v && !/^0px/.test(v) ? `${s}:${colors(v)}` : null;
  }).filter(Boolean).join(' ');
};
const spec = (st) => [
  st.color && `cor ${hex(st.color)}`,
  st['background-color'] && `bg ${hex(st['background-color'])}`,
  st['background-image'] && `bgimg ${colors(st['background-image']).slice(0, 90)}`,
  border(st) && `borda ${border(st)}`,
  st['border-radius'] && `raio ${st['border-radius']}`,
  st['box-shadow'] && `sombra ${colors(st['box-shadow']).slice(0, 140)}`,
  st.padding && `pad ${st.padding}`,
  (st.height || st['min-height']) && `h ${st.height || st['min-height']}`,
  st.gap && `gap ${st.gap}`,
  st['font-size'] && `fonte ${fontShort(st)}`,
  st.opacity && `opac ${st.opacity}`,
  st['backdrop-filter'] && `backdrop ${st['backdrop-filter']}`,
  st.transition && `trans ${st.transition.slice(0, 80)}`,
].filter(Boolean).join(' · ');
const stateRules = (rules) => rules.filter((r) => /:hover|:focus|Mui-(selected|focused|active|checked|disabled|expanded|error)|data-color-scheme="dark"|@media/.test(r))
  .map((r) => colors(r).replace(/\.css-[\w-]+/g, '&').slice(0, 260));

// ---------------------------------------------------------------- COMPONENTS.md
const computed = Object.fromEntries(themes.map((t) => [t, read(`computed/${t}.json`) || {}]));
const sels = [...new Set(themes.flatMap((t) => Object.keys(computed[t])))];
const lines = [`# Componentes — ${cfg.siteName || cfg.id}`, '',
  'Resumo gerado por `tools/deep-capture/summarize.mjs` a partir de `computed/<tema>.json`. Cores em HEX (alfa em %). ',
  '`&` = a própria classe do componente nas regras de estado. Dados brutos completos (incluindo todas as regras CSS) em `computed/`.', ''];
for (const sel of sels) {
  lines.push(`## \`${sel}\``, '');
  for (const t of themes) {
    const items = computed[t][sel];
    if (!items?.length) continue;
    lines.push(`**${t}**`, '');
    for (const it of items.slice(0, 8)) {
      const variant = it.classes.split(' ').filter((c) => /(contained|outlined|soft|text|size|color|variant|elevation|minimal__)/i.test(c)).slice(0, 5).join(' ');
      lines.push(`- ×${it.count} ${variant ? `\`${variant}\`` : ''} ${it.text ? `“${it.text.slice(0, 30)}”` : ''} — ${spec(it.style)}`);
    }
    const states = [...new Set(items.flatMap((it) => stateRules(it.rules || [])))].slice(0, 10);
    if (states.length && t === themes[0]) {
      lines.push('', '  <details><summary>regras de estado</summary>', '', '```css', ...states, '```', '  </details>');
    }
    lines.push('');
  }
}
fs.writeFileSync(path.join(OUT, 'COMPONENTS.md'), lines.join('\n'));

// ---------------------------------------------------------------- TOKENS.md
const vars = Object.fromEntries(themes.map((t) => [t, read(`css-vars/${t}.json`)]).filter(([, v]) => v));
if (Object.keys(vars).length) {
  const t0 = themes.find((t) => vars[t]);
  const names = Object.keys(vars[t0].resolved).filter((n) => !/Channel$/.test(n));
  const group = (re) => names.filter((n) => re.test(n));
  const row = (n) => `| \`${n}\` | ${themes.filter((t) => vars[t]).map((t) => `\`${(vars[t].resolved[n] || '').slice(0, 120) || '—'}\``).join(' | ')} |`;
  const head = `| Variável | ${themes.filter((t) => vars[t]).join(' | ')} |\n| :--- | ${themes.filter((t) => vars[t]).map(() => ':---').join(' | ')} |`;
  const sections = [
    ['Paleta principal', /^--palette-(primary|secondary|info|success|warning|error)-/],
    ['Cinzas', /^--palette-grey-/],
    ['Texto, fundo, divisor, ação', /^--palette-(text|background|divider|action|common|shared)/],
    ['Paletas de componentes (MUI)', /^--palette-[A-Z]/],
    ['Tipografia', /^--font-/],
    ['Sombras customizadas', /^--customShadows-/],
    ['Sombras MUI (0–24)', /^--shadows-/],
    ['Opacidades', /^--opacity-/],
    ['Forma / outros', /^--(shape|spacing|zIndex|border-radius)/],
  ];
  const tl = [`# Tokens — ${cfg.siteName || cfg.id}`, '', 'Valores resolvidos no `<html>` de cada tema (`css-vars/<tema>.json → resolved`). Variáveis `*Channel` omitidas (são os mesmos valores em `R G B`).', ''];
  for (const [title, re] of sections) {
    const g = group(re);
    if (!g.length) continue;
    tl.push(`## ${title}`, '', head, ...g.map(row), '');
  }
  const sr = vars[t0].scopedResolved || {};
  const srNames = Object.keys(sr).filter((n) => !/^--(tw-|sonner|toast|normal|gray|offset|width|gap|border-radius|front|lift|scale|y\b)/.test(n)).sort();
  if (srNames.length) {
    const ths = themes.filter((t) => vars[t]);
    tl.push('## Variáveis de componentes/layout resolvidas', '', 'Valor final calculado no elemento onde a variável é declarada (layout, navegação, header…).', '',
      `| Variável | ${ths.join(' | ')} |`, `| :--- | ${ths.map(() => ':---').join(' | ')} |`,
      ...srNames.map((n) => `| \`${n}\` | ${ths.map((t) => `\`${(vars[t].scopedResolved?.[n] || '—').slice(0, 80)}\``).join(' | ')} |`), '');
  }
  const scoped = vars[t0].scoped || {};
  const sc = Object.entries(scoped).filter(([n]) => !/^--(tw-|sonner|toast)/.test(n) && !sr[n]);
  if (sc.length) {
    tl.push('## Variáveis declaradas em componentes (escopo local)', '', '| Variável | Valor(es) | Onde |', '| :--- | :--- | :--- |');
    for (const [n, list] of sc.slice(0, 200)) tl.push(`| \`${n}\` | ${list.map((x) => `\`${x.value.slice(0, 80)}\``).join('<br>')} | ${list.map((x) => `\`${(x.media ? `@${x.media} ` : '') + x.selector.slice(0, 50)}\``).join('<br>')} |`);
    tl.push('');
  }
  const variants = read('variants.json');
  if (variants?.length) {
    tl.push('## Variantes de configuração', '');
    for (const v of variants) {
      const kv = Object.entries(v.vars || {}).map(([k, val]) => `\`${k.replace('--palette-', '')}\` ${val}`).join(' · ');
      tl.push(`- **${v.name}** — ${v.description || ''}${kv ? ` — ${kv}` : ''}`);
    }
    tl.push('');
  }
  fs.writeFileSync(path.join(OUT, 'TOKENS.md'), tl.join('\n'));
}

// ---------------------------------------------------------------- PICKS.md (elementos escolhidos por expressão: chat, kanban…)
const picks = Object.fromEntries(themes.map((t) => [t, read(`picks/${t}.json`)]).filter(([, v]) => v));
if (Object.keys(picks).length) {
  const pl = [`# Elementos específicos (picks) — ${cfg.siteName || cfg.id}`, '',
    'Specs de elementos sem classe semântica, coletados em cada estado da tela (`picks/<tema>.json`). Por elemento: variações visuais distintas, estado onde aparecem e regras de estado.', ''];
  const labels = [...new Set(Object.values(picks).flatMap((views) => Object.values(views).flatMap((v) => Object.keys(v))))];
  for (const label of labels) {
    pl.push(`## ${label}`, '');
    for (const t of Object.keys(picks)) {
      const variants = new Map();
      for (const [view, data] of Object.entries(picks[t])) {
        const items = Array.isArray(data[label]) ? data[label] : [];
        for (const it of items) {
          const { width, height, top, left, right, bottom, ...visual } = it.style;
          const sig = JSON.stringify(visual);
          if (!variants.has(sig)) variants.set(sig, { ...it, views: [view] });
          else if (!variants.get(sig).views.includes(view)) variants.get(sig).views.push(view);
        }
      }
      if (!variants.size) continue;
      pl.push(`**${t}**`, '');
      for (const it of [...variants.values()].slice(0, 8)) {
        const extra = ['max-width', 'display', 'flex-direction', 'align-items', 'justify-content', 'position', 'z-index']
          .filter((k) => it.style[k]).map((k) => `${k} ${it.style[k]}`).join(' · ');
        pl.push(`- ${it.box ? `${it.box.w}×${it.box.h}` : ''} ${it.text ? `“${it.text.slice(0, 32)}”` : ''} — ${spec(it.style)}${extra ? ` · ${extra}` : ''}`);
        pl.push(`  - visto em: ${it.views.slice(0, 6).join(', ')}${it.views.length > 6 ? '…' : ''}`);
      }
      const states = [...new Set([...variants.values()].flatMap((it) => stateRules(it.rules || [])))].slice(0, 8);
      if (states.length && t === Object.keys(picks)[0]) pl.push('', '  <details><summary>regras de estado</summary>', '', '```css', ...states, '```', '  </details>');
      pl.push('');
    }
  }
  fs.writeFileSync(path.join(OUT, 'PICKS.md'), pl.join('\n'));
}

// ---------------------------------------------------------------- ASSETS.md
const assets = read('assets-manifest.json');
const fonts = read('fonts.json');
const icons = read('icon-names.json');
if (assets || fonts) {
  const al = [`# Assets — ${cfg.siteName || cfg.id}`, ''];
  if (fonts) {
    al.push('## Fontes carregadas', '', '| Família | Peso | Estilo | Subset | Arquivo |', '| :--- | :--- | :--- | :--- | :--- |');
    for (const f of fonts.faces) al.push(`| ${f.family} | ${f.weight} | ${f.style} | \`${(f.unicodeRange || '').slice(0, 28)}\` | [${path.basename(f.file)}](../source-assets/${f.file}) |`);
    al.push('');
  }
  if (assets) {
    const c = assets.counts;
    al.push('## Vetores', '', `Ícones inline: **${c.icons}** · Ilustrações: **${c.illustrations}** · Gráficos (SVG): **${c.charts}** · Arquivos .svg: **${c.svgFiles}** · Raster referenciados (não baixados): **${c.rasterReferenced}**`, '');
    const bySet = {};
    for (const s of assets.inlineSvg.filter((x) => x.kind === 'icons')) (bySet[s.iconSet || 'inline'] ||= []).push(s);
    al.push('### Ícones inline por coleção', '', '| Coleção | Qtde | Pasta |', '| :--- | ---: | :--- |');
    for (const [k, list] of Object.entries(bySet).sort((a, b) => b[1].length - a[1].length)) al.push(`| ${k} | ${list.length} | [\`svg/icons/${k}/\`](../source-assets/svg/icons/${k}/) |`);
    al.push('');
    const ill = assets.inlineSvg.filter((x) => x.kind === 'illustrations');
    if (ill.length) {
      al.push('### Ilustrações inline', '', '| Arquivo | Tamanho | Telas | Classes |', '| :--- | :--- | :--- | :--- |');
      for (const s of ill) al.push(`| [${path.basename(s.file)}](../source-assets/${s.file}) | ${s.width}×${s.height} | ${s.routes.slice(0, 4).join(', ')} | \`${(s.parentClasses || s.classes).slice(0, 60)}\` |`);
      al.push('');
    }
    const charts = assets.inlineSvg.filter((x) => x.kind === 'charts');
    if (charts.length) {
      al.push('### Gráficos (SVG renderizado)', '', '| Arquivo | Tamanho | Tema | Tela |', '| :--- | :--- | :--- | :--- |');
      for (const s of charts) al.push(`| [${path.basename(s.file)}](../source-assets/${s.file}) | ${s.width}×${s.height} | ${s.themes.join(', ')} | ${s.routes.slice(0, 3).join(', ')} |`);
      al.push('');
    }
    const files = assets.files.filter((f) => f.type === 'svg');
    if (files.length) {
      al.push('### Arquivos .svg referenciados', '', '| Arquivo | Telas |', '| :--- | :--- |');
      for (const f of files) al.push(`| ${f.file ? `[${f.file.replace(/^svg\/files\//, '')}](../source-assets/${f.file})` : `${f.url} (${f.error})`} | ${f.routes.slice(0, 4).join(', ')} |`);
      al.push('');
    }
  }
  if (icons) {
    al.push('## Nomes de ícones Iconify encontrados nos bundles', '', `Total: **${icons.total}**. Use com \`@iconify/react\`: \`<Icon icon="solar:home-2-bold-duotone" />\`.`, '');
    for (const [set, list] of Object.entries(icons.bySet)) al.push(`<details><summary><b>${set}</b> (${list.length})</summary>`, '', list.map((n) => `\`${n}\``).join(' '), '', '</details>', '');
  }
  fs.writeFileSync(path.join(OUT, 'ASSETS.md'), al.join('\n'));
}
console.log('[summarize] COMPONENTS.md, TOKENS.md, PICKS.md, ASSETS.md →', OUT);
