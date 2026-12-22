# Local performance measurements

Run from the repository root with Node 24.22.1, npm 11.19.1, system Chrome 158 and external Playwright 1.62.1 available through `NODE_PATH`. These measurements use Astro 7.5.2 static production output on Linux. Lighthouse 13.9.1 is an optional diagnostic tool installed in the ignored working directory.

```sh
export CHROME_PATH=/usr/bin/google-chrome
npm install --prefix .phase4-local/tools --ignore-scripts --no-audit --no-fund lighthouse@13.9.1
npm run build
node tests/performance.cjs trial 3
LIVE_FONTS=1 node tests/performance-browser.cjs trial
LIVE_FONTS=1 node tests/performance-visual.cjs trial
```

Use a fresh label for each experiment so the recorded evidence stays intact. Run one measurement process at a time. For the visual comparison, first run the visual script with label `baseline` against a build of `b566fc5` served as `dist/`. This regenerates the ignored reference PNGs and geometry. Keep the current test harness when measuring earlier output. The performance runner also accepts a static directory in `BUILD`. The committed JSON summaries are independent of temporary files.

## Navigation

| Profile | Viewport | DPR | CPU slowdown | Request latency | Download / upload |
|---|---|---|---|---|---|
| Mobile | 390 × 844 | 2 | 4× | 100 ms | 4,000 / 1,000 Kbit/s |
| Desktop | 1440 × 960 | 1 | 1× | 40 ms | 10,000 / 5,000 Kbit/s |

Lighthouse navigation audits use actual DevTools throttling, Chrome's own user agent and a loopback HTTP/1.1 server. HTML, CSS, JavaScript and SVG use gzip level 6. Cache headers allow one hour for subresources and disable storage for HTML and the retirement endpoint. Cold visits reset browser storage. The first cold visit of each profile is immediately followed by one warm observation with storage reset disabled. DNS, network and CPU scheduling can still vary. Real Google Fonts connections are allowed where configured. No scrolling or clicking during the navigation audit.

Compare cold medians from three runs per profile. Intermediate experiments use one cold sample per profile with `COLD_ONLY=1` and count 1, which gives directional evidence only. The raw files contain timings in ms, unitless CLS, final LCP selector, HTTP request count and Lighthouse transfer bytes by resource type including headers. Speed Index uses the Lighthouse filmstrip. TBT measures main-thread blocking in the lab. Neither TBT nor local click timing establishes field INP.

## Supplementary checks

- The Playwright browser script uses unthrottled DPR 1 Chrome with Google Fonts enabled and Maps stubbed. Record initial CSS used ranges, V8 JavaScript ranges, loaded faces, computed text weights, unexpected layout shifts and font completion. Character coverage is approximate and limited to initial state. Nested V8 blocks take precedence over containing ranges.
- Sample seven real passenger-increment clicks per viewport. `latency` measures from the click timestamp to the second animation frame as a lab proxy. `events` records click entries above the Event Timing threshold. Check Maps requests before scrolling and after bringing the iframe into view. These are request observations, without live map content.
- The visual script uses the Phase 3 matrix at DPR 1, loaded Poppins, all DOM images decoded, reduced motion, animations disabled and an empty Maps response. It compares full pages, hero, mobile dialogs, expanded gallery and a three-passenger quote. `mae` is mean absolute RGB channel error on a 0–255 scale. `over24Percent` is the fraction of channels differing by more than 24 levels, expressed as a percentage. `moved` counts visible boxes changing by more than 1 CSS px in position or size. Inspect captures when these change. Do not treat a similarity metric alone as visual approval.

[Additional asset checks](final-assets.json) used the same browser runner with reduced motion. At the nine regression widths, set height 844 below 768 and 960 otherwise, DPR 2 through 768 and 1 above it. Count requests matching `hero1.*`, wait for fonts, count lazy images, force eager loading and call `decode()` on every image. Check natural widths and document overflow. In separate 390 and 1440 px contexts at DPR 1, hold WOFF2 requests until 900 ms after DOMContentLoaded. Record the fallback geometry, release the requests, wait for `document.fonts.ready` plus 650 ms and sample again. Shift tuples give time in ms, score and affected node names for entries without recent input.
