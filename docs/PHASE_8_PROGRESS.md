# Phase 8 · Release preparation

## Phase 8.1 · Live homepage header hotfix

23 December 2026 · The owner completed the domain migration. Production is live. The hotfix is **local only**, pending authorization and live verification. The original Phase 8 status below predates the move.

### Deployment evidence

Authenticated alias checks mapped www, apex and revitalisasi-projek-srengene.vercel.app to project `prj_SdhODqj5uhZvGek9DlJmASmAAACR`, READY Production deployment `dpl_7XRr5jY2QvkW2B47HGuVPmZGrSXf`. Its GitHub SHA matched local HEAD and origin/refactor/technical-modernization at `db93f6a12a0ac24def1855f153aadac02b26f3ae`. Apex redirected to www with 307. No project-level routes were listed. The project summary omitted the dashboard Root Directory field and the deployment file tree was unavailable. Build events showed effective entrypoint `.`, Vercel CLI 69.7.0, Node 24.x overriding the 26.x project setting, npm ci, the package build script running astro build and one static page in /vercel/build/dist/. No dashboard change indicated.

HTTPS GETs on both serving hosts showed the same HTML ETag at / and /index.html. Only / and its query variant lacked the custom headers. The explicit HTML file, robots.txt, sitemap index and sw.js received security headers, with noindex only on the Vercel alias. This held on cache hits as well. Both /sw.js responses were JavaScript with Cache-Control no-store and matched dist/sw.js by SHA-256. Both roots declared the www canonical and robots allowed crawling.

### Cause and correction

The [Vercel header rules](https://vercel.com/docs/project-configuration/vercel-json#headers) use a [strict path compiler](https://github.com/vercel/vercel/blob/main/packages/routing-utils/src/superstatic.ts). Reproduced with getTransformedRoutes from @vercel/routing-utils 6.6.6 installed outside the checkout. The old `/:path*` compiled to `^(?:/((?:[^/]+?)(?:/(?:[^/]+?))*))?$`. Its optional group includes the slash and requires a nonempty segment when present. The bare slash fails. The Phase 8 harness injected headers directly and missed this distinction.

Changed only the two wildcard sources to `/(.*)`, compiling to `^(?:/(.*))$`. The suffix condition still limits noindex to .vercel.app. No changes to header values, worker rule, [static Astro deployment](https://docs.astro.build/en/guides/deploy/vercel/#static-site), dependencies or site files.

Targeted validation passed. Compared compiled paths and modeled host conditions for six hosts × ten URL cases including /, query, nested assets, trailing slash and worker. Updated the browser fixture, pinned the root-inclusive pattern and checked five security headers, no global noindex and worker policy. Production build, launch, booking and seo-accessibility passed in Brave with third parties intercepted. All 24 PNGs matched baseline and dist, covering all 17 protected artworks. See [post-deployment checks](DEPLOYMENT_RUNBOOK.md#phase-81-verification).

## Original Phase 8 checkpoint

23 December 2026 · **BLOCKED for commercial release**. Local preparation complete. See [release gates](PRODUCTION_READINESS.md), [cutover](DEPLOYMENT_RUNBOOK.md) and [rollback](ROLLBACK_PLAN.md). No remote writes.

## Baseline and scope

Clean `refactor/technical-modernization` tracked `origin/refactor/technical-modernization` at `1012bf59b7312dd657c066606811384030256f10`, confirmed with `git ls-remote` against https://github.com/xavierwijay/revitalisasi-projek-srengene.git. The expected `v2-phase7-stable` was absent locally and on origin. Reported before implementation. The Phase 7 report commit `bfd207f5d2f5b738e2c146f89200696fe9b6e03d` is five commits behind HEAD. The owner approved those subsequent refinements. Used HEAD as the comparison point, without creating a substitute tag.

Reviewed the architecture and plan, Phase 4–7 reports, package manifest and v3 lock, Astro config, public files, browser harness and Vercel settings. macOS arm64, Node 24.22.1, npm 11.19.1 and Astro 7.5.2 matched. No existing vercel.json. Added static build settings, minimal headers and a Vercel hostname condition. Only root engine metadata changed in the manifest and lock. No change to src, public, Astro config, artwork, scripts served to visitors or catalog.

## Validation record

- Clean `npm ci`, `npm ls`, `npm ls --all` and `npm run build` passed, including a repeat clean install from cache with the final lock. npm flagged the optional fsevents 2.3.3 install script for review. No new script permissions granted. Both audits returned findings before and after, detailed in [readiness](PRODUCTION_READINESS.md).
- Ran the nine browser suites serially against dist, applying the unconditional response headers from vercel.json. Seven passed immediately. Two failed on assumptions predating `7ca5e71`. The width test measured the outer clip box as card height and the style test required a single radius. Preserved the height, navigation bounds, color, contrast, type, shadow and gradient checks. Measured the actual slide row, additionally checking both 24px shadow gutters and exact 9999px Hero/Gallery vs 12px booking radii. Only the two affected suites needed reruns. Both passed. No styling edits.
- `widths` and `design-system` covered 16 sizes from 320 to 1920 including 844 × 390, 768 and breakpoint neighbors, 125% and 200% root font sizing, card bounds and contrast samples. No document overflow, clipping failures, local resource errors, page exceptions or console errors in the passing runs.
- `navigation` and `interactions` covered the drawer, scroll lock, focus return, links, keyboard, simulated touch, isolated About, package and review sliders, autoplay and reduced motion. `gallery` verified the six-photo preview, deferred variants, all 15 photos, lightbox, resize, collapse and focus. `booking` verified all ten entries, four exact fixed prices and independent PAX totals, Intensive inquiry, five unavailable cards, encoded WhatsApp drafts and JS-off behavior. Navigation also exercised disabled JS and unavailable modules.
- `profile-reviews`, `seo-accessibility` and `worker` passed for eight reviews, contact and Maps references, SEO, focus-visible, announcements, five worker scenarios and preservation of unrelated storage. External HTTPS responses were stubbed. No live map or messaging validation.
- New `launch` checks the host rule locally and sampled real intermediate disclosure heights in both directions at 390 and 1440. Gallery returned to zero height, packages to 55px. Header transformed to 12/16px top offsets and back to zero with blur and package shadow present. CSS inspection confirms a paper background before the blur feature query. Native compositing and unsupported-filter rendering still need visual checks.
- Compared SHA-256 and bytes for all 24 public/img PNGs against baseline and dist. All matched, including the [17 protected works](ARCHITECTURE.md). The browser decoded 18 displayed instances at each size including both logos, with proportional dimensions or contain sizing. The mobile drawer was open. The Packages digest also matches the historical architecture record.

Reproduce with installed Brave (Chromium 159) as `CHROME_PATH` and external Playwright 1.62.1 on `NODE_PATH`. Use the locked Sharp package. After building, run `node tests/<name>.cjs` for each named suite. Safari 27.3.1 was installed but SafariDriver refused startup without configuration or authentication. No enable flag or system changes. Physical and assistive checks remain open.

## Controlled performance

[Phase 4 harness](performance/README.md), external Lighthouse 13.9.1 installed only under ignored .phase4-local/tools, `COLD_ONLY=1 node tests/performance.cjs phase8 2` and `node tests/performance-browser.cjs phase8`. Gzip level 6, loopback, actual DevTools throttling. Mobile 390 × 844 DPR 2, 4× CPU, 100ms, 4000/1000 Kbit/s. Desktop 1440 × 960 DPR 1, 1×, 40ms, 10000/5000. Phase 4 columns use five cold medians from the original and repeated runs. Phase 8 shows both observations in order. Bytes include response overhead. Timing units are ms.

| Build | HTML / CSS / external JS | Images | Total | LCP | CLS | TBT | Speed Index |
|---|---|---:|---:|---:|---:|---:|---:|
| Mobile 4 baseline | 11996 / 15174 / 35191 | 3406650 | 3548110 | 2264 | .00308 | 1269 | 4945 |
| Mobile 4 optimized | 13860 / 11443 / 30108 | 762576 | 864700 | 1799 | .00308 | 1106 | 1669 |
| Mobile 8 | 16849 / 11976 / 28660 | 866023 / 891228 | 962209 / 987414 | 1412 / 420 | 0 / 0 | 0 / 0 | 1693 / 1590 |
| Desktop 4 baseline | 11996 / 14826 / 35191 | 3132016 | 3273128 | 1626 | 0 | 113 | 2422 |
| Desktop 4 optimized | 13860 / 11443 / 30108 | 725693 | 827817 | 1592 | 0 | 61 | 1253 |
| Desktop 8 | 16849 / 11976 / 28660 | 983925 | 1080111 | 415 / 358 | 0 / 0 | 0 / 0 | 943 / 930 |

[Navigation observations](performance/phase8.json) and [unthrottled probe](performance/phase8-browser.json). Uncompressed HTML 89,789 bytes including inline modules, CSS 61,829, external page JS 88,366, separate retirement worker 591. Maps went from zero requests to one on approach at both widths. Nearby lazy thumbnails loaded during navigation, full-size gallery files stayed deferred. The short interactive probe recorded small shifts without recent input totaling 0.00009/0.01406 around scrolling. These sums are separate from navigation CLS.

More gallery imagery, testimonials and package content accompany larger image and HTML transfers than optimized Phase 4. Both profiles remain below the original baseline. Ubuntu Chrome 158 and macOS ARM Brave 159 differ in CPU, scheduling and loading behavior. Mobile LCP switched from Hero lettering to the logo, desktop selected an About sticker. The spread and zero recorded blocking time warrant real-device follow-up. No warm-cache comparison, field Core Web Vitals, INP or causal speedup claim.
