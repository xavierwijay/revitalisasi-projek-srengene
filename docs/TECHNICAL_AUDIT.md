# Srengenge Surf Trip technical audit

## Phase 4 results

**Phase 3 baseline `b566fc5` · 22 December 2026 · local static builds**

Read the [protocol](performance/README.md), [checkpoint log](PHASE_4_PROGRESS.md), [baseline runs](performance/baseline.json), [final runs](performance/final.json) and [first cold request waterfalls](performance/WATERFALLS.md). These results refer to lab profiles. No field INP or production Core Web Vitals compliance is inferred.

### Load and interaction measurements

Lighthouse 13.9.1 and Chrome 158 used DevTools throttling with a local gzip server. Mobile used 390 × 844, DPR 2, 4× CPU slowdown, 100 ms latency and 4 Mbit/s download. Desktop used 1440 × 960, DPR 1, native CPU, 40 ms and 10 Mbit/s. Each cell is the median of five cold or three warm runs per build and profile. The [repeated cache measurements](performance/README.md#repeated-cache-measurements) include the initial series and two more comparisons of the same outputs. Times are milliseconds. A smaller value is better for each column.

| Profile | Build | FCP | LCP | CLS | TBT | Speed Index |
|---|---|---:|---:|---:|---:|---:|
| Mobile cold | Phase 3 | 1366 | 2264 | 0.00308 | 1269 | 4945 |
| Mobile cold | Phase 4 | 833 | 1799 | 0.00308 | 1106 | 1669 |
| Desktop cold | Phase 3 | 970 | 1626 | 0 | 113 | 2422 |
| Desktop cold | Phase 4 | 554 | 1592 | 0 | 61 | 1253 |
| Mobile warm | Phase 3 | 837 | 2010 | 0.00308 | 2184 | 1493 |
| Mobile warm | Phase 4 | 476 | 2207 | 0.00308 | 956 | 827 |
| Desktop warm | Phase 3 | 354 | 851 | 0 | 58 | 944 |
| Desktop warm | Phase 4 | 529 | 1600 | 0 | 5 | 682 |

Cold FCP and visual completion improved. Mobile cold LCP improved by 465 ms. Desktop improved by just 34 ms, small relative to the variability. **Warm LCP regressed by 197 ms on mobile and 749 ms on desktop** despite cache hits. All warm mobile samples switched from lettering to the small hero heading. Desktop warm visits previously selected the logo twice and the heading once. The final visits selected the heading twice and the hero section once. These changes complicate interpretation of the LCP differences.

**Main-thread blocking remains open.** The first three cold runs showed TBT rising from 639 to 1106 ms on mobile and 17 to 61 ms on desktop. After the repeats, median TBT fell relative to baseline on both profiles. Mobile cold TBT ranged from 439 to 5101 ms before and 689 to 1367 ms after. CPU scheduling varies, and earlier paint changes the measured blocking window. These results do not establish a consistent improvement in startup responsiveness.

All ten Phase 3 cold runs selected `.hero-title`. Final cold mobile chose the same lettering, while desktop chose `.hero-seo-h1`. On the first mobile run, lettering finished at 605 ms versus 1183 ms. The background finished at 1604 ms versus 7237 ms. Element render delay still accounted for 1134 ms of the first final mobile LCP. The entrance animation and main-thread work warrant profiling together before any change in motion design.

The [baseline](performance/baseline-browser.json) and [final interaction samples](performance/final-browser.json) recorded seven real booking increments at each width. Median click to second animation frame moved from 27 to 26 ms on mobile and 37 to 27 ms on desktop. Median reported click Event Timing moved from 16 to 24 ms and 40 to 16 ms respectively. These are small, unthrottled observations of one interaction after startup, with quantized timings and a 16 ms Event Timing threshold. No field INP data was available.

### Network and build output

| Median cold bytes | Mobile before | Mobile after | Desktop before | Desktop after |
|---|---:|---:|---:|---:|
| HTML | 11,996 | 13,860 | 11,996 | 13,860 |
| Images | 3,406,650 | 762,576 | 3,132,016 | 725,693 |
| Fonts | 79,099 | 40,212 | 79,099 | 40,212 |
| Stylesheets | 15,174 | 11,443 | 14,826 | 11,443 |
| Scripts | 35,191 | 30,108 | 35,191 | 30,108 |
| Other, including favicon | 0 | 6,501 | 0 | 6,501 |
| **Total** | **3,548,110** | **864,700** | **3,273,128** | **827,817** |
| HTTP requests | 39 | 28 | 38 | 32 |

Baseline mobile stylesheet transfer varied by 348 bytes across visits. Total cold transfer fell by 75.6% on mobile and 74.7% on desktop. Images alone fell by 77.6% and 76.8%. Warm transfers were limited to HTML. Local cache policy is a lab assumption. Uncompressed output changed from 63,543 to 72,469 HTML bytes, 92,710 to 67,428 CSS bytes and 107,423 to 92,593 external JS bytes. Additional HTML includes responsive image candidates and dimensions. Extra on-disk image versions are described in the [34-file inventory](performance/IMAGES.md).

- **Images.** Used Astro Image for visible assets and getImage for the CSS background and favicon. WebP preserves transparency, uses one modern format and avoids an additional Picture source for each asset. The original 1531 × 861 background retains the width needed for height-based phone cropping. A single preload advances the CSS image request. The lettering alone receives high fetch priority. 41 images have dimensions, 32 have srcsets and 39 are lazy. All historical PNGs and social image URLs remain available.
- **Fonts.** The prior blocking Google stylesheet requested 300–800. Loaded resources comprised five Latin faces plus another 400 subset. The local [licensed files](performance/FONTS.md) cover 400–800. The CSS 900 declaration still matches the heaviest available face. Unused 300 and additional scripts are excluded. The local stylesheet remains render blocking. No font preload was added. Check glyph support when adding new languages.
- **JavaScript and CSS.** AOS retirement removed a 14,830-byte chunk and 25,896 bytes of CSS relative to the font checkpoint. The three existing hero animations retained normal keyframes, delays, durations and end opacity. Reduced motion now skips their delays. Swiper and the three section entry points total 92,593 external bytes, including shared navigation and pagination chunks of 71,910 and 8,763. Selective imports preserve touch, accessibility, controls and autoplay. Initial mobile JS coverage reported 49,518 of 110,428 local source characters used before and 39,283 of 95,598 after. CSS usage was 44,775 of 92,815 and 43,640 of 67,533. Coverage includes inline code. Unvisited states are not a removal list.
- **Network.** Removed external font preconnects and CSS. The full PNG favicon had shared the original header request. Once the logo became WebP, that icon caused its own 112,796-byte request. A 64 px PNG now transfers 6,501 bytes. Both tested profiles issued zero initial map requests and one on scrolling. Keep native iframe lazy loading and the existing Maps URL. No new caching worker or third-party facade.

### Visual and functional validation

- The [12 final comparisons](performance/final-visual.json) covered full pages, heroes, mobile and tablet menus, the expanded mobile gallery and three-passenger quotes. Full document heights stayed at 6695, 6332 and 6377 px for 390, 768 and 1440 px respectively. No visible box moved or resized by more than 1 CSS px. Full-page mean RGB channel differences were 0.720, 0.633 and 0.599 out of 255. The largest mean difference was 2.467 in the expanded gallery. The [image checkpoint](performance/images-visual.json) captures the WebP change separately. Manual inspection of desktop and mobile heroes, menu edges and the mobile gallery showed slightly softer texture with the same composition and readable lettering. Subsequent hero edge differences accompanied removal of composited AOS transforms. Font migration alone produced identical captures.
- A [separate delayed WOFF2 check](performance/final-assets.json) at 390 and 1440 px held the fonts until after initial rendering. All five faces then loaded. Hero heights stayed 844 and 960 px, heading heights stayed 34 px and the larger CTA narrowed from 226 to 224 px. The full document grew by 148 and 44 px as text reflowed. Mobile shift entries during the probe summed to 0.00336 and included the About sticker. Desktop showed no entries. These sums are separate from navigation CLS. Keep the fallback usable and recheck wrapping with slow fonts during responsive testing.
- All five existing Chrome suites passed against the final build without reported console errors, uncaught page errors or missing local resources. Widths were 320, 375, 390, 414, 768, 1024, 1280, 1440 and 1920 px. All eight cards were reachable at each width. A separate pass forced every lazy image to decode at each width, with 41 successful decodes, one background request and zero document overflow each time.
- Navigation, focus, scroll locking, failed modules, JavaScript disabled, gallery, keyboard, independent touch and mouse controls, autoplay, pause and reduced motion passed. Four fixed-price packages matched exact totals and decoded WhatsApp drafts at 1, 2, 3, 5 and 10 passengers and back to 1. Three at Rp 950.000 still give Rp 2.850.000. One custom inquiry and three unavailable packages retained their states. The worker suite covered fresh, orphaned cache, returning, update and unrelated-root cases, including unrelated cache preservation.
- A static comparison against the retained Phase 3 build matched 850 text tokens and selected attributes, all 45 inclusions, JSON-LD, map destination and canonical URL. All 144 local references checked resolved. Sitemaps parsed and matched. Robots, original PNGs and the retirement endpoint were byte-identical.
- Production build and npm dependency tree passed. External TypeScript 6.0.3 passed with `--noEmit`. Astro diagnostics via `@astrojs/check` 0.9.12 reported 0 errors, warnings or hints across 29 files. npm audit exited 1 with the same four moderate entries through Astro, SVGO, css-select and css-what, zero high or critical. Track compatible upstream fixes. No downgrade or forced fix was applied.

### Remaining risk and test limits

A supplementary Chrome long-animation-frame trace under CPU contention showed forced layout during carousel initialization in both builds, including Packages. It was taken under different conditions and cannot attribute the TBT change. Isolate startup work with a performance trace on a representative phone before changing Swiper initialization. Verify touch and keyboard readiness and layout stability before deferring any controls.

No production field data, device fleet, Safari, Firefox, assistive technology, live Maps interaction, message delivery, CDN or deployment tests were included. The browser suites intercept external destinations. The lab recorded the map request and decoded WhatsApp drafts without sending messages. The [owner decisions](ARCHITECTURE.md#owner-decisions) on location, business identity, host, offers, hours, payments and testimonials remain open.

### Hosting recommendations for a future staging review

Verify compressed text responses and content types, negotiated Brotli or gzip, immutable caching only for content-hashed URLs and revalidation for HTML and `/sw.js`. Version public font URLs when replacing their contents. Confirm the existing worker script remains directly available at root scope over HTTPS, including for previously used origins. Check apex and www behavior with the owner before changing redirects or canonicals. No production or CDN configuration changed.

**Review gate** — Phase 4 awaits review. After approval, prioritize breakpoint boundaries, short landscape screens, touch targets, zoom, wrapping during font swap and carousel geometry on physical devices. Phase 5 has not started.

## Phase 3 results

**22 December 2026 · local branch `refactor/technical-modernization` · application checkpoint `abe2483`**

Phase 3 was approved at `b566fc5`. The [architecture guide](ARCHITECTURE.md) explains the source tree, component boundaries, catalog, browser lifecycle, tokens and owner decisions. [Implementation checkpoints](IMPLEMENTATION_PLAN.md#phase-3--consolidate-data-and-component-ownership) separate application changes from documentation.

### Recovery and evidence

- **Earlier session.** The checkout contained `3d98fc0` (catalog, card, booking and tests) and `d8e31da` (shared data, repeated sections and typing). Nothing was staged. Scoped styles, two new stylesheets, layout imports, README and the architecture guide still needed local commits. The earlier session reported a clean temporary install and matching build. Its temporary logs and screenshots were unavailable on resumption.
- **Resumed session.** Preserved the existing `dist/` before rebuilding. Compared every output file against the fresh production build with `diff -qr` and found no differences. Built the Phase 2 source from `git archive 684a62b` in a temporary directory with the same installed dependencies. The measurements and test results below come from the resumed session. No checkout switch, application rewrite or project dependency installation was necessary.

### Measured changes

| Metric | Phase 2 · `684a62b` | Phase 3 · `abe2483` |
|---|---:|---:|
| Source files under `src/` | 12 | 21 |
| Source bytes | 186,111 | 118,831 |
| Source lines counted by newline | 7,564 | 4,370 |
| Package card templates | 8 | 1 |
| Rules across all shared stylesheets | 668 | 41 |
| Rules including component styles | 846 | 434 |
| Declarations including component styles | 3,151 | 1,677 |
| `!important` across all authored CSS | 109 | 4 |
| External production CSS bytes | 117,783 | 92,710 |
| External production JS bytes | 107,442 | 107,423 |
| Generated HTML bytes | 62,452 | 63,543 |

PostCSS counts include keyframe steps. The new shared count includes tokens, base and carousel styles. `global.css` alone is 3,736 bytes with 28 rules. The four remaining important declarations handle reduced motion and uninitialized controls. Production totals use uncompressed `dist/_astro/` CSS and JS and `dist/index.html`. They exclude public images and the unchanged retirement worker. CSS fell by 25,073 bytes (21.3%). HTML grew by 1,091 bytes with the new scoped markup and booking hooks. These byte counts do not establish a change in field performance.

### Resumed validation

Node 24.22.1, npm 11.19.1, Chrome 158 and external Playwright 1.62.1. All five [browser checks](#reproducing-the-browser-checks) exited 0 with no console errors, page exceptions or missing local resources.

| Check | Observed result |
|---|---|
| Build and compatibility | One static page. `npm ls --depth=0` and `npm ls --all` passed. Astro 7.5.2, Swiper 12.2.0, AOS 2.3.4 and sitemap 3.7.8. Manifest, lockfile and public assets unchanged. |
| Diagnostics | External TypeScript 6.0.3 `tsc --noEmit` and `@astrojs/check` 0.9.12 `astro-check` exited 0. Astro checked 27 files with zero errors, warnings or hints. The standalone tools were restored offline outside the project. Archived scripts stay outside the strict active project. |
| Static comparison | 906 normalized content tokens and selected attributes matched, including all 45 feature entries, decoded links, image alternatives, metadata and parsed JSON-LD. 15 unique IDs, 17 resolved fragments and 48 local references with files. Both XML sitemaps parsed. Sitemaps, robots and `sw.js` matched byte for byte. |
| Widths | 320, 375, 390, 414, 768, 1024, 1280, 1440 and 1920 px passed with stubbed fonts and again with Google Fonts enabled. All eight packages reachable in order and back to the start. No document overflow, sampled row clipping or Swiper size mismatch. |
| Booking | Four fixed offers at 1, 2, 3, 5 and 10 passengers, exact displayed and decoded WhatsApp amounts, decrement floor, independent counters and initial links without JS. ID 5 × 3 produced Rp 2.850.000. One custom inquiry without a price and three unavailable cards without links. |
| Navigation and fallback | Dialog focus, keyboard, Escape, backdrop, close button, scroll lock and restoration, responsive change and desktop anchors passed. Disabled JS and unavailable modules both preserved the visible hero, footer navigation and six mobile photos. All eight fallback cards fit without overlap at 320, 768 and 1440 px. |
| Interaction | Mobile gallery 4 → 6 → 4, desktop gallery, independent swipes, keyboard, mouse and touch controls, final package at 768 px, Tab through the five inquiries, autoplay pause, resume and reduced motion passed. |
| Worker | Fresh, orphaned caches, returning profiles, update-only and unrelated-root scenarios passed on loopback. Reopen and reload were included. Unrelated workers and caches survived, including `other-app` and `srengenge-future`. |
| Security | `npm audit --json` exited 1 with four moderate entries covering Astro, css-select, css-what and SVGO. Zero low, high or critical entries. The proposed Astro 5 downgrade was rejected. Keep SVG build inputs trusted and monitor compatible upstream releases. |

### Visual comparison

All **12 regenerated PNG pairs** matched byte for byte and produced zero changed RGBA pixels. Both builds used reduced motion, disabled transitions and animations, decoded local images, loaded Poppins and a stubbed Maps frame. Full-page captures used document height and a clip at the actual viewport width to exclude offscreen slides. Viewport captures used the states below. This checks the captured states only.

| Width | Full page | Viewport | States compared at viewport size |
|---|---|---|---|
| 390 | 390 × 6695 | 390 × 844 | Hero, open dialog, expanded gallery, ID 5 at three passengers |
| 768 | 768 × 6332 | 768 × 960 | Hero, open dialog, ID 5 at three passengers |
| 1440 | 1440 × 6377 | 1440 × 960 | Hero, ID 5 at three passengers |

### Limitations and remaining decisions

The resumed checks reused installed project dependencies. The earlier clean install was not repeated. No WhatsApp message was sent. Production worker populations, real devices, Safari, Firefox, screen readers, live Maps interaction, rich-result validation, zoom, animation timing, fresh axe scans and field Web Vitals were outside the resumed checks. Phase 2 contrast and heading-order findings remain open. The standalone type tools and browser runner remain external prerequisites.

The [owner decision table](ARCHITECTURE.md#owner-decisions) records region, map, identity, offer, business hours, payment, testimonial and canonical host conflicts. Preserve the published claims until verified. Keep worker retirement available for returning visitors. Phase 4 results are recorded above.

## Phase 2 results

**Local implementation on `refactor/technical-modernization` · 22 December 2026.** Phase 1 findings below describe `d667737`. This section supersedes the old pricing recommendation and status. Phase 2 was approved before the architecture work. The [implementation plan](IMPLEMENTATION_PLAN.md#phase-2--technical-cleanup) records checkpoints and rollback steps.

| Area | Phase 1 | Phase 2 evidence |
|---|---|---|
| Worker · W1 | Four missing precache resources and unsafe cache eviction | Retired at the old root path. Fresh, orphaned, returning, update-only and unrelated-root scenarios passed. Two controlled tabs, reopening and repeat visits were exercised. Unrelated cache names, including `srengenge-future`, and separate worker registrations survived. |
| Startup · L1 | Loader blocked the page and the hero remained transparent with scripts disabled | No loader. The hero, fallback menu, six mobile photos, non-overlapping card grid and initial links work without modules. One-person booking URLs render in HTML. Counter controls start disabled. |
| Navigation · N1 | Header top −1200 px at scroll Y 1200. Mobile trigger at −680 px after scrolling up to Y 700 | Desktop header top 0 px, mobile trigger top 20 px. Native dialog, keyboard entry, Tab through the five links, Escape, close button, backdrop, focus return, scroll restoration and desktop resize passed. |
| Carousels · R1, J1 | At 768 px only the first four packages were reachable by arrows. About moved Reviews. | All eight cards fit horizontally when reached. The carousel returned to its start at each width. First-slide measurements matched each Swiper instance within 1 px. At 768 px a combined sequence of Enter, mouse click and taps reached the final card. Three independent touch swipes moved only the intended slider at 390 px. |
| Booking · B1 | ID 5 × 3 showed `Rp 2.9jt` | Visible and decoded WhatsApp totals both show **Rp 2.850.000**. All four fixed-price packages were tested at 1, 2, 3, 5 and 10 people, returning to one. The custom inquiry is unchanged. Three unavailable offers remain disabled without links. |
| Accessibility · A1 | Duplicate banner, CTA label mismatch, autoplay under reduced motion, no review pause | Native controls and focus styles added. Tab reached all five inquiries. Autoplay pause, resume and reduced-motion stop were exercised. A repeat axe-core 4.14.1 scan with Poppins at 390 and 1440 px found two rule categories at each width, down from six. Contrast (four and three elements respectively) and heading order (one each) remain open. |
| CSS · C1, H1 | 119,080 bytes of global CSS, 822 rules, 427 `!important` declarations | 89,547 bytes, 668 rules, 102 `!important` declarations. Removed obsolete menu hacks and 113 gallery rules using 29 class names absent from current source and generated markup/scripts. Kept the current gallery markup, responsive composition and artwork. |
| Output · P1 | 136,902 CSS bytes, 102,910 external JS bytes, 60,170 HTML bytes | 117,783 CSS bytes, 107,442 external JS bytes, 62,452 HTML bytes. CSS fell by 19,119 bytes. Enhanced controls, Swiper accessibility support, initial links and migration code add JS/HTML. These are uncompressed file sizes. Runtime speed still needs measurement. |
| Dependencies · D1 | Astro 7.5.2, four moderate npm entries | Manifest and lock unchanged. Both npm tree checks passed. Audit exited 1 with four moderate, zero high and zero critical. No forced fixes. |

### Phase 2 verification and limitations

- All five browser suites exited 0 against the final application build at `60026c1`. The runner recorded no console errors, uncaught page errors or missing local resources. External services were isolated as described below.
- Production builds completed at the baseline, worker, navigation, pricing, carousel and cleanup checkpoints. The output contains one static page. Checks found 15 unique IDs, 17 resolved fragment references and 48 local page URL references with matching files. Both sitemap XML files and JSON-LD parsed. Source comparisons preserved all eight IDs, titles, advertised amounts, durations and 45 feature entries.
- Headless Chrome 158 and external Playwright 1.62.1 covered **320, 375, 390, 414, 768, 1024, 1280, 1440 and 1920 px**. At each width the document fit, initial gallery count was four, configured and rendered slide widths agreed, and sampled price, package footer and review rows had no horizontal overflow. Regression checks included a separate Google Fonts run. Desktop hover and mobile 4 → 6 → 4 gallery behavior passed. The no-script geometry checks used 320, 768 and 1440 px.
- Early runs exposed legacy review text overflow at 320 px and an extra 8 px at 1280 px after removing body containment. Review wrapping and local artwork/slide bounds resolved them. The worker test now waits for actual storage and registration state. Width checks await transforms before measuring. The navigation fallback test uses reduced motion to avoid measuring during smooth scrolling.
- The browser runner serves only `dist/` on loopback. Worker fixtures use real browser registrations with a benign local predecessor. The old cache-deleting implementation was never executed against live storage. Existing controlled documents can retain their controller until navigation. Keep the retirement URL available for infrequent visitors. Storage access can be restricted by the browser.
- No WhatsApp message was sent. Tests inspect the decoded URLs. Real device gestures, Safari/Firefox, screen readers, production service worker populations, Maps iframe interaction, clean installation, independent type checking, field Web Vitals and Google rich-result testing were not exercised in Phase 2.
- **Unresolved owner decisions** remain the official region/address, map pin and meeting point, structured offers, hours, payment claims and preferred canonical host. No business address, coordinate, schema, domain, phone number or published base price changed. Public image candidates and the archive were retained because external use cannot be excluded. Follow the verified baseline in S1 and S2 below before any factual edit.

### Reproducing the browser checks

Run from the project root after installing the locked dependencies. The browser checks require an external Playwright installation with Chromium available. Set `NODE_PATH` to its containing node_modules directory if necessary and `CHROME_PATH` to an installed Chrome executable if using system Chrome. These tools are outside the site's dependency tree. The runner uses isolated contexts, stubs third-party content by default and exits on assertion or browser errors.

```sh
npm run build
npm ls --depth=0
npm ls --all
node tests/worker.cjs
node tests/navigation.cjs
node tests/booking.cjs
node tests/widths.cjs
node tests/interactions.cjs
# Optional second pass with Google Fonts enabled
LIVE_FONTS=1 node tests/widths.cjs
npm audit --json
```

## Phase 1 baseline

**Phase 1 · 22 December 2026 · `refactor/technical-modernization` · `d667737` (`v2-astro7-stable`)**

The static Astro build succeeds. The first fixes should restore access to trips at tablet widths, make navigation reliable and retire the broken worker safely. Keep the current design, package order, integer prices and booking behavior under regression tests. The owner subsequently approved exact totals in Phase 2. Location details remain unresolved. See the [implementation plan](IMPLEMENTATION_PLAN.md).

## Scope and evidence

The initial checkout was clean. The review covered all 96 tracked paths before documentation changes. These comprised 11 source files, 38 public files, 40 legacy files and seven project, configuration and dependency files. The review compared the legacy and current CSS, scripts, markup, worker, image blobs and configuration, then checked the dependency tree and the emitted page. The legacy archive is outside the static output. The local modernization branch is separate from `main` at `85a43c7`.

The build ran in a temporary export of HEAD with a copy of the installed dependencies. Headless Chrome 158 loaded the result from an isolated local static server that returned real 404s. No production registration, cache, message, booking or deployment was changed. Public checks were read-only. Browser observations below concern the local build unless marked live.

## Priorities

High severity affects access to offers, accuracy of customer information, or a whole navigation path. Medium affects usability, maintenance or delivery. Low represents cleanup with limited immediate impact. Effort is relative. S is a localized change, M spans a component and its tests, L crosses sections or needs staged migration. Phase numbers indicate proposed work after approval.

| ID | Severity | Impact and evidence | Effort | Phase |
|---|---|---|---|---|
| R1 | High | At 768 px the last four cards are unreachable with package arrows, including the custom inquiry. Measured and configured slide widths diverge. | M | 2, 5 |
| N1 | High | Fixed navigation scrolls away. The open mobile menu remains hidden to assistive technology and Escape does nothing. | M | 2, 6 |
| L1 | High | A failed or disabled script leaves the loading screen over the page and booking links at `#`. | S–M | 2, 3 |
| B1 | High | A three-person Rp 950,000 trip produces a rounded WhatsApp quote. Multiple price sources can drift. | M | 3, owner decision |
| S1 | High | Search markup represents three unavailable trips and conflicting regions. Visitors may see incorrect pricing or directions. | M | 3, 6 |
| W1 | High | Worker installation fails locally. If activation succeeds elsewhere the worker deletes unrelated origin caches. | M | 2 |
| J1 | Medium | About navigation moves Reviews. Duplicate setup paths and document-wide queries make future changes fragile. | S | 2 |
| C1 | Medium | Global CSS overrides component and Swiper dimensions. Hidden overflow masks internal clipping. | L | 3, 5 |
| A1 | Medium | Missing focus indications, heading levels, accessible labels, motion controls and low contrast impede use. | M | 2, 6 |
| P1 | Medium | Heavy, unsized PNGs, font requests and overlapping hero effects delay content and risk shifts. | M | 4 |
| S2 | Medium | Canonical, sitemap and social URLs use a redirecting host. Social dimensions are wrong. | S | 6 |
| D1 | Medium | Four moderate npm entries share a transitive selector parser. No automated test scripts guard updates. | S to monitor | All |
| H1 | Low | Unused files, repeated markup and speculative comments increase review cost. | S | 2, 3 |

## Business behavior to preserve

`src/components/Packages.astro:27–507,765–833` renders eight cards in this order. The four fixed-price entries start at one passenger, stop at one on decrement, increase independently and have no defined upper bound.

| ID | Display name | IDR per person | State | Observed display at 3 pax |
|---|---|---:|---|---|
| 2 | surfin pacitan 3D2N | 2,400,000 | Bookable | Rp 7.2jt |
| 5 | surfin pacitan 2D1N | 950,000 | Bookable | Rp 2.9jt |
| 7 | mengarungi laut lepas 2D1N | 1,800,000 | Bookable | Rp 5.4jt |
| 8 | mengarungi laut lepas 3D2N | 2,700,000 | Bookable | Rp 8.1jt |
| 4 | INTENSIVE TRIP | Negotiated | Custom WhatsApp inquiry, no counter | — |
| 3 | Surf Only | 250,000 | Unavailable | — |
| 6 | One Day Surf | 550,000 | Unavailable | — |
| 1 | Wediombo Surf & Camp | 750,000 | Unavailable | — |

**B1.** At 390 px, DOM button activations at one, two and three passengers and back to one confirmed all four price paths. For ID 5 the integer calculation gives Rp 2,850,000. The formatter uses one decimal for millions. Both the visible total and decoded draft say `Rp 2.9jt`, which reads as Rp 50,000 more. This is a draft quote, with no evidence of payment collection. Phase 2 corrected the formatter with owner approval. This table preserves the original observations.

The card heading, price label, initial total, data attribute, client lookup and JSON-LD are maintained separately. Only the data attribute drives multiplication. Lookup prices are unused, ID 6 falls back to “Trip”, and the handler assigns link attributes even to disabled buttons. Those buttons stayed disabled in the test. The custom link remains separate. All four decoded booking drafts targeted `wa.me/6285183001691` with the corresponding name, count and formatted total. Footer uses a leading plus in its URL path, unlike Contact and Packages. Preserve each entry point's message and verify URL normalization independently.

## Navigation and interaction

- **N1.** `src/styles/global.css:95–118,236–252,6141–6215` applies layout and paint containment to the body containing the fixed header. At desktop scroll Y 1200 the header top measured −1200 px. After scrolling back up on mobile to Y 700 the header gained `scroll-up` but the burger top was −680 px. Check containment and clipping before changing the scroll listener. The existing listener is passive.
- `Header.astro:59–102,193–228` gives both overlay and panel dialog roles. Opening changed the trigger's expanded state, yet the panel retained `aria-hidden="true"`, focus stayed on the burger and Escape left scroll locked. Following Gallery closed the panel and reached `#gallery`. No focus return, background isolation, scroll restoration or breakpoint reset is implemented. The old archive had an Escape handler.
- **L1.** `Header.astro:4–7,147–161` waits for load plus 500 ms and also arms a two-second timer with further hide timers. Both paths need JavaScript. With JavaScript off, the hit target was `#loading`, hero content opacity was zero and the first booking href was `#`. Restore readable content and one-person links in HTML before enhancing counters and sliders.
- **J1.** `About.astro:263–317` and `Reviews.astro:390–435` both target `.next-btn` and `.prev-btn`. Reviews controls live outside its Swiper root. With autoplay stopped for isolation, About Next advanced both indices from 0 to 1 at 390 and 1024 px. Package Next moved only Packages. Use local element references for each set of controls.
- Both sections initialize immediately and subscribe to `astro:page-load`. No client router is mounted, so double initialization on an ordinary load was **not observed**. The extra path would create an ownership problem if routing were added. About imports Autoplay without enabling it and observes parent mutations on static content. Reviews repeats Swiper CSS imports from Layout. Bundle duplication is unproven.
- `Gallery.astro:305–330` selects every `.hidden-item` in the document and infers state from the first. At 390 px expand and collapse produced 4 → 6 → 4 photos and changed the button label. Preserve scroll-back and the separate desktop composition. Desktop cards offer hover captions and a pointer cursor but no click action or lightbox in this baseline.

## Worker and offline decision

**W1.** `src/pages/index.astro:38–49` registers `/sw.js`. Its contents match `legacy_backup/sw.js` byte for byte. Locally `/`, `/index.html` and the logo returned 200. Four entries returned 404, namely `/styles.css`, `/script.js`, `/img/backgroundhero.png` and `/img/texthero.png`. The [Cache.addAll contract](https://developer.mozilla.org/en-US/docs/Web/API/Cache/addAll) explains the failed installation. The registration promise logged success, yet the fresh browser context had zero registrations after settling and retained `srengenge-static-v1.1.0`. Host rewrite behavior may differ.

Lines 92–106 preserve only `srengenge-v1.1.0`, while writes use `srengenge-static-v1.1.0` and `srengenge-dynamic-v1.1.0`. Activation would delete both and every other cache on the origin. This is a code-path risk, not an observed production deletion. Fetch handlers also lack bounded eviction, origin, method and success checks. Some writes are detached from the event lifetime.

There is no manifest, offline-specific journey, saved booking flow or documented offline requirement in the current site. WhatsApp completion and live Maps need connectivity. An old optimization note mentions fallback, with no acceptance tests. Recommend retirement unless offline browsing is a confirmed need. Keep a same-URL cleanup worker for returning clients and independently handle orphaned cache names. Deleting the script alone leaves an incomplete migration. The approved migration is recorded in Phase 2 above.

## Responsive baseline and CSS

**R1 and C1.** The first sweep used fresh Chrome pages, heights of 844 px for phones and 960 px otherwise, touch emulation through 1024 px, and third-party requests blocked. A second sweep resized with Poppins loaded and Maps blocked. All nine document widths matched their viewports in both sweeps. The table shows local content overflow measured by `scrollWidth − clientWidth` in CSS pixels. Intentional offscreen slides are excluded from those deltas. Root and container clipping means this check alone cannot establish usability.

| Width | Navigation / gallery | About / Packages / Reviews configured slides | Result |
|---:|---|---|---|
| 320 | Burger / mobile | auto / auto / 1 | Package price row +18, footer +14. Review footer +78, card +48. |
| 375 | Burger / mobile | auto / auto / 1 | Review footer +23. |
| 390 | Burger / mobile | auto / auto / 1 | Review footer +8. Mobile menu and carousel failures reproduced. |
| 414 | Burger / mobile | auto / auto / 1 | No overflow in sampled price and review rows. Review arrows hidden. |
| 768 | Burger / desktop | 2 / 2 / 2 | Actual slide widths 720 / 728 / 688 versus Swiper's 348 / 352 / 332. Review arrows hidden. |
| 1024 | Desktop / desktop | 3 / 3 / 3 | Review footer +42, card +12. About arrow moves Reviews. |
| 1280 | Desktop / desktop | 4 / 3 / 3 | Sampled rows fit, all four About cards shown and arrows hidden. |
| 1440 | Desktop / desktop | 4 / 3 / 3 | Sampled rows fit. Desktop Gallery anchor and hover worked. |
| 1920 | Desktop / desktop | 4 / 3 / 3 | Sampled rows fit. The 1152 px carousel and 1032 px gallery remain capped. |

At **768 px**, six clicks on Next set `isEnd` true. Each click moved 376 px while cards were spaced 752 px apart. The fourth card started at x=30, the fifth at x=782. A single click initially straddled two cards. Keyboard and gesture reachability need separate checks. The global `width: 100% !important` rules at `global.css:4144–4149,4364–4369,4564–4569,4687–4692` compete with the 640 px Swiper breakpoint and the scoped 85% mobile width in `Packages.astro:557–561`. Test the entire 640–1023 interval and both sides of each threshold.

The phone burger measured 40 × 34 px, active passenger controls about 41 × 41 px and package arrows 44 × 44 px. Aim for 44 px actionable areas on primary touch controls. A smaller measurement alone does not establish a WCAG failure. The H1 stays at 11.2 px across all nine widths. Global `.section`, `.container`, `.pax-total` and `.review-card` rules interact with local margins, padding and overflow. At 320 px text wraps within narrow cards, while longer labels and the fixed-width review badge compete with the stars. Keep space for the existing artworks and test longer totals.

PostCSS counted **822 rule blocks, 433 distinct selector strings, 47 media blocks and 427 `!important` declarations** in 119,080 bytes of global CSS. Repetition includes legitimate responsive rules. A comparison to `legacy_backup/styles.css` shows only 82 additions and seven deletions. The following conflicts deserve priority.

- `.btn-outline` is defined at the start and again near line 220. `fadeInUp` appears at 415 and 426, `float` at 1320 and 3142. Body containment and broad overflow hiding at 4015 and 5451 obscure positioning errors.
- The 768–1023 block at 4310 contains nested maximum-767 rules at 4380 onward that cannot match. `.section.about#review` cannot match the current Reviews section. Old selectors for `.package-card`, `.gallery-expand-btn`, `.contact-cta` and `.review-stars` have no matching current markup. Preserve shared descendants and runtime-generated Swiper states during removal.
- In one 768 px run through package navigation, Chrome CSS coverage reported 47,124 of 136,898 stylesheet characters used (~34%). Unvisited variants, states and breakpoints remain possible. This is a triage signal only.

## Performance and assets

**P1.** Fresh production output contained 60,170 bytes of HTML, one 136,902-byte stylesheet and seven JS files totaling 102,910 bytes. Local gzip estimates for CSS and JS are 20,089 and 32,681 bytes respectively, excluding inline code and external resources. These are file measurements, not network transfer guarantees.

| Asset group | Evidence | First action |
|---|---|---|
| Public images | 34 PNGs, 5,609,654 bytes. All 41 rendered image tags lack explicit width/height and srcset. Some wrappers already reserve space. | Reserve aspect ratios. Generate variants only where useful. |
| Hero | CSS background `hero1.png` is 1531 × 861 and 871,382 bytes. `herotext1.png` is 701 × 218 and 100,166 bytes. Logo and hero lettering have high priority. | Preserve crop, overlay and transparent lettering. Measure the real candidate before adding preloads. |
| Section art | Five heading PNGs total 1,161,670 bytes. The 908 × 1088 coconut sticker alone costs 499,143 bytes. | Size to actual slots, preserve alpha and avoid eager loading below the fold. |
| Gallery | At 390 px, all six expanded images rendered at 153 px wide from 336–479 px originals. At 1440 px, g3 renders at 292 px from a 262 px original. | Retain distinct photo selections. Avoid artificial upscaling. |
| Unreferenced candidates | `gallery/g2.png`, `gallery/g4.png`, `mobile/m-g1.png` under `public/img` total 719,136 bytes. No source or built page, CSS or JS references. | Check inbound links before deletion. Removing them saves output storage, with no demonstrated page-load savings. |

- **LCP.** In separate local runs with Poppins and without Maps, the last observed candidate before interaction was the hero lettering at 2,132 ms (390) and 2,636 ms (1440). CSS keyframes, AOS and the loading screen overlap. Only three Hero nodes use AOS. Compare a CSS-only entrance with the baseline after removing the blocking loader.
- **CLS.** No pre-interaction shifts were recorded in those two samples. A separate 390 px fallback-font run recorded one shift of 0.0029. Unsized image art, font swaps and slider initialization remain candidates for investigation under throttling.
- **INP.** Several main-thread tasks exceeded 50 ms in local traces. They cannot be attributed to a specific handler from these samples. Check tap-to-paint, menu opening, reflow during expand/collapse, review autoplay and counter updates. No representative INP or field percentile was measured.
- **Fonts.** `Layout.astro:64–67` requests Poppins 300–800 in a blocking external stylesheet with preconnect and swap. The observed loaded weights were 400–800. Check the unused 300 request and About's 900 declaration. Compare a narrower request or local WOFF2 after licensing and visual checks.

## Accessibility, metadata and business verification

**A1.** axe-core 4.14.1 reported the same six rule categories at 390 and 1440 px using WCAG A/AA through 2.2 and best-practice tags. They cover contrast, heading order, visible label mismatch, a nested banner, duplicate banners and landmark uniqueness. Some are best-practice findings. This sample cannot certify [WCAG 2.2 conformance](https://www.w3.org/TR/WCAG22/).

- The page has one H1, a main landmark and section anchors. The Hero is a second banner inside main. Section titles are images without section headings, and cards jump to H3/H4. Wrap existing art in named headings and preserve the artwork. Provide a skip link. Review the mix of Indonesian and English with language overrides where appropriate.
- The “SURF NOW” name is overridden by “Start surfing adventure”. Active counter buttons expose only signs. About arrows are divs skipped in the 390 px Tab sequence. Gallery expansion lacks state and association. Stickers repeat “Decorative sticker”. Photo text such as “Fun” is generic. Ratings and repeated avatar images need meaningful or decorative treatment.
- Tabbing at 390 px showed `outline-style: none` on the hero CTA and booking links. See `global.css:143–160,1164–1178`. Provide visible, unclipped focus and ensure offscreen slides cannot silently capture focus.
- axe measured #999 review dates on white at 2.84:1 and an unavailable badge at 1.92:1. White text against the two primary gradient endpoint colors computes to about 2.24:1 and 2.75:1. Check the composed backgrounds, translucent H1 and image text manually. Use [WCAG contrast criteria](https://www.w3.org/TR/WCAG22/#contrast-minimum) when choosing accessible variations of brand colors.
- The reduced-motion media rule at 5438 shortens animations and disables CSS smooth scroll. Reviews still reported running autoplay at 390, 1024 and 1440 px under reduced motion. There is no pause control. Gallery explicitly requests smooth scroll on collapse. Review captions and desktop hover information need keyboard and touch equivalents.

**S1.** Owner verification is required before publishing factual changes.

| Evidence | Discrepancy and decision |
|---|---|
| `Contact.astro:71–89`, `Footer.astro:42–50`, title and geo tags | Basecamp is described as Pantai Wediombo, Jepitu, Girisubo, Gunung Kidul, DIY 55883. Hero H1, About copy, description, social metadata and JSON-LD use Jawa Tengah. Confirm the official postal address and separate it from Pacitan trip destinations. |
| `Layout.astro:37–40,81–98`, Contact iframe, Reviews and Footer [Maps link](https://maps.app.goo.gl/RposW3mdifXBTzjD8) | Metadata gives −8.153508, 110.706540. The resolved URL contains a near-identical map center and a place point of −8.1535134, 110.709115 matching the embed. The place identifier agrees. This may be center versus marker. Confirm the correct listing, entrance and meeting point with the owner. |
| `Layout.astro:97–126` | Parsed JSON-LD describes three offers at Rp 550,000, 750,000 and 250,000, matching the disabled prices. Its range excludes all four fixed-price bookable trips. Confirm entity, hours, payments and offer scope. Exclude unverified claims and never represent the negotiated trip as free. |

**S2.** `astro.config.mjs`, canonical, robots, sitemaps, OG, Twitter and schema use the apex domain. A live HEAD on [the apex site](https://srengengetrip.online/) returned 307 to [www](https://www.srengengetrip.online/), which returned 200. The live [robots file](https://www.srengengetrip.online/robots.txt), [index](https://www.srengengetrip.online/sitemap-index.xml) and [URL set](https://www.srengengetrip.online/sitemap-0.xml) returned 200 and pointed at the apex. Local XML parsed and listed the single root page. Align with the final host after confirming redirect policy. OG declares 1200 × 630 for the 1531 × 861 hero. The layout's description prop is unused. All tested nonempty local fragments resolved.

## Dependencies, maintainability and validation

**D1.** Node 24.22.1 and npm 11.19.1 meet Astro's locked requirements (Node ≥22.23.4, npm ≥9.6.5). `npm ls --depth=0` showed Astro 7.5.2, @astrojs/sitemap 3.7.8, Swiper 12.2.0 and AOS 2.3.4. `npm ls --all` exited 0. All 198 present lockfile package paths matched versions, with no missing required entries. No runtime or lockfile change is proposed.

`npm audit --json` exited **1** with four moderate package entries and zero low, high or critical. `npm ls css-what` traced Astro → SVGO 4.1.0 → css-what 7.0.0, also via css-select 6.0.0. The four affected package entries reflect three underlying notices covering [selector escaping](https://github.com/advisories/GHSA-4x64-245j-54h4), [parser depth](https://github.com/advisories/GHSA-2xp8-p559-r942) and [serializer depth](https://github.com/advisories/GHSA-9j36-46c5-8qff). No user-supplied SVG processing path was found in the static app. Keep build inputs trusted and review compatible upstream updates. The audit proposes Astro 5.15.9. No downgrade, forced fix or override was applied. The historic 21-entry count was supplied, not independently re-run.

**H1.** `legacy_backup/` has identical copies of all 34 PNGs and the worker, plus an earlier HTML site, scripts, CSS, report and Apache config. The archive is useful for comparison and adds no observed request cost. Do not ship its CSP or assume its headers are active. Its performance numbers are estimates. Public favicon files lack explicit page references, but browsers can request the ICO implicitly. Verify branding before pruning.

Examples of unnecessary complexity include the empty inline migration script at `Layout.astro:131–135`, a placeholder CSS comment at `Packages.astro:656`, the double type assertion at 808, repeated SVG badges, multiple “universal” footer fixes, stale 2025 copyright and static relative review dates. These patterns can be identified without inferring who or what authored them. Verify review dates instead of inventing timestamps. The README, package name `violet-visual` and Live Server port also merit housekeeping. Keep historical comparisons distinct from executable assets.

### Validation record

| Check | Phase 1 result |
|---|---|
| Build and dependencies | `npm run build` completed with one static page and sitemap. Installed tree checks succeeded. Audit exceptions are recorded above. |
| Static output | Parsed both sitemap files and JSON-LD, checked local fragment targets, compared public image references, and fetched all seven worker install paths locally. Four worker requests failed. |
| Browser | External Playwright harness against Chrome 158, all nine widths, focused keyboard, no-script, motion, navigation, package, gallery, coverage and axe checks. Defects recorded above are baseline findings. No packages added to the project. |
| Git | Clean initial branch. Review scope limited to these two documents. No application, history, dependency, deployment or production changes. |
| Unexecuted | No repository test, lint or type-check scripts exist. No clean install, independent Astro type check, real devices, Safari/Firefox, screen reader, live WhatsApp handoff, Google rich-result validation, production worker-state sampling, throttled Lighthouse or field Web Vitals. Maps iframe interaction was excluded. |

To reproduce, use an isolated copy of `d667737` with matching dependencies, run `npm run build` and serve only `dist/` on localhost without an HTML fallback for missing files. Use fresh browser contexts for worker tests. Follow the [regression checklist](IMPLEMENTATION_PLAN.md#regression-checklist) and compare the measured states above. The Phase 1 diagnostic harness was temporary. Phase 2 added repeatable browser checks under `tests/`.
