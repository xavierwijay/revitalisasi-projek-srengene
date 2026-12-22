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
