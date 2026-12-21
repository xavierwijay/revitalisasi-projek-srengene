# Srengenge Surf Trip implementation plan

**Phase 2 review · 22 December 2026 · baseline `d667737`**

The approved technical cleanup is complete on the local branch. See the [technical audit](TECHNICAL_AUDIT.md) for results. Phases 3–6 remain proposals. Phase 3 requires separate approval.

## Decisions and boundaries

Keep a one-page static Astro 7.5.2 site, existing section order, orange and sand palette, Poppins, illustrated navigation, sticker artwork, gallery compositions, package roster and WhatsApp flow. Preserve the current English and Indonesian content unless an accessibility or factual correction is approved. No framework, CMS, client router, generalized state store or new runtime dependency is needed.

| Topic | Decision or recommendation | Status |
|---|---|---|
| Approval to implement | Phase 2 only. | Local work complete. Stop for review. |
| Offline use | Retire the worker safely. The current inquiry flow requires connectivity. | Approved and implemented locally. |
| Calculated totals | Use exact Indonesian rupiah amounts in cards and drafts. ID 5 × 3 is Rp 2.850.000. | Approved and tested. Unit prices unchanged. |
| Business facts | Owner to confirm basecamp postal region, Maps listing and pin, pickup location versus destination, public name, hours, payments and availability. | Keep discrepancies documented. Do not publish guessed facts, invented review dates or new map coordinates. |
| Canonical origin | Prefer the currently observed final host, `https://www.srengengetrip.online/`, once the redirect policy is confirmed. | No DNS, redirect, hosting or production changes. |

Work only in the modernization checkout on `refactor/technical-modernization`. Leave the original repository, `main` and the stable tag untouched. Recheck HEAD and the user's changes before each phase. Use small local commits after approval, with one concern per commit. Record their actual hashes in the phase report. Never push, merge or deploy as part of this plan.

## Proposed architecture

| Owner | Responsibility |
|---|---|
| `src/pages/index.astro` | Compose the eight existing sections in order. Keep only truly page-wide setup here. |
| `src/layouts/Layout.astro` and `astro.config.mjs` | One site origin, shared imports, language, head and derived metadata. Render structured data from trusted build-time data. |
| `src/data/packages.ts` | Ordered typed records with stable IDs, names, durations, features, status and integer IDR prices. Represent custom inquiries separately from fixed-price and unavailable offers. |
| `src/data/business.ts` | Shared, verified contact channels and owner-approved address and Maps fields. Distinguish basecamp from trip destinations. |
| `src/lib/booking.ts` | Pure quantity, total, compact-format and URL functions shared by Astro and the browser. Inputs come from the same records. Avoid sending feature lists or a second price table to the browser. |
| `Packages.astro` and `PackageCard.astro` | Section owns the carousel. Card renders one record, valid initial links and the correct controls for its state. Enhance only bookable cards. |
| `Header`, `Gallery`, `About`, `Reviews`, `Contact`, `Footer`, `Hero` | Own local markup, styles and controls. Share repeated navigation or review data when it removes duplication. Keep gallery art direction intact. |
| `src/styles/` | A small global reset, tokens, base typography, focus, layout primitives and required vendor CSS. Keep section-specific rules with their components. |
| `src/assets/` and `public/` | Process responsive photos and artwork through Astro where useful. Keep stable public URLs for crawlers, social cards, favicons and the transitional worker. |

Use native elements and Astro-processed scripts. Initialize once against each section's root and pass Swiper explicit local controls. Two or three configurations can remain local. Extract a small shared initializer only for repeated behavior. Avoid lifecycle listeners for a router the app does not use. If an instance is recreated at a breakpoint, destroy it and release its listeners first.

Use lowercase, hyphenated component classes, `data-*` for script hooks and native attributes for state. Retain existing fragment IDs. Build on the existing color variables with semantic text, action, surface, spacing, font size, line height, radius, gutter and maximum-width tokens. Use bounded fluid sizing for headings and spacing. Define named breakpoint values for Swiper and document matching literal CSS queries alongside them. CSS custom properties cannot be substituted directly into ordinary media query conditions. Start from existing content thresholds, including 640, 768, 1024 and 1280 px, and keep Contact's 900 px switch if measurements support it.

## Phase 2 — Technical cleanup

**Implemented locally. Awaiting review before Phase 3.** The approved change to exact totals replaces the earlier proposal to keep compact totals. The [audit results](TECHNICAL_AUDIT.md#phase-2-results) include actual checks, limitations and before/after measurements.

| Commit | Outcome | Local verification |
|---|---|---|
| `f794ff2` | Preserved the approved audit and implementation plan. | Production build and initial dependency inventory. |
| `b5f5bf1` | Removed permanent registration. Retained a same-path retirement worker and added page-side orphan cleanup. | Fresh, orphan, two-tab return, independent worker update and unrelated root. |
| `ca32509` | Removed the loading gate. Restored fixed navigation, added a native dialog and a fallback link to footer navigation. | Keyboard, backdrop, scroll restoration, anchor navigation, resize and module failure. |
| `a76fc46` | Formatted exact IDR totals and initial and updated WhatsApp URLs. Preserved compact advertised unit labels and all prices. | Four packages, five passenger quantities, decrement floor, independent counts, disabled and custom paths, no-script drafts. |
| `a25df32` | Isolated each Swiper, corrected width conflicts, added progressive gallery and slider fallbacks, keyboard controls and review motion settings. | Nine widths, swipes, button input, Tab order, gallery and motion checks. |
| `60026c1` | Removed obsolete gallery selectors and let Swiper position the package arrows. | Rebuilt, compared output, reran width and interaction checks. |

### Worker migration and rollback

- The legacy URL must continue to serve the retiring worker as JavaScript at `/sw.js` with revalidation possible. It activates without waiting for old tabs to close, performs no fetch interception and unregisters itself. Page code checks the root scope and exact script URL of every present worker before unregistering a legacy registration. It also removes orphan caches after a failed installation. Both paths limit deletion to `srengenge-v1.1.0`, `srengenge-static-v1.1.0` and `srengenge-dynamic-v1.1.0`.
- A future release owner should verify headers, worker scope and returning profiles separately on each previously used origin. No forced reload is issued. Existing open pages can retain an old controller until navigation. Keep the cleanup endpoint available for infrequent visitors. Reassess page cleanup only when there is evidence that older registrations have expired.
- Revert individual local checkpoints in reverse dependency order if needed. Keep worker retirement separate from unrelated rollbacks. Git cannot restore deleted cache contents. Never reintroduce the original origin-wide deletion logic.
- No unused public PNGs were removed. Three files lack local references, but historical external links could not be ruled out. No archive deletion is proposed.

### Review gate

Phase 2 addresses W1, L1, N1, R1, J1 and the B1 calculation issue. It reduces C1, A1 and H1. Remaining duplication in card markup, long-term design tokens, performance work, broader accessibility checks and search metadata stay in later phases. Preserve the exact total behavior and reuse the committed checks. A full package catalog and a shared card component have not been introduced.

## Phase 3 — Consolidate data and component ownership

**Priority 2 · B1, C1, H1, S1**

1. **`refactor: render packages and booking links from one catalog`** — Transcribe all eight records unchanged. Keep features, casing, labels, durations and display order. Derive initial totals, data attributes and a one-person WhatsApp URL at build time. Use a pure integer total and separate formatter. Reuse Phase 2's `formatIDR` and `bookingURL` helpers to preserve exact quotes. Disable or hide enhanced controls until usable. Avoid any link on unavailable cards.
2. **`refactor: share verified business and repeated section data`** — Consolidate contact destinations while retaining per-entry messages. Render duplicate nav links from a common list. Extract repeated review markup and icons where beneficial. Keep owner-dependent fields pending and metadata corrections in Phase 6.
3. **`refactor: scope section styles and introduce layout tokens`** — Move one section at a time, comparing computed styles and screenshots at each step. Remove one obsolete rule family only after checking markup, dynamic classes, hover, focus, autoplay and breakpoints. Separate vendor overrides from base styles. Preserve public class hooks where needed.

**Exit criteria** — One price source drives each card, initial URL, client calculation and subsequent eligible offer generation. Tests cover all eight states, minimum one, 1/2/3/5/10 passengers, repeated increments, independent counters and decoded URLs. In particular, ID 5 × 3 remains explicitly covered. Retain the custom inquiry without creating a zero-price offer. With scripts disabled the initial inquiry links work. Global rule and `!important` counts fall from the baseline without replacing them with equivalent local overrides. No unapproved visual change.

**Rollback** — Revert data rendering and CSS moves separately. Keep initial-link logic together with the catalog version that created it.

## Phase 4 — Reduce delivery and rendering costs

**Priority 3 · P1, C1, J1**

1. **`perf: size responsive artwork and reserve image space`** — Start with the hero, sticker and five section titles. Use Astro image processing, explicit dimensions, sizes matching measured slots and appropriate WebP/AVIF or PNG fallbacks. Compare transparent edges, aspect ratio, object position and small lettering at normal and high pixel densities. Preserve gallery photos, hero gradient and the static social image path. Lazy-load offscreen content only. Confirm the LCP candidate before changing fetch priority.
2. **`perf: simplify hero animation and font loading`** — Check actual weight usage and fallback metrics. Test fewer Poppins weights before considering self-hosting. Compare CSS-only hero motion against the current three AOS elements. Remove AOS and its imports only with visual and reduced-motion parity. Check the resulting lockfile separately. Keep Swiper if it continues to serve the three carousels.
3. **`perf: reduce redundant style and script work`** — Measure long tasks, layout shifts and event timing while interacting. Remove unnecessary observers and repeat writes where traces justify it. Keep the Maps frame lazy and sized. Verify images expected at each width load when scrolled into view.

**Exit criteria** — Capture at least three comparable cold runs per representative mobile and desktop profile before and after. Record median LCP, CLS, request bytes by type, candidate identity, fonts and interaction traces. Target at least 30% fewer initial image bytes at 390 px against a matched pre-change run. Require no avoidable image shifts, duplicate hero fetch or unexplained CSS/JS growth. Use the [Core Web Vitals targets](https://web.dev/articles/vitals) of LCP ≤2.5 s, CLS ≤0.1 and INP ≤200 ms at the field 75th percentile as longer-term objectives. Lab interaction measurements cannot certify field INP. Record missing field data explicitly.

**Rollback** — Revert one image group, font change or script removal at a time. Retain originals until quality and external URLs are verified.

## Phase 5 — Validate responsive behavior

**Priority 4 · R1, N1, C1, A1**

1. **`fix: align slider geometry and card content across widths`** — Give Swiper sole control of numeric slide widths. Use CSS for auto-width slides, consistent internal spacing, flexible title/price rows and wrapping review footers. Test first and last slides, independent movement, drag, tap, keyboard and resize.
2. **`fix: align navigation and section spacing across viewports`** — Review header, mobile panel, hero lettering and CTA, stickers, gallery, contact link wrapping, map, footer and anchor offsets. Account for short landscape heights and safe areas. Remove blanket clipping after correcting overflow sources. Preserve intentional peeks and artwork.

**Exit criteria** — At 320, 375, 390, 414, 768, 1024, 1280, 1440 and 1920 px, no unintended horizontal scrolling, cut-off text, swallowed controls, hidden active focus or unreachable slides. Price and review rows fit their cards. Check 639/640, 767/768/769, 900/901, 1023/1024 and 1279/1280 px boundaries and resize with the menu open. Aim for 44 × 44 px primary controls, evaluate smaller targets against [WCAG 2.2 target sizing](https://www.w3.org/TR/WCAG22/#target-size-minimum) and verify zoom and reflow. Compare screenshots after fonts and lazy assets settle. A redesign requires separate approval.

**Rollback** — Revert by section. Preserve Phase 2's access fixes and isolate any remaining width-specific defects.

## Phase 6 — Finish accessibility and align search information

**Priority 5 · A1, S1, S2, N1**

1. **`fix: improve semantics focus and motion controls`** — Keep one banner and H1, provide named H2 sections using existing art, sensible heading levels, a skip link and a clear focus style. Give passenger controls contextual names and announce meaningful total changes. Use named carousel buttons, keyboard access, a review pause control and appropriate focus handling for inactive slides. Make gallery expanded state and captions accessible. Use empty alt for decoration and specific text for informative photos. Check mixed languages and remove overrides that mask visible labels.
2. **`fix: respect motion and contrast preferences`** — Honor reduced motion on load and changes, including autoplay, scripted scrolling and decorative effects. Retain the visual identity while ensuring at least 4.5:1 for normal text and 3:1 for large text and required non-text contrast. Test composited imagery and focus states manually.
3. **`fix: align canonical metadata and verified trip offers`** — Use one verified origin for canonical, robots, sitemap, social cards and structured URLs. Use the layout's description value. Check real social dimensions. Derive only eligible fixed-price offers from the catalog, use valid schema relationships and verify IDR currency. Confirm address and Maps points with the owner before reconciling visible copy, geo tags, JSON-LD and contact links. Do not guess unconfirmed facts.

**Exit criteria** — Keyboard-only completion from entry to booking draft, logical focus and Escape return, usable controls with no autoplay under reduced motion, no unresolved serious or critical automated accessibility findings, and documented manual contrast, reflow and screen-reader checks. One canonical points to the confirmed final HTTPS host. Robots links to a valid sitemap index and URL set. JSON-LD parses, passes schema review and agrees with the visible verified details. Log any outstanding external validator or owner dependency as unresolved.

**Rollback** — Keep metadata, identity and accessibility changes separate. Revert only the affected change and retain the last verified business data.

## Regression checklist

Repeat these checks at each phase boundary. Run the focused subset during each checkpoint. A build alone does not validate customer journeys.

| Area | Procedure and expected result |
|---|---|
| Build and dependencies | Check Node/npm against the lockfile, run `npm ls --depth=0`, `npm ls --all`, `npm run build` and `npm audit --json`. Use `npm ci` in a disposable directory for clean-install verification when available. Run any existing automated tests. Compare errors, package paths and audit entries to Phase 1. No forced fix, Astro downgrade or unexplained new findings. |
| Static output | Serve only `dist/` over localhost. Inspect the page, chunks, references, console and failed requests. Confirm no legacy backup enters the build. Distinguish deliberately blocked third-party requests from application errors. |
| Navigation | Test logo, menu open/close, overlay, Escape, Tab and Shift+Tab, scroll direction, resize and every header, mobile and footer fragment. The five destinations remain About, Gallery, Packages, Reviews and Contact. SURF NOW reaches Packages. |
| Packages | Compare order 2, 5, 7, 8, 4, 3, 6, 1 and feature copy against the [audit table](TECHNICAL_AUDIT.md#business-behavior-to-preserve). Test the totals, lower bound and isolation. Parse outgoing URLs locally. Verify recipient, decoded package name, count, punctuation, total and encoding. Custom opens its separate inquiry. Disabled trips cannot book. Never send messages during validation. |
| Gallery and carousels | Mobile starts with four visible photos, expands to six and returns to four with scroll-back. Desktop displays four intended photos and captions. Check loaded image dimensions. About, Packages and Reviews navigate independently. Check initial, intermediate and final bounds at each width. |
| Access and resilience | Run automated scans, keyboard and focus checks, no-JS, reduced motion, font failure, zoom and touch tests. Verify worker migration with returning and clean profiles. Record unavailable devices and assistive technology. |
| Rendering and SEO | Inspect all nine widths, screenshots, overflow, performance traces, titles, descriptions, social image URLs, canonical, sitemap, robots and parsed structured data. Distinguish observed lab behavior from production measurements. |
| Git review | Check `git status --short --branch`, `git diff --stat`, `git diff --check`, staged changes and the diff from the preceding checkpoint. Review untracked files explicitly. Commit only the intended changes, then record the hash. |

For each phase report the checkpoint, scope, actual command outcomes, reproduced or resolved defects, new errors, unexecuted tests and remaining owner decisions. Resolve introduced regressions or revert the offending local checkpoint before advancing. A missing external check remains open even when the local build succeeds.
