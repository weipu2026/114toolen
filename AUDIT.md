# Audit — 114tools (54 tools)

Date: 2026-11-29, re-audited 2026-11-30 after the 54-tool expansion · Scope: all 54 tools, 6 category pages, 5 site pages, `dist/` build output, SEO tags, structured data, Cloudflare headers, redirects.

## Method

| Check | What it covers | Result |
| --- | --- | --- |
| `node test/smoke.js` | 112 pure-function assertions across every calculator, converter and declarative tool | 0 failures |
| `node test/seo.js` | 65 pages: title/description length and uniqueness, canonical, one h1, OG/Twitter, JSON-LD parse, FAQ text visible, internal links, sitemap set equality, robots, headers, redirects, word count | 0 failures |
| `node test/fuzz.js` | 706 field mutations (0, negative, 1e6, empty, unicode) hunting NaN / undefined / throws | 0 problems |
| Headless Edge | Six representative pages rendered and scanned for runtime errors | clean |
| End-to-end | PNG resize, transparent PNG → JPEG (pixel-checked white matte), two-PDF merge | all correct |

## Correctness fixes

1. **Age / date difference broke at month ends.** 31 Jan → 1 Mar returned a negative day count because the old code borrowed days once. Replaced with clamped month arithmetic; result is now `36 years, 1 month, 1 day`.
2. **Worked example was wrong.** Date difference 29 Nov 2026 → 15 Jan 2027 is 34 weekdays, not 33. The code was right; the copy was fixed.
3. **Compound interest formula did not match the model.** The page showed an annuity formula per compounding period while the code compounds monthly and adds monthly deposits. The formula now matches the implementation.
4. **Timestamp dates shifted by a day west of UTC.** `2026-11-29` was parsed as UTC midnight. Date-only input is now local midnight; the UTC row always ends in `UTC`, including millisecond input.
5. **Time card could print “7 h 60 min”.** Minutes are now carried into hours.
6. **PNG transparency turned black when compressing to JPEG.** Canvas is matted white for JPEG; verified pixel `255,255,255` in the corner of a transparent test image.
7. **Resizer fought the user and changed format.** Editing height with the ratio locked was overwritten; every output was PNG (often larger than the source JPEG). Height now drives width, and JPEG/PNG/WebP keep their format.
8. **Passport preset mismatch.** India 51 mm at 300 DPI is 602 px, not 600.
9. **Title Case did not keep acronyms** although the FAQ promised it. `USA`, `API` now survive; sentence case no longer claims proper-noun detection it cannot do.
10. **Lorem “start with Lorem” duplicated words** in words mode and inflated the count. Fixed; word count strips `<p>` tags.
11. **Cooking converter said “1 cups”.** Singular labels added; metric teaspoon/tablespoon added; UK spoon/cup labels now say “imperial” so 15 ml metric spoons are not confused with 17.76 ml imperial ones.
12. **Password entropy example was 105 bits; the actual alphabet yields 103.** Copy corrected.
13. **QR page promised Wi-Fi QR codes it did not generate.** Title/description now match the tool; UTF-8 payloads and over-long input now behave.
14. **Word counter showed “1 sec” for empty text**, and “2200 left” without a separator. Fixed.
15. **Countdown example was frozen at “26 days”**, which would be wrong the next day. Example is generic and the default target rolls to the next 25 December.
16. **Search schema advertised `?q=` search that did nothing.** `?q=` now pre-filters the homepage.
17. **Tool URLs dropped UTM parameters** and wrote every keystroke (including long textareas) into the address bar. Sync now keeps unknown parameters, skips textareas, waits 250 ms, and does not rewrite the URL on load.

## SEO and delivery fixes

- Added a 1200×630 OG image, `og:locale`, `og:image:alt`, and `twitter:card=summary_large_image` on every page.
- Added `apple-touch-icon.png` and a light/dark `theme-color`.
- Category pages were near-empty; each now has 60–80 words of unique copy plus `CollectionPage` + `BreadcrumbList` schema.
- Legal pages: longer titles/descriptions and `WebPage` + `BreadcrumbList` schema.
- Category descriptions had grammar errors (`6 free date & time…`); replaced with written copy.
- “How to use the bmi calculator” lowercased acronyms; now uses the tool name.
- Every asset URL is content-hashed (`?v=…`), so assets can be cached for a year; HTML revalidates.
- `_redirects` (65 rules) sends `/index.html` and every trailing-slash variant to its canonical URL on Cloudflare Pages; the local server does the same.
- Moved debug screenshots out of the deploy root to `D:\Doubaospace\tools-preview`.
- Added `<noscript>` explanations, `aria-live` toast, descriptive file-input labels, and aria-labels on icon-only PDF buttons.
- Normalized copy to US English (`meter`, `liter`, `color`, `math`, `license`) to match the US-spelling titles and search volume.

## Final pass — Cloudflare + SEO (2026-11-29)

- Build now writes a clean `dist/`; source, tests and data stay out of the deploy artifact.
- Removed GitHub Pages-only `CNAME` / `.nojekyll`; added `wrangler.toml` (`pages_build_output_dir = "./dist"`).
- Fixed the last `Toolbase` string: the terms meta description and JSON-LD description.
- Added `Organization` schema (name, URL, logo, email, contact point), `publisher` and `isPartOf` links.
- Added `inLanguage`, `dateModified`, sitewide `hreflang` en/x-default, and `robots` with `max-image-preview:large`.
- Category titles now include the brand: `Calculators — 6 Free Online Tools — 114tools`.
- Every tool title now ends with `— 114tools`; four long titles were shortened so all 47 titles stay within 65 characters.
- Category grids now use `h2` cards, so the heading order is h1 → h2 instead of h1 → h3.
- The OG image URL is content-hashed (`?v=…`) so the one-year asset cache cannot serve a stale social card.
- `_headers`: HTML revalidates, assets are immutable for one year (URLs are `?v=` hashed), `X-Frame-Options: DENY`, CSP adds `frame-ancestors 'none'` and `object-src 'none'`.
- `_redirects`: 47 rules — `/index.html` → `/` plus 46 trailing-slash 301s.
- `serve.js` now replays `_headers`; percentage, QR and PDF pages were rendered in headless Edge under the production CSP with forms, canvas and file inputs working.
- `og:image:type` and `twitter:image:alt` added.

## Expansion to 54 tools (2026-11-30)

- 18 new tools across all six categories: sales tax, loan & mortgage, GPA, number to words, unit price, fuel economy, file size, Roman numerals, Morse code, date details, zodiac signs, text diff, hash generator, JWT decoder, color contrast, number base, password strength, aspect ratio.
- Regression tests added for earlier fixes (hourly hours=0, negative BMI, Feb 29 birthdays, dedup trim, numeric sort) plus exact-output tests for the weight/area/speed converters, the password strength classes and the Text Diff summary line.
- Title separator changed from `— 114tools` to `| 114tools` on tool and legal pages; category titles now read `Calculators — 54 Free Online Tools | 114tools`.
- QR and PDF vendor libraries are no longer preloaded; `api.loadScript` fetches them on first use, so most pages never download them.
- `build.js` now emits `llms.txt` (plain-text tool index for AI crawlers) and no longer writes a canonical tag on the noindex 404 page.
- `fuzz.js` walks the whole output object and flags any non-finite number instead of string-matching the JSON dump.
- `serve.js` returns 400 on malformed percent-encoding instead of crashing.
- Text Diff guards against oversized input: more than 2,000 lines per side returns a warning instead of an O(n·m) hang.
- Fixed a mojibake middle dot (U+FFB7) in the Text Diff summary; the smoke test now asserts the exact separator.
- `site.updated` bumped to 2026-11-30 for the new sitemap `lastmod` / JSON-LD `dateModified`.
- Live check on the edge: apex bound to Pages and serving the 54-tool build; `www` 301s to the apex with correct paths; Always Use HTTPS, HSTS (6 months, includeSubDomains) and CSP verified in response headers.

## Before launch (not code bugs)

1. ~~Replace `site.name`, `site.domain`, `site.contact`~~ — done: 114tools / https://114446.xyz / voncing@gmail.com.
2. Run the image/PDF tools once in Safari and Firefox; the audit used Chromium only.
3. Submit `sitemap.xml` in Search Console after the domain is live, and check the first 20 URLs for “Discovered – currently not indexed”.
4. FAQ rich results are restricted by Google policy; keep the markup for clarity but do not expect FAQ snippets.
5. Cloudflare zone: keep Rocket Loader off, do not challenge verified crawlers, and redirect `www` to the apex.

## Commands

```bash
node build.js        # writes dist/
node test/smoke.js
node test/seo.js
node test/fuzz.js
node serve.js 8080   # serves dist/
```
