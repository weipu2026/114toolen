/* Static SEO / structure audit. Run after `node build.js`: node test/seo.js */
'use strict';

const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..', 'dist');
const SITE = require('../data/tools.js').site;

let failures = 0;
const fail = (msg) => { console.log('FAIL ' + msg); failures++; };

function walk(dir, out = []) {
  for (const name of fs.readdirSync(dir)) {
    if (name === 'assets' || name === '.preview' || name === 'node_modules' || name === '.git') continue;
    const p = path.join(dir, name);
    const st = fs.statSync(p);
    if (st.isDirectory()) walk(p, out);
    else out.push(p);
  }
  return out;
}

const files = walk(ROOT);
const pages = files.filter(f => f.endsWith('index.html'));
const read = f => fs.readFileSync(f, 'utf8');
const decode = s => s.replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>')
  .replace(/&quot;/g, '"').replace(/&#39;/g, "'");

const titles = new Map();
const descs = new Map();

for (const f of pages) {
  const rel = path.relative(ROOT, f).replace(/\\/g, '/');
  const html = read(f);

  const title = decode((html.match(/<title>([\s\S]*?)<\/title>/) || [])[1] || '');
  const desc = decode((html.match(/<meta name="description" content="([^"]*)"/) || [])[1] || '');
  const canonical = (html.match(/<link rel="canonical" href="([^"]*)"/) || [])[1] || '';

  if (title.length < 25 || title.length > 65) fail(`${rel} title length ${title.length}`);
  if (desc.length < 70 || desc.length > 168) fail(`${rel} description length ${desc.length}`);
  if (!canonical.startsWith(SITE.domain.replace(/\/$/, '') + '/')) fail(`${rel} canonical not absolute`);
  if (!canonical.endsWith(rel === 'index.html' ? '/' : '/' + rel.replace(/index\.html$/, ''))) {
    fail(`${rel} canonical path mismatch: ${canonical}`);
  }
  if ((html.match(/<h1[\s>]/g) || []).length !== 1) fail(`${rel} h1 count`);
  if (!/<html lang="en"/.test(html)) fail(`${rel} missing lang`);
  if (!/name="viewport"/.test(html)) fail(`${rel} missing viewport`);
  if (!/property="og:image"/.test(html)) fail(`${rel} missing og:image`);
  if (!/name="twitter:card" content="summary_large_image"/.test(html)) fail(`${rel} twitter card`);
  if ((html.match(/<link rel="canonical"/g) || []).length !== 1) fail(`${rel} canonical count`);
  if (!/name="robots" content="index, follow, max-image-preview:large/.test(html)) fail(`${rel} robots meta`);
  if (!/hreflang="en"/.test(html) || !/hreflang="x-default"/.test(html)) fail(`${rel} hreflang`);
  if (/Toolbase|toolbase\.example|hello@toolbase/.test(html)) fail(`${rel} placeholder brand`);

  const ogImage = (html.match(/property="og:image" content="([^"]*)"/) || [])[1] || '';
  if (!ogImage.startsWith(SITE.domain.replace(/\/$/, '') + '/')) fail(`${rel} og:image not absolute`);

  const words = html
    .replace(/<script[\s\S]*?<\/script>/g, '')
    .replace(/<style[\s\S]*?<\/style>/g, '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&[a-z]+;/g, ' ')
    .split(/\s+/).filter(Boolean).length;
  if (words < 110) fail(`${rel} thin content (${words} words)`);

  if (titles.has(title)) fail(`${rel} duplicate title with ${titles.get(title)}`);
  titles.set(title, rel);
  if (descs.has(desc)) fail(`${rel} duplicate description with ${descs.get(desc)}`);
  descs.set(desc, rel);

  // JSON-LD must parse, and FAQ questions must exist as visible summaries.
  const blocks = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)];
  if (!blocks.length) fail(`${rel} no JSON-LD`);
  for (const b of blocks) {
    let data;
    try { data = JSON.parse(b[1]); } catch (e) { fail(`${rel} JSON-LD parse: ${e.message}`); continue; }
    const graph = data['@graph'] || [data];
    for (const node of graph) {
      if (node['@type'] === 'FAQPage') {
        const visible = new Set([...html.matchAll(/<summary>([\s\S]*?)<\/summary>/g)].map(m => decode(m[1])));
        for (const q of node.mainEntity) {
          if (!visible.has(q.name)) fail(`${rel} FAQ not visible: ${q.name}`);
        }
      }
    }
  }

  // Internal links must resolve.
  for (const m of html.matchAll(/href="(\/[^"#?]*)"/g)) {
    const href = m[1];
    if (href.startsWith('/assets/') || href === '/favicon.svg' || href === '/apple-touch-icon.png') continue;
    const target = href.endsWith('/') ? path.join(ROOT, href, 'index.html') : path.join(ROOT, href);
    if (!fs.existsSync(target)) fail(`${rel} broken link ${href}`);
  }
}

const sitemap = read(path.join(ROOT, 'sitemap.xml'));
const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]);
if (locs.length !== pages.length) fail(`sitemap has ${locs.length} urls for ${pages.length} pages`);
if (locs.some(u => u.includes('404'))) fail('sitemap contains 404');

const pageLocs = pages.map(f => {
  const rel = path.relative(ROOT, f).replace(/\\/g, '/');
  return SITE.domain.replace(/\/$/, '') + (rel === 'index.html' ? '/' : '/' + rel.replace(/index\.html$/, ''));
});
for (const u of pageLocs) if (!locs.includes(u)) fail(`sitemap missing ${u}`);
for (const u of locs) if (!pageLocs.includes(u)) fail(`sitemap extra ${u}`);

const robotsTxt = read(path.join(ROOT, 'robots.txt'));
if (!robotsTxt.includes('Sitemap: ' + SITE.domain.replace(/\/$/, '') + '/sitemap.xml')) {
  fail('robots.txt sitemap line');
}

const headers = read(path.join(ROOT, '_headers'));
if (!/Content-Security-Policy:/.test(headers)) fail('_headers missing CSP');
if (!/Strict-Transport-Security:/.test(headers)) fail('_headers missing HSTS');
if (!/max-age=31536000, immutable/.test(headers)) fail('_headers asset cache');
if (fs.existsSync(path.join(ROOT, 'CNAME')) || fs.existsSync(path.join(ROOT, '.nojekyll'))) {
  fail('GitHub Pages files left in dist');
}

const rules = read(path.join(ROOT, '_redirects')).trim().split(/\r?\n/);
if (!rules.includes('/index.html / 301')) fail('_redirects missing /index.html');
for (const u of pageLocs) {
  if (u === SITE.domain.replace(/\/$/, '') + '/') continue;
  const from = u.slice(SITE.domain.replace(/\/$/, '').length, -1);
  if (!rules.includes(`${from} ${u.slice(SITE.domain.replace(/\/$/, '').length)} 301`)) {
    fail(`_redirects missing ${from}`);
  }
}

const notFound = read(path.join(ROOT, '404.html'));
if (!/name="robots" content="noindex"/.test(notFound)) fail('404 not noindex');

for (const f of ['build.js', 'data', 'test', 'README.md', 'AUDIT.md', 'wrangler.toml']) {
  if (fs.existsSync(path.join(ROOT, f))) fail(`source file in dist: ${f}`);
}

console.log(`${pages.length} pages audited, ${failures} failures`);
process.exit(failures ? 1 : 0);
