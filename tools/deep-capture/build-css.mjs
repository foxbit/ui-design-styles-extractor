#!/usr/bin/env node
/**
 * Gera um CSS de tokens pronto para uso a partir da captura:
 *   - @font-face apontando para source-assets/fonts/
 *   - blocos originais de variáveis por tema (:root / [data-color-scheme=...] / .dark …)
 *   - variáveis de componentes/layout resolvidas (scopedResolved), com overrides por tema
 *
 * Uso: node build-css.mjs <pasta-do-estilo> <saida.css> [--exclude=regex] [--fonts-base=../source-assets/]
 *   --exclude  regex de variáveis a omitir (padrão: bibliotecas de terceiros como sonner/toast/apexcharts)
 */
import fs from 'node:fs';
import path from 'node:path';

const [dir, outFile] = process.argv.slice(2).filter((a) => !a.startsWith('--'));
if (!dir || !outFile) { console.error('uso: node build-css.mjs <pasta-do-estilo> <saida.css> [--exclude=regex]'); process.exit(1); }
const opt = (k, d) => (process.argv.find((a) => a.startsWith(`--${k}=`)) || '').split('=').slice(1).join('=') || d;
const exclude = new RegExp(opt('exclude', '^--(sonner|toast|normal-|success-|info-|warning-|error-|gray|border-radius|offset|width|gap|front|lift|scale|y$|initial|toasts|apexcharts|Badge|Grid|indicator|icon-color|list-padding|item-padding|tw-)'));
const cfg = JSON.parse(fs.readFileSync(path.join(dir, 'capture.config.json'), 'utf8'));
const OUT = path.join(dir, cfg.outDir || 'capture-output');
const read = (p) => (fs.existsSync(path.join(OUT, p)) ? JSON.parse(fs.readFileSync(path.join(OUT, p), 'utf8')) : null);
const themes = (cfg.themes || [{ name: 'default' }]);
const vars = Object.fromEntries(themes.map((t) => [t.name, read(`css-vars/${t.name}.json`)]).filter(([, v]) => v));
const t0 = themes[0].name;
const relFonts = path.relative(path.dirname(path.resolve(outFile)), path.join(path.resolve(dir), cfg.assetsDir || 'source-assets'));

const lines = [
  `/* ${cfg.siteName || cfg.id} — tokens gerados por tools/deep-capture/build-css.mjs a partir de ${path.relative(path.dirname(path.resolve(outFile)), OUT)}/ */`,
  `/* Origem: ${cfg.baseUrl} · temas: ${themes.map((t) => t.name).join(', ')} */`, '',
];

// 1) fontes
const fonts = read('fonts.json');
if (fonts?.faces?.length) {
  lines.push('/* ---------------------------------------------------------------- fontes */');
  for (const f of fonts.faces) {
    lines.push(`@font-face {\n  font-family: '${f.family}';\n  font-style: ${f.style};\n  font-weight: ${f.weight};\n  font-display: ${f.display || 'swap'};\n  src: url('${relFonts}/${f.file}') format('woff2');${f.unicodeRange ? `\n  unicode-range: ${f.unicodeRange};` : ''}\n}`);
  }
  lines.push('');
}

// 2) blocos de variáveis originais (iguais em todos os temas: vêm da mesma folha de estilo)
const blocks = vars[t0]?.blocks || {};
lines.push('/* ---------------------------------------------------------------- tokens por tema (blocos originais) */');
for (const [sel, decl] of Object.entries(blocks)) {
  const entries = Object.entries(decl).filter(([n]) => !exclude.test(n));
  if (!entries.length || /sonner|toast|\.css-/.test(sel)) continue;
  const isMedia = sel.startsWith('@');
  const [cond, selector] = isMedia ? [sel.slice(1, sel.indexOf(' ', 1) > 0 ? undefined : undefined), sel] : [null, sel];
  const body = entries.map(([n, v]) => `  ${n}: ${v};`).join('\n');
  lines.push(isMedia ? `/* ${selector} */\n${selector.replace(/^@/, '@media ')} {\n${body}\n}` : `${selector} {\n${body}\n}`);
  void cond;
}
lines.push('');

// 3) variáveis de componentes/layout resolvidas
const sr0 = vars[t0]?.scopedResolved || {};
const names = Object.keys(sr0).filter((n) => !exclude.test(n)).sort();
if (names.length) {
  lines.push('/* ---------------------------------------------------------------- layout / componentes (valores resolvidos) */');
  lines.push(`:root {\n${names.map((n) => `  ${n}: ${sr0[n]};`).join('\n')}\n}`);
  for (const t of themes.slice(1)) {
    const sr = vars[t.name]?.scopedResolved || {};
    const diff = names.filter((n) => sr[n] && sr[n] !== sr0[n]);
    if (!diff.length) continue;
    const sel = t.selector || `[data-color-scheme="${t.name}"]`;
    lines.push(`${sel} {\n${diff.map((n) => `  ${n}: ${sr[n]};`).join('\n')}\n}`);
  }
}

fs.mkdirSync(path.dirname(path.resolve(outFile)), { recursive: true });
fs.writeFileSync(outFile, lines.join('\n') + '\n');
console.log('[build-css]', outFile, `${(fs.statSync(outFile).size / 1024).toFixed(1)} KB`);
