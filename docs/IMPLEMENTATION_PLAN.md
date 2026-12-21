# Srengenge Surf Trip implementation plan

**Proposed for approval · 22 December 2026 · baseline `d667737`**

Phase 1 ends with this plan and the [technical audit](TECHNICAL_AUDIT.md). No application changes are authorized yet. All checkpoints below are proposals.

## Decisions and boundaries

Keep a one-page static Astro 7.5.2 site, existing section order, orange and sand palette, Poppins, illustrated navigation, sticker artwork, gallery compositions, package roster and WhatsApp flow. Preserve the current English and Indonesian content unless an accessibility or factual correction is approved. No framework, CMS, client router, generalized state store or new runtime dependency is needed.

| Decision | Recommendation | Until confirmed |
|---|---|---|
| Approval to implement | Start with Phase 2, including narrow fixes for blocked navigation and unreachable offers. | Stop after the two Phase 1 documents. |
| Offline use | Retire the worker safely. The current inquiry flow requires connectivity. | Treat retirement as a specific part of Phase 2 approval. If offline use is required, define content, freshness, expiry and offline expectations before designing a replacement. |
| ID 5 rounding | Use exact rupiah in booking drafts and unambiguous totals when compact formatting loses value. Three passengers would be Rp 2,850,000. | Preserve the current `Rp 2.9jt` output in regression fixtures. Keep integer multiplication and current prices unchanged. |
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

## Phase 2 — Restore core behavior and remove verified remnants

**Priority 1 · W1, L1, J1, N1, R1, H1**

1. **`test: capture package and navigation baselines`** — Record the audited card order, counts, expected messages, section anchors, menu states and gallery behavior. Use the available external browser runner and built-in assertions. Label known failures as reproductions, keeping them visible until fixed.
2. **`fix: retire legacy worker and clear owned caches`** — Remove permanent registration. Serve a small self-retiring script at the exact old `/sw.js` path and scope. Use immediate activation for the cleanup update, await deletions during activation, add no fetch handler and [unregister that registration](https://developer.mozilla.org/en-US/docs/Web/API/ServiceWorkerRegistration/unregister). Keep user tabs and unsent bookings intact.
   - On normal page load, perform temporary, feature-detected cleanup for orphan caches and existing registrations. Check exact origin, root scope and the script URL of active, installing and waiting workers. Leave unrelated or ambiguous registrations intact. Avoid recreating the old registration. Do not enumerate and erase arbitrary storage.
   - Allowlist only `srengenge-static-v1.1.0`, `srengenge-dynamic-v1.1.0` and the reserved `srengenge-v1.1.0`. Avoid broad prefix deletion. Handle unavailable storage without blocking navigation. Keep the transition route available for infrequent visitors and allow revalidation. Remove temporary logic only after a later review of returning-client evidence.
   - Simulate the legacy state on an isolated localhost origin with a benign controlling fixture. Test a fresh profile, orphan cache, controlled tab, multiple tabs, repeated visits, unrelated cache and unrelated worker scope. Check again after closing controlled clients and reopening. The old worker may remain associated with an open document until navigation.
3. **`fix: keep content and navigation available during startup`** — Remove the blocking loading dependency and duplicate timers. Make hero and section content visible by default. Correct body containment and clipping. Preserve intended scroll-direction behavior. Implement a single coherent menu with focus entry, Escape, close, scroll restoration and breakpoint reset. Keep anchor destinations visible.
4. **`fix: isolate sliders and restore tablet package access`** — Scope controls and gallery queries, remove redundant initialization paths, and correct only the global widths blocking Swiper. Preserve normal review movement and package order. Offer an accessible way to reach content when slider scripts fail. Leave wider styling changes for Phase 5.
5. **`chore: prune verified migration leftovers`** — Remove empty scripts, superseded references and selectors proven unused across states. Check inbound references before removing the three unused PNG candidates. Preserve old public URLs when external use is unknown. Keep the archive outside the output and defer any decision to delete historical material.

**Exit criteria** — No missing legacy precache requests. A fresh visit creates no worker. Returning test profiles lose only owned registrations and caches after the transition. No reload loop, scroll lock or duplicate action. At 768 px every package, including Intensive Trip, is reachable. About controls never move Reviews. A failed script leaves content and a contact path available. Package messages match the baseline.

**Rollback** — Revert individual local commits in reverse dependency order. Keep the worker retirement isolated from unrelated rollbacks. Reinstating the cache-deleting worker is unsafe. Deleted caches cannot be restored by Git. Use an inert same-path cleanup script as the recovery path if a future rollout encounters trouble.

## Phase 3 — Consolidate data and component ownership

**Priority 2 · B1, C1, H1, S1**

1. **`refactor: render packages and booking links from one catalog`** — Transcribe all eight records unchanged. Keep features, casing, labels, durations and display order. Derive initial totals, data attributes and a one-person WhatsApp URL at build time. Use a pure integer total and separate formatter. Send the exact existing draft format until a pricing decision is recorded. Disable or hide enhanced controls until usable. Avoid any link on unavailable cards.
2. **`refactor: share verified business and repeated section data`** — Consolidate contact destinations while retaining per-entry messages. Render duplicate nav links from a common list. Extract repeated review markup and icons where beneficial. Keep owner-dependent fields pending and metadata corrections in Phase 6.
3. **`refactor: scope section styles and introduce layout tokens`** — Move one section at a time, comparing computed styles and screenshots at each step. Remove one obsolete rule family only after checking markup, dynamic classes, hover, focus, autoplay and breakpoints. Separate vendor overrides from base styles. Preserve public class hooks where needed.

**Exit criteria** — One price source drives each card, initial URL, client calculation and subsequent eligible offer generation. Tests cover all eight states, minimum one, 1/2/3/5/10 passengers, repeated increments, independent counters and decoded URLs. In particular, ID 5 × 3 remains explicitly covered. The custom path has no zero-price offer. With scripts disabled the initial inquiry links work. Global rule and `!important` counts fall from the baseline without replacing them with equivalent local overrides. No unapproved visual change.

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
