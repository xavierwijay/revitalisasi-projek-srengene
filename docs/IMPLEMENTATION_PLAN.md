# Srengenge Surf Trip implementation plan

**Phase 8.1 · 23 December 2026 · production live following owner migration**

The [homepage header fix](PHASE_8_PROGRESS.md#deployment-evidence) awaits publication approval and live verification. Earlier migration instructions are historical.

Phases 1–7 and subsequent visual refinements are owner-approved. Design is frozen. [Phase 8 evidence](PHASE_8_PROGRESS.md) records the actual baseline and local checks.

## Decisions and boundaries

Keep a one-page static Astro 7.5.2 site, existing section order, orange and sand palette, Poppins, illustrated navigation, sticker artwork, gallery compositions, package roster and WhatsApp flow. Preserve the current English and Indonesian content unless an accessibility or factual correction is approved. No framework, CMS, client router, generalized state store or new runtime dependency is needed.

| Topic | Decision or recommendation | Status |
|---|---|---|
| Approval to implement | Phase 8 local preparation only. | No authorization to publish or change hosting. |
| Offline use | Retire the worker safely. The current inquiry flow requires connectivity. | Approved and implemented locally. |
| Calculated totals | Use exact Indonesian rupiah amounts in cards and drafts. ID 5 × 3 is Rp 2.850.000. | Approved and tested. Unit prices unchanged. |
| Business facts | Owner to confirm basecamp postal region, Maps listing and pin, pickup location versus destination, public name, hours, payments and availability. | Keep discrepancies documented. Do not publish guessed facts, invented review dates or new map coordinates. |
| Canonical origin | Prefer the currently observed final host, `https://www.srengengetrip.online/`, once the redirect policy is confirmed. | No DNS, redirect, hosting or production changes. |

Work only in the modernization checkout on `refactor/technical-modernization`. Leave the original repository, `main` and the stable tag untouched. Recheck HEAD and the user's changes before each phase. Use small local commits after approval, with one concern per commit. Record their actual hashes in the phase report. Never push, merge or deploy as part of this plan.

## Current architecture

| Owner | Responsibility |
|---|---|
| `src/pages/index.astro` | Compose the eight existing sections in order. Keep only truly page-wide setup here. |
| `src/layouts/Layout.astro` and `astro.config.mjs` | Shared imports, language, canonical URL and document head. Preserve the existing apex host until confirmed. |
| `src/data/packages.ts` | Ordered typed records with stable IDs, names, durations, features, status and integer IDR prices. Represent custom inquiries separately from fixed-price and unavailable offers. |
| `src/data/business.ts` | Shared contact channels and existing Maps link. Unconfirmed location copy stays in its current context. |
| `src/lib/booking.ts` | Shared currency, compact unit label and WhatsApp URL functions. Each card owns its passenger count. |
| `Packages.astro` and `PackageCard.astro` | Section owns the carousel. Card renders one record, valid initial links and the correct controls for its state. Enhance only bookable cards. |
| `Header`, `Gallery`, `About`, `Reviews`, `Contact`, `Footer`, `Hero` | Own local markup, styles and controls. Share repeated navigation or review data when it removes duplication. Keep gallery art direction intact. |
| `src/styles/` | A small global reset, tokens, base typography, focus, layout primitives and required vendor CSS. Keep section-specific rules with their components. |
| `src/data/navigation.ts`, `reviews.ts` and `metadata.ts` | Shared navigation, review quotations and the published search claims. Keep unresolved schema offers separate from booking prices. |
| `public/` | Stable public URLs for existing images, crawlers, favicons and the transitional worker. |

Use the [component ownership rules](ARCHITECTURE.md#component-boundaries) and [CSS conventions](ARCHITECTURE.md#css-conventions) for future changes. Keep the existing breakpoint behavior until the responsive review.

## Phase 2 — Technical cleanup

**Implemented and approved at `684a62b`.** The approved change to exact totals replaces the earlier proposal to keep compact totals. The [audit results](TECHNICAL_AUDIT.md#phase-2-results) include actual checks, limitations and before/after measurements.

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

### Phase 2 handoff

Phase 2 addressed W1, L1, N1, R1, J1 and the B1 calculation issue. Preserve the exact totals, fallbacks, worker retirement and independent controls through later phases.

## Phase 3 — Consolidate data and component ownership

**Approved at `b566fc5` · B1, C1, H1, S1**

| Checkpoint | Implementation | Verification |
|---|---|---|
| `3d98fc0` | Introduced a typed eight-record catalog and one reusable card. Kept booking helpers, distinct availability states and static initial links. | Compared titles, durations, unit prices, 45 inclusions, exact drafts and disabled states. |
| `d8e31da` | Shared contact destinations, navigation, testimonials and metadata. Consolidated repeated templates, moved AOS initialization to Hero and resolved active diagnostics. | Preserved generated copy, addresses, links and parsed schema. Checked navigation, interactions and types. |
| `abe2483` | Scoped component styles, introduced shared tokens and separated carousel fallback and vendor rules. | Rebuilt against Phase 2, reran all five browser suites and compared 12 screenshot pairs. |

The recovered checkout already had the first two commits. The resumed session finished the CSS and documentation checkpoints. See [measurements, test coverage and limitations](TECHNICAL_AUDIT.md#phase-3-results). No business claims were reconciled without approval.

**Rollback** — Revert the CSS checkpoint independently if necessary. For a full rollback, revert application checkpoints in reverse order so shared imports remain valid. Preserve the Phase 2 fixes and retirement endpoint. Rebuild and run the same regression suites after each rollback.

## Phase 4 — Reduce delivery and rendering costs

**Implemented locally · P1, C1, J1 · awaiting review**

| Checkpoint | Scope | Evidence |
|---|---|---|
| `2c6394b` | Measured the approved Phase 3 build before application edits. | [Reproduction](performance/README.md), [baseline](performance/baseline.json) and [network traces](performance/WATERFALLS.md) |
| `b189607` | Generated WebP candidates with Astro, reserved dimensions and deferred offscreen content. Kept historical source URLs. | [Inventory](performance/IMAGES.md) and [image comparison](performance/images-visual.json) |
| `6f8bf06` | Served the same five Latin Poppins weights locally. | [Sources and license](performance/FONTS.md) and [font sample](performance/fonts-browser.json) |
| `ff59dca` | Retired AOS after validating existing CSS effects and reduced motion. Retained Swiper. | [Script checkpoint](performance/scripts.json) and [visual comparison](performance/scripts-visual.json) |
| `41264b8` | Reduced the favicon request, reviewed Maps loading and preserved the worker. | [Final lab measurements](performance/final.json), [interaction sample](performance/final-browser.json) and [captures summary](performance/final-visual.json) |

**Performance review** — Compare the [combined measurements](performance/README.md#repeated-cache-measurements) and [technical audit](TECHNICAL_AUDIT.md#phase-4-results) with the original 30% mobile image reduction target. Check layout stability, a single background fetch and the exact booking flow. Treat LCP ≤2.5 s, CLS ≤0.1 and INP ≤200 ms as field objectives pending real-user data.

**Rollback** — Revert individual checkpoints in reverse order as needed. Keep package.json and the lockfile together. Restore the prior font stylesheet with the corresponding assets. Do not remove historic PNGs or the worker endpoint. Rebuild and run the same lab profiles and suites.

**Review gate** — No Phase 5 work has started. Review visual quality, network savings, main-thread variability and warm behavior before approving the responsive phase.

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

## Phase 7 — Mobile drawer and site-wide design system

Use the approved Coastal Liquid Glass package cards as the interface reference. Preserve the 17 artworks, established compositions, compact navbar, navigation structure, package geometry, business content, destinations and prior technical work.

1. Measure Header, Hero, About, Gallery, Packages, Reviews, Contact and Footer before editing. Compare rendered edges and spacing with the Packages rail, considering 1200px, 32/24/16px gutters and 65–75 character prose. Preserve full-bleed photography, narrow copy and intentional artwork overhangs.
2. Refine the native mobile drawer with the package material, keeping keyboard, backdrop, anchor, fallback, reduced motion, short-screen and safe-area behavior. Share Book Now styling with Surf Now and both gallery states. Retain teal inquiry, chevron, focus and independent handlers.
3. Align outer containers and heading rhythm. Review self-hosted Poppins roles and supporting surfaces. Reuse package SVG conventions for functional controls, retain brand marks, refine review cards, carousel controls, contact actions, address, map frame and footer. Limit discretionary changes to documented consistency fixes.
4. Run the regression checklist against the current catalog and six-photo gallery preview. Compare before/after mobile, tablet and desktop screenshots and bounds. Check equal-height cards, gutters, rendered contrast, disclosure motion, layout shifts, overflow, booking, navigation, gallery and artwork integrity. Record values, exceptions, rationale, checkpoints and gaps in [Phase 7 progress](PHASE_7_PROGRESS.md).

Phase 7 and subsequent refinements accepted. Preserve the navbar, backgrounds, typography, spacing, shadows, controls, motion and all original artwork.

## Phase 8 — Production readiness

1. Validate clean installation, build, audits, deployment configuration, hostname-specific indexing, regression tests and lab performance. Local results are in [Phase 8 progress](PHASE_8_PROGRESS.md).
2. Resolve [release gates and manual checks](PRODUCTION_READINESS.md), especially commercial hosting eligibility. Require owner authorization before publication.
3. Follow the [migration runbook](DEPLOYMENT_RUNBOOK.md) with the [rollback plan](ROLLBACK_PLAN.md) ready. Keep existing production resources. Search submission requires separate approval.

## Regression checklist

Repeat these checks at each phase boundary. Run the focused subset during each checkpoint. A build alone does not validate customer journeys.

| Area | Procedure and expected result |
|---|---|
| Build and dependencies | Check Node/npm against the lockfile, run `npm ls --depth=0`, `npm ls --all`, `npm run build` and `npm audit --json`. Use `npm ci` in a disposable directory for clean-install verification when available. Run any existing automated tests. Compare errors, package paths and audit entries to Phase 1. No forced fix, Astro downgrade or unexplained new findings. |
| Static output | Serve only `dist/` over localhost. Inspect the page, chunks, references, console and failed requests. Confirm no legacy backup enters the build. Distinguish deliberately blocked third-party requests from application errors. |
| Navigation | Test logo, menu open/close, overlay, Escape, Tab and Shift+Tab, scroll direction, resize and every header, mobile and footer fragment. The five destinations remain About, Gallery, Packages, Reviews and Contact. SURF NOW reaches Packages. |
| Packages | Compare order 5, 8, 9, 10, 4, 2, 7, 3, 6, 1 and feature copy against [booking fixtures](../tests/booking.cjs). Test the totals, lower bound and isolation. Parse outgoing URLs locally. Verify recipient, decoded package name, count, punctuation, total and encoding. Custom opens its separate inquiry. Disabled trips cannot book. Never send messages during validation. |
| Gallery and carousels | Verify six preview photos, expansion to fifteen, collapse, lightbox and focus return at mobile and desktop widths. Check loaded image dimensions. About, Packages and Reviews navigate independently. Check initial, intermediate and final bounds at each width. |
| Access and resilience | Run automated scans, keyboard and focus checks, no-JS, reduced motion, font failure, zoom and touch tests. Verify worker migration with returning and clean profiles. Record unavailable devices and assistive technology. |
| Rendering and SEO | Inspect all nine widths, screenshots, overflow, performance traces, titles, descriptions, social image URLs, canonical, sitemap, robots and parsed structured data. Distinguish observed lab behavior from production measurements. |
| Git review | Check `git status --short --branch`, `git diff --stat`, `git diff --check`, staged changes and the diff from the preceding checkpoint. Review untracked files explicitly. Commit only the intended changes, then record the hash. |

For each phase report the checkpoint, scope, actual command outcomes, reproduced or resolved defects, new errors, unexecuted tests and remaining owner decisions. Resolve introduced regressions or revert the offending local checkpoint before advancing. A missing external check remains open even when the local build succeeds.
