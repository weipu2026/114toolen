/* Static site generator. Run: node build.js */
'use strict';

const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const data = require('./data/tools.js');

const SRC = __dirname;
const OUT = path.join(__dirname, 'dist');
const SITE = data.site;
const BASE = SITE.domain.replace(/\/$/, '');

const CAT_SCRIPT = {
  calculators: 'calc.js',
  converters: 'convert.js',
  datetime: 'datetime.js',
  text: 'text.js',
  developer: 'dev.js',
  image: 'image.js'
};

/* vendor libraries are lazy-loaded on first use (api.loadScript) — nothing preloaded */
const VENDOR = {};

/* ---------------- icons ---------------- */

const ICONS = {
  percent: '<line x1="19" y1="5" x2="5" y2="19"/><circle cx="6.5" cy="6.5" r="2.5"/><circle cx="17.5" cy="17.5" r="2.5"/>',
  heart: '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1L12 21l7.7-7.6 1.1-1a5.5 5.5 0 0 0 0-7.8z"/>',
  receipt: '<path d="M5 3h14v18l-3-2-2 2-2-2-2 2-2-2-3 2z"/><line x1="9" y1="8" x2="15" y2="8"/><line x1="9" y1="12" x2="15" y2="12"/>',
  coins: '<ellipse cx="9" cy="7" rx="6" ry="3"/><path d="M3 7v5c0 1.7 2.7 3 6 3s6-1.3 6-3V7"/><path d="M9 15v3c0 1.7 2.7 3 6 3s6-1.3 6-3v-5"/><ellipse cx="15" cy="12" rx="6" ry="3"/>',
  trend: '<polyline points="3 17 9 11 13 15 21 7"/><polyline points="15 7 21 7 21 13"/>',
  square: '<rect x="4" y="4" width="16" height="16" rx="2"/>',
  ruler: '<rect x="2" y="8" width="20" height="8" rx="1.5"/><line x1="6" y1="8" x2="6" y2="11"/><line x1="10" y1="8" x2="10" y2="11"/><line x1="14" y1="8" x2="14" y2="11"/><line x1="18" y1="8" x2="18" y2="11"/>',
  scale: '<path d="M12 3v18"/><path d="M5 7h14"/><path d="M5 7l-3 7h6z"/><path d="M19 7l-3 7h6z"/><path d="M8 21h8"/>',
  thermometer: '<path d="M14 14.8V5a2 2 0 0 0-4 0v9.8a4 4 0 1 0 4 0z"/>',
  map: '<polygon points="3 6 9 4 15 6 21 4 21 18 15 20 9 18 3 20"/><line x1="9" y1="4" x2="9" y2="18"/><line x1="15" y1="6" x2="15" y2="20"/>',
  gauge: '<path d="M4 18a9 9 0 1 1 16 0"/><line x1="12" y1="14" x2="16" y2="10"/>',
  cup: '<path d="M4 4h12v6a6 6 0 0 1-12 0z"/><path d="M16 6h2a3 3 0 0 1 0 6h-2"/><line x1="4" y1="20" x2="16" y2="20"/>',
  cake: '<path d="M4 20h16v-7H4z"/><path d="M4 13c2 1.5 4 1.5 6 0s4-1.5 6 0 2 1.5 4 0"/><line x1="8" y1="9" x2="8" y2="6"/><line x1="12" y1="9" x2="12" y2="5"/><line x1="16" y1="9" x2="16" y2="6"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><line x1="8" y1="3" x2="8" y2="7"/><line x1="16" y1="3" x2="16" y2="7"/><line x1="3" y1="11" x2="21" y2="11"/>',
  clock: '<circle cx="12" cy="12" r="9"/><polyline points="12 7 12 12 16 14"/>',
  timer: '<circle cx="12" cy="13" r="8"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="9" y1="2" x2="15" y2="2"/><line x1="12" y1="2" x2="12" y2="5"/>',
  hourglass: '<path d="M6 3h12"/><path d="M6 21h12"/><path d="M7 3c0 5 5 6 5 9s-5 4-5 9"/><path d="M17 3c0 5-5 6-5 9s5 4 5 9"/>',
  globe: '<circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><line x1="3" y1="12" x2="21" y2="12"/>',
  type: '<polyline points="5 6 5 4 19 4 19 6"/><line x1="12" y1="4" x2="12" y2="20"/><line x1="9" y1="20" x2="15" y2="20"/>',
  case: '<path d="M3 18l4-12 4 12"/><line x1="4.5" y1="14" x2="9.5" y2="14"/><path d="M17 11a3 3 0 0 1 0 6 3 3 0 0 1 0-6z"/><line x1="20" y1="11" x2="20" y2="17"/>',
  hash: '<line x1="9" y1="4" x2="7" y2="20"/><line x1="17" y1="4" x2="15" y2="20"/><line x1="4" y1="9" x2="20" y2="9"/><line x1="4" y1="15" x2="20" y2="15"/>',
  list: '<line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><circle cx="4" cy="6" r="1"/><circle cx="4" cy="12" r="1"/><circle cx="4" cy="18" r="1"/>',
  sort: '<line x1="4" y1="6" x2="14" y2="6"/><line x1="4" y1="12" x2="11" y2="12"/><line x1="4" y1="18" x2="8" y2="18"/><path d="M17 9v9"/><polyline points="14 15 17 18 20 15"/>',
  edit: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
  code: '<polyline points="9 6 3 12 9 18"/><polyline points="15 6 21 12 15 18"/>',
  link: '<path d="M10 13a5 5 0 0 0 7 0l2-2a5 5 0 0 0-7-7l-1 1"/><path d="M14 11a5 5 0 0 0-7 0l-2 2a5 5 0 0 0 7 7l1-1"/>',
  palette: '<circle cx="12" cy="12" r="9"/><circle cx="9" cy="9" r="1"/><circle cx="15" cy="9" r="1"/><circle cx="9" cy="15" r="1"/>',
  qr: '<rect x="4" y="4" width="6" height="6"/><rect x="14" y="4" width="6" height="6"/><rect x="4" y="14" width="6" height="6"/><line x1="14" y1="14" x2="20" y2="14"/><line x1="14" y1="20" x2="20" y2="20"/><line x1="20" y1="14" x2="20" y2="20"/>',
  key: '<circle cx="8" cy="15" r="4"/><path d="M11 12l8-8 2 2-2 2 2 2-2 2-2-2-2 2"/>',
  lock: '<rect x="4" y="10" width="16" height="10" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',
  image: '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="8.5" cy="9.5" r="1.5"/><polyline points="21 16 16 11 5 20"/>',
  resize: '<rect x="3" y="3" width="12" height="12" rx="1.5"/><polyline points="15 15 21 21"/><polyline points="15 21 21 21 21 15"/>',
  swap: '<polyline points="7 4 3 8 7 12"/><line x1="3" y1="8" x2="21" y2="8"/><polyline points="17 12 21 16 17 20"/><line x1="3" y1="16" x2="21" y2="16"/>',
  id: '<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="8.5" cy="11" r="2"/><line x1="14" y1="10" x2="18" y2="10"/><line x1="14" y1="13" x2="18" y2="13"/>',
  star: '<polygon points="12 3 14.9 9 21 9.8 16.5 14 17.6 20 12 17 6.4 20 7.5 14 3 9.8 9.1 9"/>',
  file: '<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><polyline points="14 3 14 9 20 9"/>',
  check: '<polyline points="20 6 9 17 4 12"/>',
  search: '<circle cx="11" cy="11" r="7"/><line x1="16.5" y1="16.5" x2="21" y2="21"/>'
};

function svg(name, cls) {
  const p = ICONS[name] || ICONS.square;
  return `<svg${cls ? ` class="${cls}"` : ''} viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
}

/* ---------------- helpers ---------------- */

function esc(s) {
  return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function url(p) { return BASE + p; }

function orgNode() {
  return {
    '@type': 'Organization',
    '@id': url('/#organization'),
    name: SITE.name,
    url: url('/'),
    logo: url('/apple-touch-icon.png')
  };
}

function websiteNode() {
  return { '@type': 'WebSite', '@id': url('/#website'), name: SITE.name, url: url('/'), inLanguage: 'en' };
}

function write(rel, html) {
  const file = path.join(OUT, rel);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, html, 'utf8');
}

function relatedOf(tool, n = 3) {
  const list = data.tools.filter(t => t.cat === tool.cat);
  const i = list.findIndex(t => t.slug === tool.slug);
  const out = [];
  for (let k = 1; k <= n && k < list.length; k++) out.push(list[(i + k) % list.length]);
  return out;
}

/* ---------------- shell ---------------- */

function header(active) {
  const nav = [
    ['/', 'All tools', 'home'],
    ['/about/', 'About', 'about'],
    ['/privacy/', 'Privacy', 'privacy']
  ].map(([href, label, key]) =>
    `<a href="${href}"${active === key ? ' aria-current="page"' : ''}>${label}</a>`
  ).join('');
  return `<header class="site-header">
  <div class="header-inner">
    <a class="brand" href="/"><span class="brand-mark">114</span>${esc(SITE.name)}</a>
    <nav class="header-nav">${nav}</nav>
  </div>
</header>`;
}

function footer() {
  const cats = data.categories.map(c => `<li><a href="/${c.slug}/">${esc(c.name)}</a></li>`).join('');
  const popular = data.tools.slice(0, 5).map(t => `<li><a href="/${t.slug}/">${esc(t.name)}</a></li>`).join('');
  return `<footer class="site-footer">
  <div class="footer-inner">
    <div class="footer-cols">
      <div><p class="foot-h">Categories</p><ul>${cats}</ul></div>
      <div><p class="foot-h">Popular</p><ul>${popular}</ul></div>
      <div><p class="foot-h">Site</p><ul>
        <li><a href="/about/">About</a></li>
        <li><a href="/privacy/">Privacy</a></li>
        <li><a href="/terms/">Terms</a></li>
        <li><a href="/contact/">Contact</a></li>
      </ul></div>
    </div>
    <div class="footer-legal">
      <span>© ${new Date().getFullYear()} ${esc(SITE.name)}. All tools run in your browser.</span>
      <span>Results are for information only — not financial, medical or legal advice.</span>
    </div>
  </div>
</footer>`;
}

const assetHashes = new Map();
function assetVer(p) {
  if (!assetHashes.has(p)) {
    const file = path.join(SRC, p);
    const h = fs.existsSync(file)
      ? crypto.createHash('sha1').update(fs.readFileSync(file)).digest('hex').slice(0, 8)
      : '0';
    assetHashes.set(p, h);
  }
  return p + '?v=' + assetHashes.get(p);
}

function page({ title, desc, canonical, body, scripts = [], active, jsonld, noindex }) {
  const ogImage = url(assetVer('/assets/og.png'));
  const head = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
${canonical ? `<link rel="canonical" href="${canonical}">` : ''}
${noindex
    ? '<meta name="robots" content="noindex">'
    : `<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1">
<link rel="alternate" hreflang="en" href="${canonical}">
<link rel="alternate" hreflang="x-default" href="${canonical}">`}
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${esc(SITE.name)}">
<meta property="og:locale" content="en_US">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
${canonical ? `<meta property="og:url" content="${canonical}">` : ''}
<meta property="og:image" content="${ogImage}">
<meta property="og:image:type" content="image/png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${esc(SITE.name)} — free online tools that run in your browser">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(title)}">
<meta name="twitter:description" content="${esc(desc)}">
<meta name="twitter:image" content="${ogImage}">
<meta name="twitter:image:alt" content="${esc(SITE.name)} — free online tools that run in your browser">
<meta name="theme-color" content="#fafaf9" media="(prefers-color-scheme: light)">
<meta name="theme-color" content="#1c1917" media="(prefers-color-scheme: dark)">
<link rel="stylesheet" href="${assetVer('/assets/core.css')}">
${jsonld ? `<script type="application/ld+json">${JSON.stringify(jsonld).replace(/</g, '\\u003c')}</script>` : ''}
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
${header(active)}
${body}
${footer()}
<div id="toast" aria-live="polite" role="status"></div>
${scripts.map(s => `<script src="${assetVer(s)}" defer></script>`).join('\n')}
</body>
</html>`;
  return head;
}

/* ---------------- homepage ---------------- */

function card(t, level = 3) {
  const h = level === 2 ? 'h2' : 'h3';
  return `<a class="card" href="/${t.slug}/" data-search="${esc([t.name, t.short, t.cat, t.slug.replace(/-/g, ' ')].join(' ').toLowerCase())}">
  <span class="card-ico">${svg(t.icon)}</span>
  <div><${h}>${esc(t.name)}</${h}><p>${esc(t.short)}</p></div>
</a>`;
}

function buildHome() {
  const sections = data.categories.map(cat => {
    const tools = data.tools.filter(t => t.cat === cat.slug);
    return `<section class="cat-section">
  <div class="cat-head">
    <div><h2>${esc(cat.name)}</h2><p>${esc(cat.blurb)}</p></div>
    <a href="/${cat.slug}/">All ${esc(cat.name)} →</a>
  </div>
  <div class="grid">${tools.map(t => card(t)).join('')}</div>
</section>`;
  }).join('\n');

  const body = `<main id="main" class="container">
  <div class="hero">
    <h1>Free online tools that run in your browser</h1>
    <p class="lede">${data.tools.length} calculators, converters and utilities for math, dates, text, code and images. No sign-up, no uploads, no tracking.</p>
    <div class="search-wrap">
      ${svg('search')}
      <input id="q" type="search" placeholder="Search ${data.tools.length} tools…" aria-label="Search tools">
    </div>
    <ul class="trust">
      <li>${svg('check')} Files never leave your device</li>
      <li>${svg('check')} Works offline once loaded</li>
      <li>${svg('check')} No account, no ads</li>
    </ul>
  </div>
  ${sections}
  <p id="no-match" class="no-match" hidden>No tools match that search. Try a shorter word.</p>
</main>`;

  const jsonld = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': url('/#website'),
        name: SITE.name,
        url: url('/'),
        description: SITE.description,
        inLanguage: 'en',
        publisher: orgNode(),
        potentialAction: {
          '@type': 'SearchAction',
          target: url('/') + '?q={search_term_string}',
          'query-input': 'required name=search_term_string'
        }
      },
      {
        '@type': 'Organization',
        '@id': url('/#organization'),
        name: SITE.name,
        url: url('/'),
        logo: url('/apple-touch-icon.png'),
        email: SITE.contact,
        contactPoint: {
          '@type': 'ContactPoint',
          contactType: 'customer support',
          email: SITE.contact,
          url: url('/contact/')
        }
      },
      {
        '@type': 'ItemList',
        name: 'Free online tools',
        itemListElement: data.tools.map((t, i) => ({
          '@type': 'ListItem', position: i + 1, name: t.name, url: url('/' + t.slug + '/')
        }))
      }
    ]
  };

  write('index.html', page({
    title: `${SITE.name} — ${data.tools.length} Free Online Tools That Run in Your Browser`,
    desc: SITE.description,
    canonical: url('/'),
    body,
    scripts: ['/assets/core.js'],
    active: 'home',
    jsonld
  }));
}

/* ---------------- tool pages ---------------- */

function buildTool(t) {
  const cat = data.categories.find(c => c.slug === t.cat);
  const related = relatedOf(t);
  const scripts = [
    ...(VENDOR[t.slug] || []).map(v => '/assets/vendor/' + v),
    '/assets/core.js',
    '/assets/tools/' + CAT_SCRIPT[t.cat]
  ];

  const body = `<main id="main" class="container">
  <nav class="breadcrumb" aria-label="Breadcrumb">
    <a href="/">Tools</a><span class="sep">/</span>
    <a href="/${cat.slug}/">${esc(cat.name)}</a><span class="sep">/</span>
    <span>${esc(t.name)}</span>
  </nav>

  <div class="page-head">
    <h1>${esc(t.name)}</h1>
    <p class="lede">${esc(t.lede)}</p>
  </div>

  <div class="tool" id="tool" data-tool="${t.slug}">
    <noscript><p class="note">This tool runs in your browser and needs JavaScript enabled. The formula and examples below still explain the calculation.</p></noscript>
  </div>

  <article class="article">
    <h2>How to use the ${esc(t.name)}</h2>
    <ol>${t.howto.map(s => `<li>${esc(s)}</li>`).join('')}</ol>

    <h2>Formula</h2>
    <p><code>${esc(t.formula)}</code></p>

    <h2>Worked examples</h2>
    <div class="examples">
      ${t.examples.map(e => `<div class="example"><b>${esc(e.q)}</b><br>${esc(e.a)}</div>`).join('')}
    </div>

    <div class="faq">
      <h2>Frequently asked questions</h2>
      ${t.faq.map(f => `<details><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`).join('')}
    </div>

    <section class="related">
      <h2>Related tools</h2>
      <div class="grid">${related.map(t => card(t)).join('')}</div>
    </section>
  </article>
</main>`;

  const jsonld = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'SoftwareApplication',
        name: t.name,
        url: url('/' + t.slug + '/'),
        description: t.desc,
        applicationCategory: 'UtilitiesApplication',
        operatingSystem: 'Any',
        browserRequirements: 'Requires JavaScript',
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
        isAccessibleForFree: true,
        inLanguage: 'en',
        dateModified: SITE.updated,
        publisher: orgNode(),
        isPartOf: websiteNode()
      },
      {
        '@type': 'FAQPage',
        inLanguage: 'en',
        mainEntity: t.faq.map(f => ({
          '@type': 'Question', name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a }
        }))
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Tools', item: url('/') },
          { '@type': 'ListItem', position: 2, name: cat.name, item: url('/' + cat.slug + '/') },
          { '@type': 'ListItem', position: 3, name: t.name, item: url('/' + t.slug + '/') }
        ]
      }
    ]
  };

  write(path.join(t.slug, 'index.html'), page({
    title: `${t.title} | ${SITE.name}`,
    desc: t.desc,
    canonical: url('/' + t.slug + '/'),
    body,
    scripts,
    active: null,
    jsonld
  }));
}

/* ---------------- category pages ---------------- */

function buildCategory(cat) {
  const tools = data.tools.filter(t => t.cat === cat.slug);
  const body = `<main id="main" class="container">
  <nav class="breadcrumb" aria-label="Breadcrumb">
    <a href="/">Tools</a><span class="sep">/</span><span>${esc(cat.name)}</span>
  </nav>
  <div class="cat-hero">
    <h1>${esc(cat.name)}</h1>
    <p>${esc(cat.desc)}</p>
  </div>
  <div class="grid">${tools.map(t => card(t, 2)).join('')}</div>
  <article class="article cat-intro">
    <h2>What these tools do</h2>
    ${cat.intro.map(p => `<p>${esc(p)}</p>`).join('\n    ')}
  </article>
</main>`;

  const jsonld = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        name: cat.name,
        description: cat.desc,
        url: url('/' + cat.slug + '/'),
        inLanguage: 'en',
        dateModified: SITE.updated,
        publisher: orgNode(),
        isPartOf: websiteNode(),
        mainEntity: {
          '@type': 'ItemList',
          itemListElement: tools.map((t, i) => ({
            '@type': 'ListItem', position: i + 1, name: t.name, url: url('/' + t.slug + '/')
          }))
        }
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Tools', item: url('/') },
          { '@type': 'ListItem', position: 2, name: cat.name, item: url('/' + cat.slug + '/') }
        ]
      }
    ]
  };

  write(path.join(cat.slug, 'index.html'), page({
    title: `${cat.name} — ${tools.length} Free Online Tools | ${SITE.name}`,
    desc: cat.desc,
    canonical: url('/' + cat.slug + '/'),
    body,
    scripts: ['/assets/core.js'],
    jsonld
  }));
}

/* ---------------- legal / static pages ---------------- */

function legalPage(slug, title, desc, html, seoTitle) {
  const body = `<main id="main" class="container">
  <div class="narrow">
    <nav class="breadcrumb" aria-label="Breadcrumb"><a href="/">Tools</a><span class="sep">/</span><span>${esc(title)}</span></nav>
    <div class="page-head"><h1>${esc(title)}</h1></div>
    <article class="article">${html}</article>
  </div>
</main>`;
  const jsonld = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        name: title,
        description: desc,
        url: url('/' + slug + '/'),
        inLanguage: 'en',
        dateModified: SITE.updated,
        publisher: orgNode(),
        isPartOf: websiteNode()
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Tools', item: url('/') },
          { '@type': 'ListItem', position: 2, name: title, item: url('/' + slug + '/') }
        ]
      }
    ]
  };
  write(path.join(slug, 'index.html'), page({
    title: `${seoTitle || title} | ${SITE.name}`,
    desc,
    canonical: url('/' + slug + '/'),
    body,
    scripts: ['/assets/core.js'],
    jsonld
  }));
}

function buildLegal() {
  legalPage('about', 'About', `What ${SITE.name} is, how the tools work, and why every one of the ${data.tools.length} tools runs entirely in your browser with no uploads.`, `
    <p>${esc(SITE.name)} is a collection of ${data.tools.length} small, focused tools for everyday work: percentages, unit conversions, dates, text cleanup, developer utilities and image processing.</p>
    <p>Every tool runs entirely in your browser using JavaScript. There is no account system, no database and no upload endpoint. When you compress an image or merge a PDF, the file is read by your browser and processed on your own device.</p>
    <h2>Why local processing</h2>
    <p>Most “free online tool” sites upload your file to a server, which means your contract, payslip or photo sits on someone else's disk. That is a needless risk for operations a browser can already do. Local processing also means the tools keep working offline once the page has loaded.</p>
    <h2>How the tools are built</h2>
    <p>The site is static HTML, CSS and JavaScript with no framework. Each tool is a small module that takes input, runs a pure calculation and renders the result. Pages are generated from a single data file, so adding a tool means writing one module and one entry.</p>
    <h2>Accuracy</h2>
    <p>Every page shows the formula it uses, a worked example and the assumptions behind the result, so a figure can be checked by hand. Results are for information only — see the <a href="/terms/">terms</a>.</p>
    <h2>Contact</h2>
    <p>Corrections and suggestions are welcome: <a href="/contact/">contact page</a>.</p>
  `, 'About This Site — Browser-Only Tools');

  legalPage('privacy', 'Privacy', 'What this site collects (almost nothing), how your files and inputs are handled on your device, and what Cloudflare logs. No accounts, no analytics, no uploads.', `
    <p><strong>Short version: no accounts, no analytics, no uploads. The site code sets no cookies.</strong></p>
    <h2>What we collect</h2>
    <p>Nothing. The site code does not set cookies, does not run third-party analytics, and does not include advertising or tracking scripts. There is no login and no newsletter.</p>
    <h2>Your files</h2>
    <p>Images and PDFs you select are read with the browser's File API and processed in memory on your device. They are never transmitted. Closing or reloading the page discards them.</p>
    <h2>Calculation inputs</h2>
    <p>Values you type stay in the page. Some tools write the current inputs into the URL so you can bookmark or share a result; that URL is generated locally and is not sent anywhere until you share it yourself.</p>
    <h2>Hosting and logs</h2>
    <p>114tools is served by Cloudflare Pages. Like any host, Cloudflare processes standard request data such as IP address, user agent and requested URL for delivery, security and abuse prevention. Cloudflare may also set a short-lived security cookie such as <code>__cf_bm</code> to tell automated traffic from people. That cookie is not used for advertising or analytics and is not read by the site's JavaScript.</p>
    <h2>Third parties</h2>
    <p>All CSS, JavaScript and libraries are served from this domain. There are no third-party fonts, analytics, advertising or widget scripts. Cloudflare is the hosting and CDN provider and necessarily sees request metadata as described above.</p>
    <h2>Contact</h2>
    <p>Questions about privacy: <a href="/contact/">contact page</a>.</p>
  `, 'Privacy Policy — No Analytics, No Uploads');

  legalPage('terms', 'Terms of Use', `The terms that apply to using ${SITE.name} and its calculators: information only, no warranty, and limits on liability.`, `
    <p>By using ${esc(SITE.name)} you agree to these terms. If you do not agree, please do not use the site.</p>
    <h2>Information only</h2>
    <p>The tools and their results are provided for general information. They are not financial, medical, legal or tax advice. Verify anything important against an authoritative source or a qualified professional.</p>
    <h2>No warranty</h2>
    <p>The site is provided “as is”, without warranties of any kind. We aim for accuracy but do not guarantee that results are error-free or suitable for a particular purpose.</p>
    <h2>Limitation of liability</h2>
    <p>To the extent permitted by law, we are not liable for any loss arising from use of the site or reliance on its results.</p>
    <h2>Acceptable use</h2>
    <p>Do not attempt to disrupt the site, automate it in a way that degrades service for others, or use it for unlawful purposes.</p>
    <h2>Changes</h2>
    <p>Tools and these terms may change at any time. Continued use after a change means you accept the updated terms.</p>
  `, 'Terms of Use — No Warranty');

  legalPage('contact', 'Contact', 'How to report a bug, suggest a new tool or ask about privacy. Include the tool name and the exact inputs you used and what you expected to see.', `
    <p>Email: <a href="mailto:${esc(SITE.contact)}">${esc(SITE.contact)}</a></p>
    <p>Useful things to include:</p>
    <ul>
      <li>The tool name and the exact inputs you used</li>
      <li>What you expected and what you got</li>
      <li>Your browser and operating system</li>
    </ul>
    <p>Bug reports about incorrect math are prioritized. Suggestions for new tools are welcome, especially ones that can run entirely in the browser.</p>
  `, 'Contact — Report a Bug or Suggest a Tool');
}

/* ---------------- static files ---------------- */

function buildStatics() {
  const urls = ['/', '/about/', '/privacy/', '/terms/', '/contact/']
    .concat(data.categories.map(c => '/' + c.slug + '/'))
    .concat(data.tools.map(t => '/' + t.slug + '/'));

  fs.cpSync(path.join(SRC, 'assets'), path.join(OUT, 'assets'), { recursive: true });
  fs.copyFileSync(path.join(SRC, 'assets', 'apple-touch-icon.png'), path.join(OUT, 'apple-touch-icon.png'));

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(u => `  <url><loc>${url(u)}</loc><lastmod>${SITE.updated}</lastmod></url>`).join('\n')}
</urlset>
`;
  fs.writeFileSync(path.join(OUT, 'sitemap.xml'), sitemap, 'utf8');

  fs.writeFileSync(path.join(OUT, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${url('/sitemap.xml')}\n`, 'utf8');

  // plain-text index for AI assistants and crawlers that prefer it over HTML
  const llms = [
    `# ${SITE.name}`,
    '',
    `${SITE.name} is a collection of ${data.tools.length} free online tools that run entirely in the user's browser — no sign-up, no uploads, no tracking.`,
    '',
    '## Tools',
    ''
  ];
  data.categories.forEach(cat => {
    llms.push(`### ${cat.name}`);
    llms.push('');
    data.tools.filter(t => t.cat === cat.slug).forEach(t => {
      llms.push(`- [${t.name}](${url('/' + t.slug + '/')}) — ${t.short}`);
    });
    llms.push('');
  });
  fs.writeFileSync(path.join(OUT, 'llms.txt'), llms.join('\n'), 'utf8');

  const redirects = ['/index.html / 301']
    .concat(urls.filter(u => u !== '/').map(u => `${u.slice(0, -1)} ${u} 301`))
    .join('\n');
  fs.writeFileSync(path.join(OUT, '_redirects'), redirects + '\n', 'utf8');

  fs.writeFileSync(path.join(OUT, 'favicon.svg'), `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">
  <rect width="32" height="32" rx="8" fill="#1c1917"/>
  <text x="16" y="21.5" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="12.5" font-weight="700" letter-spacing="-0.6" fill="#fafaf9">114</text>
</svg>
`, 'utf8');

  fs.writeFileSync(path.join(OUT, '_headers'), `/*
  X-Content-Type-Options: nosniff
  Referrer-Policy: strict-origin-when-cross-origin
  Permissions-Policy: geolocation=(), microphone=(), camera=()
  X-Frame-Options: DENY
  Strict-Transport-Security: max-age=31536000; includeSubDomains
  Content-Security-Policy: default-src 'self'; img-src 'self' data: blob:; style-src 'self' 'unsafe-inline'; script-src 'self'; font-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'
  Cache-Control: public, max-age=0, must-revalidate

/assets/*
  Cache-Control: public, max-age=31536000, immutable
`, 'utf8');

  const body = `<main id="main" class="container">
  <div class="narrow center" style="padding:80px 0">
    <h1>Page not found</h1>
    <p class="muted">That page does not exist. Try the tool index instead.</p>
    <p><a class="btn" href="/">Browse all tools</a></p>
  </div>
</main>`;
  write('404.html', page({
    title: 'Page not found | ' + SITE.name,
    desc: 'That page does not exist.',
    body, scripts: ['/assets/core.js'], noindex: true
  }));
}

/* ---------------- run ---------------- */

fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });

buildHome();
data.categories.forEach(buildCategory);
data.tools.forEach(buildTool);
buildLegal();
buildStatics();

console.log(`Built ${data.tools.length} tools, ${data.categories.length} categories, ${data.tools.length + data.categories.length + 6} pages.`);
if (/example|localhost/.test(SITE.domain)) console.log('Warning: site.domain is still a placeholder.');
