# 114tools — 54 browser-only tools

A static, English-language utility site. Every tool runs in the browser: no server,
no uploads, no accounts, no tracking. Built from a single content file with one
dependency-free Node script.

Live configuration:

- Name: **114tools**
- Domain: **https://114446.xyz**
- Contact: **voncing@gmail.com**

## Quick start

```bash
node build.js        # build dist/ from data/tools.js (65 pages + 404)
node serve.js 8080   # preview dist/ at http://localhost:8080
node test/smoke.js   # 112 pure-function checks
node test/seo.js     # 65 pages: titles, canonicals, JSON-LD, links, sitemap
node test/fuzz.js    # every field mutated, looking for NaN / throws
```

`npm run build`, `npm run serve` and `npm test` wrap the same commands. Node 18+
is the only requirement — no npm install, no dependencies. `serve.js` replays
`dist/_headers`, so the local preview uses the same CSP and cache policy as
Cloudflare Pages.

## Layout

```
tools/
├── build.js              # generator: pages, JSON-LD, sitemap, robots, 404, _headers, _redirects
├── serve.js              # local preview server for dist/
├── wrangler.toml         # Cloudflare Pages: build output = dist
├── data/tools.js         # THE content source: slug, name, copy, FAQ, category
├── assets/
│   ├── core.css          # design system
│   ├── core.js           # runtime, form renderer, result renderer
│   ├── tools/*.js        # one module per category
│   ├── vendor/           # qrcode.js, pdf-lib.min.js — local, no CDN, lazy-loaded on first use
│   ├── og.png            # 1200×630 social card
│   └── apple-touch-icon.png
├── test/                 # smoke, SEO and fuzz audits
└── dist/                 # generated — deploy this folder, never edit by hand
```

## Adding or editing a tool

1. Edit `data/tools.js`: each entry supplies `slug`, `name`, `cat`, `short`,
   `title`, `desc`, `lede`, `howto`, `formula`, `examples`, `faq`.
2. Implement logic in the category module under `assets/tools/`. Declarative
   calculators only need a `fields` array and a `compute(values)` function;
   anything canvas/file-based is registered as a `custom` tool with its own `mount`.
3. `node build.js`, then `npm test`. Bump `site.updated` when visible copy changes;
   it feeds the sitemap `lastmod` and JSON-LD `dateModified`.

Six categories hold the 54 tools (7–11 per category); the homepage and each
category page list every tool in the category.

## Deploying to Cloudflare Pages

The build output is `dist/`, a plain static directory (`dist/` is gitignored;
`node build.js` creates it). Cloudflare Pages reads `_headers` and `_redirects`
natively, so CSP, HSTS, cache policy and the trailing-slash 301s all stay in effect.

### Git integration

- Build command: `node build.js`
- Build output directory: `dist`
- Root directory: leave blank when this `tools` folder is the repository root;
  otherwise enter `tools`
- Node version: 18 or newer

### Direct upload

```bash
npx wrangler login
npx wrangler pages deploy dist --project-name 114tools
```

### Custom domain

1. Pages → your project → Custom domains → add `114446.xyz`.
2. Because the zone is already on Cloudflare, accept the CNAME it creates. If the
   zone is in another account, point `114446.xyz` at `<project>.pages.dev`
   (Cloudflare supports CNAME flattening at the apex).
3. Add `www.114446.xyz` as well and set it to redirect to the apex.
4. Enable *Always Use HTTPS*. Cloudflare issues and renews the certificate.

### Zone settings

- **Rocket Loader: off.** It can reorder/defer scripts and break canvas tools.
- **Bot Fight Mode: off** (or at least do not challenge verified search crawlers).
- **Brotli: on**; HTTP/3 can stay on.
- Do not enable “Block AI bots” if you want AI search engines to cite the site.

## SEO

Generated on every page:

- unique title and meta description, absolute canonical, one `h1`
- `robots` with `max-image-preview:large`, `hreflang` en / x-default
- Open Graph + Twitter large card, 1200×630 image, `og:locale`
- JSON-LD: WebSite + Organization + ItemList on home; SoftwareApplication +
  FAQPage + BreadcrumbList on tools; CollectionPage + BreadcrumbList on
  categories; WebPage + BreadcrumbList on legal pages
- `dateModified`, `inLanguage`, publisher/website relationships
- `sitemap.xml` (65 URLs), `robots.txt`, `llms.txt`, custom `404.html` with `noindex`
- `_headers`: CSP, HSTS, `X-Frame-Options: DENY`, nosniff, referrer policy,
  1-year immutable asset caching, revalidate HTML
- `_redirects`: `/index.html` and 64 trailing-slash 301s

After launch: verify the domain in Google Search Console with a Cloudflare DNS
TXT record, submit `https://114446.xyz/sitemap.xml`, then do the same in Bing
Webmaster Tools. Keep the `www` → apex redirect so only one host is indexed.

## Notes

- 54 tools across six categories, written for an English/Western audience; no
  Chinese-market tools (RMB capitalisation, 简繁转换, 全半角, 涨跌停) are included.
- Vendor libraries are pinned: qrcode-generator 1.4.4, pdf-lib 1.17.1. Both are
  lazy-loaded on first use, so most pages never download them.
- Dark mode follows `prefers-color-scheme`; no theme toggle by design.
