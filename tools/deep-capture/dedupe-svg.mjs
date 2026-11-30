#!/usr/bin/env node
/**
 * Deduplica SVGs inline já salvos (mesmo desenho com width/class/id diferentes) e atualiza os manifestos.
 * Uso: node dedupe-svg.mjs <pasta-do-estilo>
 * Considera source-assets/svg/{icons,illustrations,charts} e todos os assets-manifest.json dentro de capture-output/.
 */
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

const dir = process.argv[2];
if (!dir) { console.error('uso: node dedupe-svg.mjs <pasta-do-estilo>'); process.exit(1); }
const ASSETS = path.join(dir, 'source-assets');
const normalize = (m) => m.replace(/\s(class|style|width|height|id|aria-[\w-]+|role|focusable|data-[\w-]+)="[^"]*"/g, '').replace(/\s+/g, ' ');
const walk = (d) => (fs.existsSync(d) ? fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)])) : []);

const files = ['icons', 'illustrations', 'charts'].flatMap((k) => walk(path.join(ASSETS, 'svg', k))).filter((f) => f.endsWith('.svg')).sort();
const canon = new Map(); // hash -> rel
const remap = new Map(); // rel antigo -> rel canônico
for (const f of files) {
  const rel = path.relative(ASSETS, f);
  const h = crypto.createHash('sha1').update(normalize(fs.readFileSync(f, 'utf8'))).digest('hex');
  if (!canon.has(h)) canon.set(h, rel);
  else remap.set(rel, canon.get(h));
}

const manifests = walk(path.join(dir, 'capture-output')).filter((f) => path.basename(f) === 'assets-manifest.json');
for (const m of manifests) {
  const data = JSON.parse(fs.readFileSync(m, 'utf8'));
  const merged = new Map();
  for (const s of data.inlineSvg) {
    const file = remap.get(s.file) || s.file;
    const e = merged.get(file);
    if (!e) merged.set(file, { ...s, file, duplicates: 0 });
    else {
      e.duplicates += 1;
      e.routes = [...new Set([...e.routes, ...s.routes])];
      e.themes = [...new Set([...e.themes, ...s.themes])];
    }
  }
  data.inlineSvg = [...merged.values()];
  const kinds = (k) => data.inlineSvg.filter((s) => s.kind === k).length;
  data.counts = { ...data.counts, icons: kinds('icons'), illustrations: kinds('illustrations'), charts: kinds('charts') };
  fs.writeFileSync(m, JSON.stringify(data, null, 2));
  console.log('[dedupe]', path.relative(dir, m), data.counts);
}
for (const rel of remap.keys()) fs.rmSync(path.join(ASSETS, rel));
console.log(`[dedupe] ${files.length} arquivos → ${canon.size} únicos (${remap.size} removidos)`);
