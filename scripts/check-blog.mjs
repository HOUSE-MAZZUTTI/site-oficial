#!/usr/bin/env node
// Verificação do blog — roda no CI e localmente com `npm run check:blog`.
//
// Falha (exit 1) quando:
//   - um slug aparece duas vezes no objeto `articles` (o segundo apaga o primeiro
//     em silêncio, e quem edita o primeiro não vê a mudança no site);
//   - uma capa, imagem de interior ou fallback aponta para arquivo que não existe
//     em /public.
// Avisa (sem falhar) quando um artigo está sem capa.
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const ROOT = process.cwd();
const FILE = path.join(ROOT, 'src/app/[locale]/blog/[slug]/articles.js');
const src = fs.readFileSync(FILE, 'utf8');

const errors = [];
const warnings = [];

// 1. Slugs duplicados (lidos do texto, porque o objeto carregado já perdeu o duplicado)
const keyRe = /^ {2}['"]([a-z0-9-]+)['"]: \{/;
const seen = new Map();
src.split('\n').forEach((line, i) => {
  const m = line.match(keyRe);
  if (!m) return;
  if (seen.has(m[1])) {
    errors.push(`slug duplicado "${m[1]}" nas linhas ${seen.get(m[1])} e ${i + 1} — vale só a última`);
  } else {
    seen.set(m[1], i + 1);
  }
});

// 2. Imagens que não existem
const { articles } = await import(pathToFileURL(FILE).href);
const exists = (p) => fs.existsSync(path.join(ROOT, 'public', decodeURI(p)));
for (const [slug, a] of Object.entries(articles)) {
  const imgs = [];
  if (a.cover) imgs.push(['capa', a.cover.src], ['fallback da capa', a.cover.fallback]);
  else warnings.push(`sem capa: ${slug}`);
  (a.interior || []).forEach((img, i) => {
    imgs.push([`interior ${i + 1}`, img.src], [`fallback do interior ${i + 1}`, img.fallback]);
    if (!img.alt) warnings.push(`interior ${i + 1} sem texto alternativo: ${slug}`);
  });
  if (a.cover && !a.cover.alt) warnings.push(`capa sem texto alternativo: ${slug}`);
  for (const [what, p] of imgs) {
    if (p && p.startsWith('/') && !exists(p)) errors.push(`${slug}: ${what} não existe → ${p}`);
  }
}

for (const w of warnings) console.log(`aviso: ${w}`);
for (const e of errors) console.log(`ERRO: ${e}`);
console.log(
  `\n${Object.keys(articles).length} artigos · ${errors.length} erro(s) · ${warnings.length} aviso(s)`,
);
process.exit(errors.length ? 1 : 0);
