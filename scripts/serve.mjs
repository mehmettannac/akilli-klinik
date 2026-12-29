// Yerel sunucu: GitHub Pages gibi /akilli-klinik/ altında yayınlar ve 404.html gösterir.
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import { gzipSync } from 'node:zlib';
const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.png': 'image/png', '.woff2': 'font/woff2', '.xml': 'application/xml', '.txt': 'text/plain; charset=utf-8' };
createServer(async (req, res) => {
  let p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  if (p === '/') return res.writeHead(302, { location: '/akilli-klinik/' }).end();
  p = normalize(p.replace(/^\/akilli-klinik/, ''));
  if (p.endsWith('/')) p += 'index.html';
  let status = 200, body, ext = extname(p);
  try { body = await readFile(join('docs', p)); } catch { status = 404; ext = '.html'; body = await readFile('docs/404.html'); }
  const zip = /html|css|js|svg|xml|txt/.test(ext);
  res.writeHead(status, { 'content-type': types[ext] || 'application/octet-stream', 'cache-control': 'max-age=600', ...(zip && { 'content-encoding': 'gzip' }) });
  res.end(zip ? gzipSync(body) : body);
}).listen(4173, () => console.log('http://localhost:4173/akilli-klinik/'));
