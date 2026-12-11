#!/usr/bin/env node
// Zero-dependency static site generator.
//   node build.mjs            -> ./public  (production: clean URLs)
//   node build.mjs --preview  -> ./preview (links end in index.html so the
//                                site also works opened from disk or inside
//                                a sandboxed preview)
import { readFileSync, writeFileSync, mkdirSync, rmSync, cpSync, existsSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { makeCtx, layout } from './src/lib.mjs';
import { pages } from './src/pages.mjs';

const ROOT = dirname(fileURLToPath(import.meta.url));
const preview = process.argv.includes('--preview');
// --demo: same clean-URL site as production, plus a visible "not the official site" banner and noindex,
// for showing the owner on a public link before they have approved it.
const demo = process.argv.includes('--demo');
const OUT = join(ROOT, preview ? 'preview' : demo ? 'demo' : 'public');
const read = (p) => JSON.parse(readFileSync(join(ROOT, p), 'utf8'));

const config = read('site.config.json');
const images = read('src/data/images.json');
const credits = {};
if (existsSync(join(ROOT, 'assets-src/stock/credits.json'))) {
  for (const c of read('assets-src/stock/credits.json')) credits['stock/' + c.file.replace(/\.[a-z]+$/i, '')] = c;
}

rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT, { recursive: true });
cpSync(join(ROOT, 'src/assets'), join(OUT, 'assets'), { recursive: true });
if (existsSync(join(ROOT, 'src/static'))) cpSync(join(ROOT, 'src/static'), OUT, { recursive: true });

const today = new Date().toISOString().slice(0, 10);
const urls = [];

if (preview) {
  // The preview host cannot serve .glb: ship the model as base64 inside JSON instead.
  const glb = join(OUT, 'assets/models/coupe.glb');
  writeFileSync(join(OUT, 'assets/models/coupe.json'), JSON.stringify({ glb: readFileSync(glb).toString('base64') }));
  rmSync(glb);
}
for (const page of pages) {
  if (demo || (page.noindexIf && config.needsConfirmation[page.noindexIf])) page.noindex = true;
  const ctx = makeCtx({ config, images, credits, preview, demo, page });
  let html = layout(ctx, page.body(ctx));
  if (page.file && !preview) html = html.replace('<head>', '<head>\n<base href="/">');
  const file = page.file || join(page.path, 'index.html');
  const dest = join(OUT, file);
  mkdirSync(dirname(dest), { recursive: true });
  writeFileSync(dest, html);
  if (!page.noindex) urls.push(ctx.abs(page.path));
  console.log('built', '/' + (page.file || page.path));
}

writeFileSync(
  join(OUT, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u, i) => `  <url><loc>${u}</loc><lastmod>${today}</lastmod></url>`).join('\n')}
</urlset>
`
);

writeFileSync(
  join(OUT, 'robots.txt'),
  demo
    ? 'User-agent: *\nDisallow: /\n'
    : `User-agent: *
Allow: /

Sitemap: ${config.siteUrl.replace(/\/$/, '')}/sitemap.xml
`
);

writeFileSync(
  join(OUT, 'site.webmanifest'),
  JSON.stringify(
    {
      name: config.name,
      short_name: config.shortName,
      start_url: './',
      display: 'browser',
      background_color: '#0a0a0b',
      theme_color: '#0a0a0b',
      icons: [{ src: 'assets/img/brand/icon-512.png', sizes: '512x512', type: 'image/png' }],
    },
    null,
    2
  )
);

// Photo credits for the stock placeholders.
if (Object.keys(credits).length) {
  writeFileSync(
    join(OUT, 'assets/img/stock/CREDITS.txt'),
    'Placeholder photography from Unsplash (unsplash.com/license).\n\n' +
      Object.values(credits)
        .map((c) => `${c.file}: ${c.photographer} — ${c.photo_url}`)
        .join('\n') +
      '\n'
  );
}

console.log(`\n${pages.length} pages -> ${OUT}`);
