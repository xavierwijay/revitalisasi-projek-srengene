# Phase 7 · Mobile drawer and interface consistency

Local implementation complete on `refactor/technical-modernization`. Owner visual acceptance is pending. Baseline `868ef0a`, [plan](IMPLEMENTATION_PLAN.md#phase-7--mobile-drawer-and-site-wide-design-system) `54ceb96`, implementation and regression test `f3d56dc`. The checked-in plan previously ended at Phase 6. The existing native dialog and approved hamburger set the drawer constraints. No release, push, deployment or Phase 8 work.

## Visual review

Open the full-page captures at their original width to compare. The test server substitutes a blank document for external requests, including Google Maps. The frame is visible and the live map is absent in both sets. The two narrow baseline captures exclude offscreen About slides outside the viewport.

| Viewport | Before | After |
| --- | --- | --- |
| 390 × 844 | [Full page](phase-7/before390.webp) | [Full page](phase-7/after390.webp) |
| 768 × 1024 | [Full page](phase-7/before768.webp) | [Full page](phase-7/after768.webp) |
| 1440 × 900 | [Full page](phase-7/before1440.webp) | [Full page](phase-7/after1440.webp) |
| Tablet drawer | [Before](phase-7/before768-drawer.webp) | [After](phase-7/after768-drawer.webp) |

| Mobile drawer before | Mobile drawer after |
| --- | --- |
| ![Original drawer](phase-7/before390-drawer.webp) | ![Content-sized drawer](phase-7/after390-drawer.webp) |

## Measured layout

Local Astro production builds in headless Brave via Playwright, reduced motion, after Poppins and images decoded. Each cell gives **left offset / width** in rounded CSS pixels before → after. A single pair means unchanged. Measurements use the inner header and Hero groups, About and Reviews carousel wrappers, Gallery wrapper, trips grid, contact grid and main footer grid. The photography still fills the Hero.

| Region | 390 | 768 | 1024 | 1440 |
| --- | --- | --- | --- | --- |
| Header | 0 / 390 | 0 / 768 | 12 / 1000 | 220 / 1000 |
| Hero | 0 / 390 | 0 / 768 | 0 / 1024 | 388 / 664 |
| About | 20 / 350 → 16 / 358 | 20 / 728 | 24 / 976 | 144 / 1152 |
| Gallery | 20 / 350 → 16 / 358 | 20 / 728 | 24 / 976 | 190 / 1060 → 144 / 1152 |
| Packages | 16 / 358 | 20 / 728 | 24 / 976 | 144 / 1152 |
| Reviews | 20 / 350 → 16 / 358 | 20 / 728 | 24 / 976 | 144 / 1152 |
| Contact | 12 / 366 → 16 / 358 | 12 / 744 → 20 / 728 | 12 / 1000 → 24 / 976 | 132 / 1176 → 144 / 1152 |
| Footer | 20 / 350 → 16 / 358 | 30 / 708 → 20 / 728 | 40 / 944 → 24 / 976 | 40 / 1360 → 144 / 1152 |

All five available cards retained equal dimensions in each run. The first pass added 2px in height through inherited button leading. Restoring the package line height resolved it.

| Viewport width | Shared left / width after | Card width × height before and after |
| ---: | ---: | ---: |
| 320 | 16 / 288 | 288 × 595 |
| 390 | 16 / 358 | 358 × 502 |
| 768 | 20 / 728 | 354 × 490 |
| 1024 | 24 / 976 | 478 × 469 |
| 1120 | 24 / 1072 | 341 × 510 |
| 1440 | 144 / 1152 | 368 × 490 |
| 1920 | 384 / 1152 | 368 × 490 |

## Design decisions and exceptions

- **Grid.** Keep `--page-width` at 1200px including padding, yielding 1152px usable. A 32px desktop inset would remove 16px from the approved three-card row. The shared `.container` uses `--page-gutter` of 16px below 768, 20px at the 768 crossover and 24px above it. This preserves the first two-card layout and all slide gaps. Removed Gallery’s 1060px cap, Contact’s 12px inset and the uncapped Footer with 20–40px padding. Offset Gallery’s outer tile margins while retaining 10/16px internal gaps and updated image size hints. The first photo now starts at 16, 20, 24 and 144px in the four table columns, previously 25, 28, 32 and 198px.
- **Composition.** The navbar retains its 1000px cap, 20/24px padding and floating insets. Hero keeps its 900px group cap, 24px phone and 32px desktop padding with existing tablet overrides. Keep the 600px prose cap for the short About introduction, roughly the candidate reading measure depending on glyphs. Avoid imposing a 65–75 character line on testimonials or cards. Preserve overhanging stickers and clip offscreen About slides horizontally at the section edge. Reviews reserves 50px per side for desktop controls and 20px inside the mobile slider.
- **Rhythm.** Header and Hero retain their vertical spacing. About had two extra 20px layers before its cards, Reviews combined 80px section padding with a 40px wrapper margin and additional link spacing, and Contact had a separate 32px wrapper margin. Removed the duplicate space. Standard `--section-space` is 40px through 768 and 60px above, also used above Footer. Footer bottom padding is 20px through 1080 and 24px above. Heading art to subtitle is generally 8px and `--heading-gap` is 20/24px. Gallery keeps a 20px mobile bottom gap. Packages retains its own header grid and 20/32/16px top padding at mobile, intermediate and wide sizes with 40px below.
- **Drawer.** Fit the panel to its five handwritten links to remove the empty lower area on tall phones. Keep the right edge, safe areas, 280/320px caps, native modal, fallback and reduced-motion handling. One scroll area keeps all links reachable on short screens. Warm translucent gradient, white rim, muted blue backdrop, circular close control and small directional cues replace moving padding and rotating close glyphs.
- **Actions.** Shared `.btn-primary` uses Poppins 600 at 1rem/1.45, 12px radius and padding, no border, #281b10 ink and `--gradient-brand` at 175° from #ffbf7e through #ef9e50 at 55% to #e99142. Retain the two inset highlights and 0 4px 9px −3px tinted shadow, `--coastal-tint` 233 154 77 at 52%. Hover underlines, press uses 93% brightness with a 150ms filter transition and keyboard focus retains the white inner and navy outer rings. Hero keeps 180 × 52, 214 × 60 or 224 × 60px. Gallery grows from 203 to 221px wide for the larger label and keeps 50px height, chevron and expanded state. Teal inquiry keeps its own gradient. All component scripts are unchanged.
- **Icons.** `.line-icon` follows the package 24-unit viewBox, current color, 1.75 stroke and rounded caps and joins. Reuse the package compass definition for directions. `ContactIcon.astro` shares the existing envelope, location pin and filled social marks between Contact and Footer. This replaces the emoji pin and bright, low-contrast icon backgrounds. Use 24px Contact marks, 20px Footer marks and 18px inline directions with an 8px gap. All three carousels use the package arrows and `.round-control` at 44px with 22px icons and 2-unit strokes. The close control shares that sizing. Gallery keeps its own viewer controls.
- **Supporting surfaces.** Self-hosted Poppins remains unchanged. Use 16px upright review text for readability, 14px supporting labels, 600/700 emphasis and 16/17.6px subtitles. Keep metadata smaller and retain the gallery photo viewer’s dark surround. Reviews and contact actions use `--surface-coastal` (145°, white to #fff8ee), white rims and `--shadow-coastal` (white inset, two soft warm shadows). Reviews and map use 24px radii, contact actions 20px, icon tiles 12px. Remove review hover lift because only the disclosure is interactive. Align the two contact group titles, actions and address, retain the map’s white 4px frame and focus cue, and leave the footer dark. No new blur layers across the page.

## Validation

- Node 24.22.1, production build and both npm tree checks passed. All eight existing browser suites passed, plus [design-system.cjs](../tests/design-system.cjs). Run with the same external Playwright, Sharp and browser setup as Gallery after `npm run build`. Exact height checks use the local Chromium font metrics. No console or page errors or missing local assets. No new dependency, runtime JavaScript, configuration or business data changes.
- The width suite covered 16 viewports from 320 through 1920, including 767/768/769 and 1119/1120. No horizontal scrolling, card clipping or slide sizing mismatches. Short initial layout-shift sums excluding recent input peaked at 0.0182 before and 0.0042 or less after across the seven measurements. These are local samples with eager image decoding, not field performance data.
- Checked Surf Now and anchor clearance, keyboard traversal including reverse Tab, Escape, backdrop, focus return, scroll lock, resize, unavailable modules, disabled scripts, carousel swipe and pause, disclosure focus, booking drafts and totals, gallery 6 → 15 → 6, viewer, map focus, metadata and worker migration. No messages sent. Normal-motion frame samples at 667 × 320, 390 × 844 and 1440 × 900 showed monotonic opening and closing of both native disclosures. Gallery returned to 0px and unavailable packages to 55px. All five drawer links were keyboard reachable in short landscape.
- At 390 and 1440, the new test compares rendered glyphs with transparent ink over the same background, using black and white masks to isolate near-solid pixels at 2× density. Minimum ratios across runs were 7.57 for Surf Now and Book Now, 7.49 for View All, 7.44 for Show Less, 6.51 for tested pressed primaries, 5.71 for teal inquiry and 5.91 for sampled functional icons. Axe 4.14.1 reported zero violations at 1280 and 390 including mobile drawer open. Contrast and label/name checks still need manual review. The prior contrast limitations of handwritten art and small Hero copy on photography remain. No full accessibility conformance claim.
- All 24 public PNGs including the 17 protected works matched Git baseline and built copies byte for byte. SHA-256 matched all 68 generated WebPs. Verified 18 visible artwork instances including both logos at 320, 390, 769 and 1280. Source art, fonts, Maps URL and external destinations are unchanged.
- **Open findings.** The live npm audit reported two high entries (css-select and domutils) and three moderate (Astro, css-what and SVGO), compared with four moderate in the earlier technical audit. Manifest and lockfile are unchanged. No forced fix or downgrade applied. Review compatible fixes separately. No fresh install, separate Astro/TypeScript diagnostics, full performance rerun, live third-party frame, physical device, native Safari or assistive technology verification in this pass. Final visual sign-off remains with the owner.
