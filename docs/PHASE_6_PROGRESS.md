# Phase 6 — SEO and accessibility

**Conditional pass · 23 December 2026.** Local static build validated. Staging remains publicly crawlable. Native browser and assistive technology review, owner visual acceptance and migration checks remain open. No deployment or hosting changes.

## Baseline and scope

Clean `refactor/technical-modernization` at `8ee9d6ae3e7da01b394183a0751515c3bd7f8394`. Git confirmed `v2-phase5-stable` at `7bf8a66` is an ancestor. Reviewed the four later navbar changes (`842ac38`, `e0f0048`, `e576d9b`, `8ee9d6a`), architecture and artwork inventory, Phase 4 and 5 reports and regression harness. One worktree, no other active session agent or competing edits observed. macOS ARM64, Node 24.22.1, npm 11.19.1, Astro 7.5.2. Compared with a separate Git archive of HEAD built with the same dependencies.

## Public observations and local output

Read-only requests found an HTTPS apex 307 redirect to [www](https://www.srengengetrip.online/), then HTTP 200. The existing www page still declares the apex canonical. [Staging](https://revitalisasi-projek-srengene.vercel.app/) returned 200, apex canonical, no observed robots noindex meta or X-Robots-Tag, an allowing robots file and an apex homepage in sitemap-0.xml. These are response observations only. Actual indexing and Google's chosen canonical are unknown.

**Recommendation.** Retain www because it is the current serving hostname. Hard-coded apex URLs in config, metadata, layout and robots conflicted with the redirect. The single static page now derives absolute URLs from Astro.site. Tests also check the independent robots file.

| Field | Baseline | Local candidate |
| --- | --- | --- |
| Title | Srengenge Surf Trip — Authentic Surf Trip di Pulau Jawa | Unchanged across HTML, OG and X |
| Description | Approved Indonesian description naming Pacitan, Jawa Timur and Pulau Jawa | Unchanged, shared across all three |
| Language and document | id, one H1, four section titles outside headings | id, English passages marked, one H1 and five section H2s |
| Canonical, OG, X and schema | Apex with inconsistent trailing slash | https://www.srengengetrip.online/ |
| Sitemap | Relative head link, apex index and page | Absolute www index in head and robots, one child sitemap, one www page |
| Social image | hero1.png declared 1200 × 630 without alternative | Same PNG, 1531 × 861 from imported metadata, Indonesian alternative on both cards |
| Other tags | X used property, legacy distribution, rating, revisit and IE hints | X name tags, website OG type and large X card retained, obsolete hints removed |

Generated HTML checks cover unique metadata, links, IDs, ARIA references, social image PNG header, JSON parsing and local assets. No new routes, duplicate titles, hidden marketing copy or production noindex. Existing single-page anchor navigation retained.

**Indexing decision.** The Vercel production environment currently serves staging. A single static artifact cannot safely vary its head by request host. No build-time environment guess, browser-injected directive or blanket crawl block was added. Activation is deferred to Phase 8. A host-specific response header is preferable so crawlers can still see the [noindex directive](https://developers.google.com/search/docs/crawling-indexing/block-indexing). Canonical alone does not guarantee exclusion.

## Business and structured data

Contact, footer and PostalAddress agree on Plelen, Sidoharjo, Kec. Pacitan, Kabupaten Pacitan, Jawa Timur 63514, Indonesia. The approved description identifies Pacitan as base and areaServed remains Pulau Jawa, Indonesia. Wediombo remains a historical destination. Phone +6285183001691 and srengengetrip@gmail.com match the business module. The footer previously inserted the telephone plus sign into wa.me. All chat paths now use digits only. The shared Google URL resolved to a Google search for Srengenge Surf Trip with entity ID /g/11xrp5z386. The approved lazy Maps embed, title and three listing links match the regression fixtures. No independent verification of listing ownership, map pin or Instagram account access.

One escaped JSON-LD object retains [SportsActivityLocation](https://schema.org/SportsActivityLocation) for the approved local surf business, with stable #business ID, website, images, hasMap, postal address, phone, email and Instagram sameAs. Removed the WhatsApp action URL from identity references. Catalog IDs provide stable offer fragments. The four fixed Service offers use whole IDR per person in catalog order.

| ID | Offer | IDR |
| --- | --- | ---: |
| 5 | surfin pacitan 2D1N | 950,000 |
| 8 | mengarungi laut lepas 3D2N | 2,700,000 |
| 9 | Mystery Trip 3D2N | 2,700,000 |
| 10 | Yoga and Surf 3D2N | 2,600,000 |

InStock reflects the catalog's available group at build time. It conveys no live seat count or guarantee for a date. Intensive stays consultation-only without a numeric price. All five unavailable trips remain visible through native disclosure with no booking actions. These six are excluded from makesOffer. Eight curated testimonials and the dated 5.0/48 snapshot of 22 December 2026 remain manually maintained. No review or aggregateRating markup, inferred coordinates, opening hours or payment methods. JSON syntax and application-level vocabulary checks passed. No external validator certification or Google feature eligibility is implied. See [Google review guidance](https://developers.google.com/search/docs/appearance/structured-data/review-snippet).

## Accessibility review

Criteria below identify the scope of fixes and checks, not a WCAG conformance statement.

| Area | Finding and action | WCAG 2.2 |
| --- | --- | --- |
| Header | Added keyboard skip link, removed redundant navigation roles and duplicate naming sources, strengthened menu contrast. Explicitly disable entrance animation under reduced motion. Let enlarged menu footer wrap. | 1.4.3, 1.4.10, 2.4.1, 2.4.7, 2.4.11, 2.5.3 |
| Hero | Brand-only alternative missed the actual slogan. Transcribed original lettering, improved its shadow, added backing to translucent H1 and dark CTA text. Removed viewport zoom cap. | 1.1.1, 1.4.3, 1.4.4 |
| About | Replaced generic About Us equivalent with “What are we exactly?”, described four photos, silenced stickers and ornamental numbers. Strengthened emphasized text and arrows. Edge navigation transfers focus when a control disables. | 1.1.1, 1.3.1, 1.4.11, 2.4.3 |
| Gallery | Original title now names an H2. Retained direct links, native details, enhanced disclosure, modal keyboard loop, Escape and trigger restoration. Removed redundant live attribute on output. | 1.3.1, 2.1.1, 2.1.2, 4.1.2 |
| Packages | Available headings now H3/H4. Unavailable cards stay H4/H5 under the H3 disclosure. Atomic total includes PAX count. At one passenger focus returns to increase before decrement disables. Inert slides remain outside Tab order. | 1.3.1, 2.4.3, 4.1.3 |
| Reviews | H2 and reviewer H3s, language per quote, stronger stars and arrows. Focus on slider controls also stops autoplay. Retained pause, reduced motion and Read More disclosure. | 1.4.11, 2.2.2, 3.1.2, 4.1.2 |
| Contact | H2, decorative icons hidden, map link target at least 24 px tall. Chromium entered the external frame without matching focus-within. A small window focus handler outlines the frame and clears on exit. | 1.1.1, 2.4.7, 2.5.8 |
| Footer | Native footer landmark and H2s, stronger hover contrast. Retained mobile fallback destination and links. | 1.3.1, 1.4.11, 2.4.4 |

Existing image headings use one img alt inside each H2. No parallel hidden heading. The original handcrafted lettering remains a brand constraint. Review essential images of text under 1.4.5, mixed-language phrases and actual speech output with the owner and assistive technology users.

### Composited contrast and navigation

Brave via Playwright, 1280 × 900 and 390 × 900, reduced motion. Compared screenshots with and without glyph paint, retaining gradients, photography and blur. Text estimates use computed foreground including alpha and sampled background at changed pixels, reporting the lower first percentile rounded to two decimals. These spot checks supplement [WCAG contrast guidance](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html).

| Sample | Before | After |
| --- | ---: | ---: |
| Hero H1, lowest sampled viewport | 1.62 | 9.77 |
| SURF NOW | 2.37 | 6.48 |
| Fixed glass card duration / feature / increase / booking | 6.09 / 6.63 / 7.06 / 7.57 | unchanged |
| Intensive duration / discussion | 5.69 / 5.84 | unchanged |
| Unavailable duration / status | — | 5.66 / 6.41 |

Orange lettering against the glass alone measured about 1.55 docked and 1.16 floating. A tight CSS shadow now supplies a local dark edge while preserving the underlying glass. The bare glass remains insufficient on light backgrounds. For this different edge measurement, sampled orange core pixels against the darkest rendered neighbor within three CSS pixels. Lowest per-link tenth percentile was 5.89 docked, 5.45 floating and 5.42 in the mobile panel at scroll offsets 0, 1000 and 1650. This local edge estimate is sensitive to anti-aliasing and does not establish minimum contrast across every stroke, device or scroll position. Review lettering and shadow appearance on physical devices before visual sign-off.

Normal-motion frame sampling showed intermediate positions in both directions between 0 and 12 px at 390 and between 0 and 16 px at 1280. Glass filters, refractive edges, dimensions, original assets and scroll threshold are unchanged. Docked and floating keyboard focus showed the 3 px #153952 outline with a white inner ring. Anchor tests cleared the header. Additional Tab traversal at 320, 844 landscape and 1280 found no fully hidden first-party targets. Some tall photos and the map extended beyond the short viewport. The map frame ring was separately retested.

## Verification and impact

- Production build, npm ls --all, tsc --noEmit and cached astro-check passed. 35 files, zero errors, warnings or hints. Git whitespace check used cr-at-eol for existing CRLF sources.
- External Playwright with installed Brave and the local test server passed widths, navigation, interactions, gallery, booking, profile-reviews, worker and new seo-accessibility. No console errors, page errors or missing local requests. Exact www expectation replaces the prior apex assertion. Third parties are intercepted. No chat messages sent.
- Widths covered 16 viewports from 320 to 1920, selected 125% and 200% root font checks, all ten cards and carousel boundaries. Verified keyboard, touch, mouse, menu locking, fallback with missing modules or disabled JS, 15 gallery photos, exact booking calculations and URLs, review disclosures and all five worker retirement cases.
- Temporary axe-core 4.14.1 outside the project, WCAG A/AA tags through 2.2, returned zero violations in sampled desktop and mobile initial, expanded package and mobile dialog states. Incomplete contrast and label/content checks required manual inspection. Baseline automated scans also missed contrast problems. After the final map fix, reran build, diagnostics, profile-reviews, seo-accessibility including frame entry/exit, asset comparison and axe.
- SHA-256 against the baseline archive matched all 24 public PNGs and dist copies, including all 17 protected works. All 69 generated image byte hashes matched. Checked decoding and 18 rendered instances including both logos at 320, 390, 769 and 1280 with mobile dialog open where applicable. Source ratios and responsive image rules retained.
- Supplemental performance-browser and performance-visual scripts completed in temporary storage before the map focus adjustment. Twelve captures at 390, 768 and 1440 retained baseline document heights. Added DOM nodes shift positional comparison indices. No repeated Lighthouse runs. Optional Phase 4 Lighthouse tool directory absent.
- Final raw bytes for HTML including inline code grew from 86,047 to 88,562, external CSS from 67,414 to 68,485 and external JS from 88,088 to 88,366. Combined gzip estimate increased 798 bytes. No new production dependencies, routes or requests. Shadow rendering cost on real devices remains unmeasured.

## Phase 8 checklist and limitations

1. Obtain owner acceptance for the current navbar and contrast treatments. Test native Safari, VoiceOver, physical touch devices, real zoom, focus and announcements including the real Maps frame. Native Safari automation and live screen reader testing were not exercised.
2. Confirm approved domain assignments, HTTPS and rollback plan. After authorization, make alternate host redirects permanent to www while preserving paths and queries. Check for chains and loops.
3. Apply access protection or host-specific X-Robots-Tag noindex to staging and preview aliases. Check actual responses on each alias. Keep www free of noindex in both headers and HTML. Do not use VERCEL_ENV alone.
4. Verify www HTTP 200, canonical, robots, sitemap index and child, JSON-LD identities, public images and social previews. Confirm address, profile destinations and current catalog availability with the owner.
5. Run Schema.org Validator and applicable Google Rich Results Test checks. Verify Search Console access, submit the www sitemap, inspect Google's selected canonical and monitor coverage, staging URLs and crawl errors. No indexing, rich result or Search Console outcome has been verified.

## Phase 6.1 — Deep Cocoa Soft Shadow

**Conditional pass, pending owner visual approval.** This section supersedes the Phase 6 visual treatments and contrast estimates above. Technical SEO and functional accessibility remain in place. Started clean on `refactor/technical-modernization` at `0d35a6d`. Used temporary Git archives of the approved `8ee9d6a` (A) and rejected `0d35a6d` (B) alongside the local refinement (C). No checkout or history changes.

### Owner feedback and correction

The owner rejected the dark letter contours and description capsule. Three or four successive 1 px drop shadows accumulated around the alpha edges of the lettering, followed by additional shadows. The H1 had a separate 65% dark background with padding. Both effects competed with the hand lettering. Option B refers to the approved shadow style, shown in screenshot column C.

- Header and Hero now share one `drop-shadow(0 1.5px 2px rgba(89, 53, 31, 0.20))`. No stacked filter on hover or tablet. The logo, reflective perimeter, dimensions, scroll threshold and transitions are untouched.
- The glass tint is `rgb(255 245 230 / 8%)` with `blur(10px) brightness(80%) contrast(175%) saturate(65%)`. This improves the sampled contrast on darker backgrounds. The bright mobile panel keeps its original tint.
- The small H1 is Warm Ivory `#fff5e6`, weight 500, with `text-shadow: 0 1.5px 2px rgba(89, 53, 31, 0.20)`. Removed the capsule and restored original spacing. The existing base Hero gradient now runs downward from 15% warm orange to 12% cocoa at 48%, 20% cocoa at 76% and 5% white at the bottom. The existing tablet override remains. No new overlay or photograph edits.
- SURF NOW uses `#fff5e6` on `linear-gradient(135deg, #b14b0b, #a64710)` with a 4% Golden Amber hover sweep. Warm Ivory against the supplied flat Burnt Amber measured only 3.93:1. The deeper orange keeps the light lettering legible, including during the sweep. Button shape, size, link and motion are unchanged.
- Reviewed Phase 6 diffs in About, Gallery, Packages, Reviews, Contact and Footer. No other newly introduced stacked artwork shadows or dark description panels were found. Retained text, icon, focus and hover contrast improvements, gallery layout, package glass and carousel, disclosure and map behavior.

### Matched visual evidence and trade-offs

Local review gallery at `.phase4-local/phase61/index.html` with 63 original PNG captures and an additional window capture. These are ignored local review files outside the shipped site and commit. Each state uses 320 × 568, 390 × 844, 768 × 1024, 1024 × 768, 1366 × 768 and 1440 × 900. Same scroll positions for all versions, Y = 0 for Hero and open mobile menu, rounded 23% of viewport height for floating over the photograph and viewport height + 15 px for floating over About. Reduced motion, local fonts ready and images decoded. A separate headed Brave window at default 100% zoom reported 1800 × 968 CSS pixels and device pixel ratio 2.

The table reports the lowest first-percentile contrast sample across the relevant elements and viewports, in ratios to one. Paired screenshots suppressed foreground paint to sample the underlying composited pixels. For HTML text the comparison uses the computed color and alpha. For artwork it uses rendered orange core pixels against the underlying scene, excluding the shadow from the background. These are estimates sensitive to rasterization and position. They do not measure the darkest shadow neighbor as in the earlier Phase 6 edge check.

| Element | A approved | B rejected | C refined |
| --- | ---: | ---: | ---: |
| SURF NOW | 2.37 | 6.48 | 5.14 |
| Small H1 | 1.57 | 9.50 | 3.11 |
| Hero lettering and tagline | 1.01 | 1.01 | 1.17 |
| Docked navigation | 1.52 | 1.44 | 1.83 |
| Floating over photograph | 1.52 | 1.46 | 2.14 |
| Floating over About | 1.01 | 1.01 | 1.02 |
| Mobile navigation lettering | 1.75 | 1.99 | 1.75 |
| Hamburger, lowest across scroll states | 3.75 | 3.75 | 3.27 |

The final centered hover sweep measured at least 4.80:1 on sampled solid CTA text pixels. The small H1 median was at least 6.00:1 across viewports, but some wave highlights still fall below 4.5:1. The original orange artwork remains low contrast in parts of the image, light menu and changing glass backgrounds, especially when it overlaps orange page content. Accessible names remain available. No full WCAG claim. Seek owner approval before stronger tinting, opaque backing or other substantial changes. Native Safari automation could not be confirmed enabled. No system settings changed. Physical-device and assistive technology review remain open.

### Verification and impact

- Astro production build, TypeScript and Astro diagnostics passed with zero errors, warnings or hints. All eight suites passed once, covering widths, navigation, interactions, gallery, booking, profile-reviews, worker and seo-accessibility. Rechecked navigation and seo-accessibility plus build, diagnostics and all comparison views after the final CTA color adjustment. No console errors or missing local resources.
- Normal-motion tests sampled intermediate navbar positions in both directions at all six sizes. Reduced-motion keyboard, anchor clearance, focus, JS-disabled and missing-module tests passed. No horizontal overflow. Header, Hero art, CTA, H1, About, Packages, Reviews, Contact and Footer bounds matched A at all six sizes. Initial layout-shift sums in a short cold-window observation were 0–0.00313. No field performance claim.
- SHA-256 comparisons against A matched all 24 public PNGs and built copies, including all 17 protected artworks. All 69 generated image hashes matched. Image sizing, aspect ratios and rendered roles remain unchanged.
- Generated HTML matched B after normalizing the stylesheet filename. External scripts, robots and both sitemap files were byte-identical. Production CSS fell from 68,485 to 67,944 bytes, or 12,325 to 12,281 bytes using local gzip. No new runtime JavaScript, requests, dependencies or site assets. Phase 8 indexing and migration work remains deferred.
