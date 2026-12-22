# Phase 4 progress

Branch `refactor/technical-modernization`. Phase 3 baseline `b566fc5`. Work stays local. The [measurement protocol](performance/README.md) explains profiles and reproduction. Each section names the input commit. Its output hash is recorded in the next entry, with `git log --oneline b566fc5..HEAD` authoritative for the latest checkpoint.

## 1. Baseline measured

Input `b566fc5`, clean. Added `tests/performance*.cjs`, `.gitignore`, this log and compact [performance evidence](performance/). No application edits. Ran `npm run build`, `npm ls --all`, `node tests/performance.cjs baseline` and the two LIVE_FONTS browser and visual commands in the protocol with label `baseline`. Local reference output and captures are in ignored `.phase4-local/`. All 12 captures and seven passenger changes per profile completed without browser errors.

| Cold median of 3 | FCP | LCP | CLS | TBT | Speed Index | Images | Fonts | CSS | JS |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Mobile | 1238 | 2124 | 0 | 639 | 4853 | 3406650 | 79099 | 14826 | 35191 |
| Desktop | 804 | 1608 | 0 | 17 | 2274 | 3132016 | 79099 | 14826 | 35191 |

Times in ms, transfer totals in bytes. [Raw Lighthouse runs](performance/baseline.json) include warm LCP 1165/264 ms with only the HTML transferred. The desktop warm candidate was the logo. All six cold runs identified the hero lettering. In the first mobile trace the local stylesheet loaded at 179–377 ms, Google CSS at 164–928 ms, hero lettering at 182–1183 ms, and CSS background at 1276–7237 ms. Desktop equivalents were 59–140, 58–329, 61–462 and 479–2708 ms. Both stylesheets blocked rendering. Lower-page title images competed with the 871,382-byte background. The [browser sample](performance/baseline-browser.json) recorded 27/37 ms median click-to-second-frame and one small mobile shift. Live font timing and CPU contention vary.

**Next action** — Use Astro image transforms with the existing originals. Recheck all image boxes, lettering, alpha edges and carousel geometry before changing fonts. Pending work covers fonts, JS/CSS, third parties and final checks.

## 2. Responsive images validated

Input `2c6394b`. Updated the eight image-bearing sections, navigation imports and browser MIME handling. The [inventory](performance/IMAGES.md) lists 34 original PNGs, 31 used, plus dimensions and 88 WebP outputs. Native Astro Image and getImage work directly with the retained originals. A single WebP format avoids extra Picture sources. All 41 image tags now have dimensions, 32 have responsive candidates and 39 are lazy. The logo and LCP lettering are eager. Only the lettering has explicit high priority. Preloading the full-width CSS hero once moved its first mobile completion from 7237 to 1264 ms. Cover cropping depends on viewport height.

Ran `npm run build`, `npm ls --all`, Git diff checks, `COLD_ONLY=1 node tests/performance.cjs images 1`, `LIVE_FONTS=1 node tests/performance-visual.cjs images`, `node tests/widths.cjs` and `node tests/interactions.cjs`. Both suites passed. [Image run](performance/images.json) transferred 762,576 / 725,693 image bytes. The 112,796-byte favicon is separately classified as Other. Mobile LCP 3065 ms coincided with a 1495 ms external stylesheet request. Desktop LCP was 1547 ms. All [12 captures](performance/images-visual.json) kept page heights and geometry within 1 px after correcting aspect ratios for rounded navigation variants. Inspected mobile lettering, waves, transparent menu art and expanded gallery. The new encoding softens some fine texture. Original URLs and photo selections remain intact. Disk storage grows by 4,545,412 bytes for variants.

**Next action** — Test local Poppins against the blocking Google stylesheet. Check font swaps, then audit AOS, Swiper and the remaining favicon request.

## 3. Local Poppins validated

Input `b189607`. Replaced the blocking Google stylesheet and its preconnects in Layout with `src/styles/fonts.css`, five unchanged v24 Latin WOFF2 files in `public/fonts/` and the [upstream license and provenance](performance/FONTS.md). Body, labels and controls use 400–800. The existing 900 declaration still resolves to the heaviest available face. No 300, italic or additional script subset was needed. Keep swap and the sans-serif fallback. Reassess glyph coverage for new languages.

Ran the build, dependency tree and diff checks, the protocol's cold sample, browser and visual commands with label `fonts`, and `node tests/widths.cjs`. All widths passed. [Font transfer](performance/fonts.json) fell from 79,099 to 40,212 bytes with no third-party CSS or separate font origin. Single cold mobile/desktop LCP was 1796/1478 ms and CLS was zero. The [unthrottled sample](performance/fonts-browser.json) recorded mobile shifts totalling 0.00310 during loading and none on desktop. These timings alone do not attribute the shifts to a particular font. All 12 [visual checks](performance/fonts-visual.json) matched the image checkpoint byte for byte. No font preload was added.

**Next action** — Remove AOS only if the three existing CSS hero animations preserve timing, final opacity, interaction and fallback behavior. Keep Swiper controls and the retirement mechanism.

## 4. Hero JavaScript and CSS validated

Input `6f8bf06`. Removed AOS initialization, attributes, fallback selectors, imported vendor CSS and obsolete declaration. Updated Hero, Layout, README, architecture guide, manifest and lock. Existing CSS animations already covered the three elements. A Chrome animationstart probe compared keyframes at 390 px. Content and CTA still fade from 20 px below in 1000 ms with 0/600 ms delay. Lettering still enters from 50 px above over 1200 ms with 300 ms delay. All end at opacity 1. Reduced motion now skips residual delays and effects. An observer would add work to animate already visible content.

Ran the build, dependency tree, Git checks, cold sample and visual protocol with label `scripts`, plus `node tests/navigation.cjs` and `node tests/interactions.cjs`. Both suites passed including JS-disabled, failed modules, swipe, keyboard and autoplay controls. [Screenshots](performance/scripts-visual.json) preserved geometry across 12 views. Minor hero edge rasterization differences accompany removal of the AOS transforms. After verification, `npm uninstall aos --offline --no-audit --no-fund --ignore-scripts` removed AOS and its three exclusive dependencies. The rebuild was byte-identical to the tested candidate.

Compared with the font checkpoint, JS shrank 14,830 bytes and CSS 25,896 bytes uncompressed. [Cold transfer](performance/scripts.json) fell 5,083 JS and 2,738 CSS bytes. Single-run mobile/desktop LCP 2175/1777 ms and TBT 703/93 ms show variability. The [baseline coverage](performance/baseline-browser.json) reported 10,224 of 14,830 AOS chunk characters used, shared navigation and pagination chunks of 71,910 and 8,763, and 44,775/39,183 local CSS characters used on mobile/desktop. Swiper already imports selective modules. Retain touch, navigation, pagination, autoplay and accessibility support. Initial coverage misses interactive and responsive states.

**Next action** — Replace the oversized favicon request with a small PNG variant, check Maps deferral and repeat the complete baseline protocol and regression suites. Retain the legacy worker endpoint.

## 5. Network and application validation complete

Input `ff59dca`. Updated the favicon in Layout, the [inventory](performance/IMAGES.md) and performance evidence. The new 64 px PNG brought the additional icon transfer from 112,796 to 6,501 bytes. The map destination and native lazy loading stayed intact. At both sizes the [browser sample](performance/final-browser.json) recorded zero Maps requests initially and one after scrolling. Retained the worker endpoint and selective cleanup.

Ran `npm run build`, `npm ls --all`, Git review and the three protocol commands with label `final`. All eight [navigation samples](performance/final.json) completed. [Waterfalls](performance/WATERFALLS.md) show one remaining blocking stylesheet. Cold transfer fell to 864,700 / 827,817 bytes from 3,547,762 / 3,273,128. Initial three-run cold LCP medians were 1799 / 1542 ms. TBT rose to 1106 / 61 ms. The first warm visits had slower LCP. See the audit for the expanded sample.

All [12 visual comparisons](performance/final-visual.json) stayed within 1 px of baseline geometry. The five browser suites in README passed. Nine widths reached eight cards. The static comparison verified all 45 inclusions and unchanged metadata, original PNGs, sitemaps, robots and worker. Separate [decode and delayed font checks](performance/final-assets.json) logged one hero background request and 41 decoded images at every width, with stable hero heights during font swap. TypeScript and Astro diagnostics passed. `npm audit --json` returned four moderate entries, zero high or critical.

**Next action** — Complete the additional paired cache measurements, record the combined medians, limitations and owner decisions in the audit and update the implementation plan. Do not start Phase 5.

## Review handoff

Final application commit `41264b8`. Repeated both builds with `BUILD=<output> node tests/performance.cjs <label> 1` in order final-a, baseline-a, baseline-b, final-b. The [reproduction guide](performance/README.md#repeated-cache-measurements) links the four extra result files and includes the aggregation command. Updated this log, the [audit](TECHNICAL_AUDIT.md#phase-4-results) and [implementation plan](IMPLEMENTATION_PLAN.md). No further application changes.

Five cold and three warm visits per build and profile gave mobile/desktop cold LCP of 2264/1626 ms before and 1799/1592 ms after. Cold transfer fell from 3,548,110/3,273,128 to 864,700/827,817 bytes. Warm LCP rose from 2010/851 to 2207/1600 ms. TBT direction varied between samples. Investigate main-thread load and hero paint timing on physical devices. Field INP remains unknown. The final `npm run build`, static comparison, `npm ls --all` and Git checks passed.

**Next action** — Wait for Phase 4 review and owner approval before starting Phase 5. Retrieve the documentation checkpoint with `git log -1 --oneline -- docs/PHASE_4_PROGRESS.md`. No push, merge or deployment.
