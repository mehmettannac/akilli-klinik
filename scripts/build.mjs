// Bağımlılıksız statik derleyici: src/ içindeki bileşenleri docs/ klasörüne HTML olarak yazar.
import { mkdir, writeFile, readFile, cp, rm, readdir } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { build } from 'esbuild';
import { layout } from '../src/layout.mjs';
import { routes, LANGS, url } from '../src/site.mjs';

const out = 'docs';
await rm(out, { recursive: true, force: true });
await cp('public', out, { recursive: true });
await cp('src/js', join(out, 'js'), { recursive: true });
// 3B tur, Three.js ile tek dosyada birleştirilir. Diğer betikler olduğu gibi kopyalanır.
await build({ entryPoints: ['src/js/tour.js'], outfile: join(out, 'js/tour.js'), bundle: true, minify: true, format: 'esm', target: 'es2022', legalComments: 'eof', allowOverwrite: true });

const css = ['tokens', 'base', 'components', 'pages', 'depth'];
const parts = await Promise.all(css.map((f) => readFile(`src/css/${f}.css`, 'utf8').catch(() => '')));
const min = parts.join('\n').replace(/\/\*[\s\S]*?\*\//g, '').replace(/\s*\n\s*/g, '\n').trim();
await writeFile(join(out, 'style.css'), min);

const have = new Set(await readdir('src/pages'));
for (const id of Object.keys(routes)) {
  if (!have.has(`${id}.mjs`)) continue;
  const { default: page } = await import(`../src/pages/${id}.mjs`);
  for (const lang of LANGS) {
    const file = join(out, routes[id][lang]);
    await mkdir(dirname(file), { recursive: true });
    await writeFile(file, layout(id, lang, page));
  }
}

const ids = Object.keys(routes).filter((id) => id !== '404');
await writeFile(join(out, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${ids.flatMap((id) => LANGS.map((l) => `<url><loc>${url(id, l)}</loc>${LANGS.map((a) => `<xhtml:link rel="alternate" hreflang="${a}" href="${url(id, a)}"/>`).join('')}</url>`)).join('\n')}
</urlset>
`);
await writeFile(join(out, '.nojekyll'), '');
console.log('docs/ hazır');
