/* Minimal static server for local preview. Run: node serve.js [port] */
'use strict';
const http = require('http');
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, 'dist');
const PORT = Number(process.argv[2]) || 8080;
const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.png': 'image/png',
  '.ico': 'image/x-icon'
};

/* Mirror the global and /assets/* blocks of dist/_headers so the local
   preview enforces the same CSP and cache policy as Cloudflare Pages. */
function headersFor(urlPath) {
  let text = '';
  try { text = fs.readFileSync(path.join(ROOT, '_headers'), 'utf8'); } catch (e) { return {}; }
  const blocks = {};
  let current = null;
  for (const line of text.split(/\r?\n/)) {
    if (!line.trim()) { current = null; continue; }
    if (!line.startsWith(' ')) { current = line.trim(); blocks[current] = {}; continue; }
    const i = line.indexOf(':');
    if (current && i > 0) blocks[current][line.slice(0, i).trim()] = line.slice(i + 1).trim();
  }
  const out = { ...(blocks['/*'] || {}) };
  if (urlPath.startsWith('/assets/')) Object.assign(out, blocks['/assets/*'] || {});
  return out;
}

http.createServer((req, res) => {
  const [rawPath, query] = req.url.split('?');
  let urlPath;
  try {
    urlPath = decodeURIComponent(rawPath);
  } catch (e) {
    res.writeHead(400, { 'Content-Type': 'text/plain; charset=utf-8' });
    return res.end('Bad Request');
  }
  const dirIndex = path.join(ROOT, urlPath, 'index.html');
  if (!urlPath.endsWith('/') && fs.existsSync(dirIndex)) {
    res.writeHead(301, { Location: urlPath + '/' + (query ? '?' + query : '') });
    return res.end();
  }
  if (urlPath.endsWith('/')) urlPath += 'index.html';
  let file = path.join(ROOT, urlPath);
  if (!file.startsWith(ROOT)) { res.writeHead(403, headersFor(urlPath)); return res.end('Forbidden'); }
  if (!fs.existsSync(file) && fs.existsSync(file + '.html')) file += '.html';
  if (!fs.existsSync(file) || fs.statSync(file).isDirectory()) {
    const notFound = path.join(ROOT, '404.html');
    res.writeHead(404, { ...headersFor(urlPath), 'Content-Type': TYPES['.html'] });
    return res.end(fs.existsSync(notFound) ? fs.readFileSync(notFound) : 'Not found');
  }
  res.writeHead(200, {
    ...headersFor(urlPath),
    'Content-Type': TYPES[path.extname(file)] || 'application/octet-stream'
  });
  fs.createReadStream(file).pipe(res);
}).listen(PORT, () => {
  console.log(`Serving ${ROOT} at http://localhost:${PORT}`);
});
