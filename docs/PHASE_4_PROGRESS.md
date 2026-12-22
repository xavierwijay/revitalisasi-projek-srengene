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
