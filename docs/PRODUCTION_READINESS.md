# Production readiness · 23 December 2026

**Phase 8.1**. The owner moved production to the revitalized project. The [homepage header correction](PHASE_8_PROGRESS.md#cause-and-correction) awaits authorized publication and [live verification](DEPLOYMENT_RUNBOOK.md#phase-81-verification). The following Phase 8 review predates migration. Hosting eligibility was outside this hotfix and has not been reassessed.

## Release gates

1. Vercel returned **Hobby** for the team owning both projects. A client site selling trips through WhatsApp is commercial. [Terms §4](https://vercel.com/legal/terms) restrict Hobby to personal or non-commercial use. The owner must arrange and verify commercial eligibility for the site and rollback environment, for example an appropriate paid plan. Review existing use immediately. No billing action authorized.
2. Confirm the [actual baseline and test record](PHASE_8_PROGRESS.md) given the missing checkpoint. Review the outstanding build advisories below. Any reachable high or critical exposure blocks release pending remediation or explicit informed owner acceptance.
3. Complete the device checklist, confirm current business details and obtain explicit authorization for each remote stage. Require a verified candidate deployment, edge host matrix, valid certificates, current alias snapshot and working rollback access before moving traffic. Public staging currently lacks noindex. Future edge behavior is unverified.

## Dependency risk

`npm audit --json` and `npm audit --omit=dev --json` produced identical results before and after. Five flagged packages, two high and three moderate, zero critical. Nine underlying advisories. All dependencies are declared through production dependencies, so omitting dev does not isolate browser code. Installed paths from `npm ls css-what domutils svgo css-select` follow.

| Package | Relationship and audit range | Disposition |
|---|---|---|
| astro 7.5.2 | Direct, moderate, >=5.16.0 via svgo | No independent advisory. npm proposes 5.15.9, a breaking downgrade. Even 7.5.3 requests svgo ^4.1.0. |
| svgo 4.1.0 | astro → svgo, moderate, >=2.0.0 | Inherited from css-select and css-what. Latest observed release still requires ^6 and ^7 respectively. |
| css-select 6.0.0 | svgo → css-select, high, <=6.0.0 | Inherits both leaf findings. 7.0.0 allows patched leaves but is outside SVGO's range. |
| css-what 7.0.0 | svgo directly and through css-select, moderate | Both require ^7.0.0. First patch 8.1.0. |
| domutils 3.2.2 | svgo → css-select → domutils, high | Required ^3.2.2. First patch 4.1.0, latest observed 4.1.2. |

The last four packages are transitive. Each row below uses the installed path and first patched version above.

| Advisory | Package | Severity | Affected | Trigger and impact |
|---|---|---|---|---|
| [GHSA-4x64-245j-54h4](https://github.com/advisories/GHSA-4x64-245j-54h4) | css-what | Moderate | >=3.0.0 <8.1.0 | Untrusted selectors serialized into stylesheet context could escape scope and inject CSS. |
| [GHSA-2xp8-p559-r942](https://github.com/advisories/GHSA-2xp8-p559-r942) | css-what | Moderate | >=2.0.0 <8.1.0 | Parsing deeply nested selectors can exhaust the stack. |
| [GHSA-9j36-46c5-8qff](https://github.com/advisories/GHSA-9j36-46c5-8qff) | css-what | Moderate | >=3.0.0 <8.1.0 | Serializing deeply nested selector trees can exhaust the stack. |
| [GHSA-42h4-gpjh-8xhf](https://github.com/advisories/GHSA-42h4-gpjh-8xhf) | domutils | High | >=1.3.0 <=4.0.2 | Broad/deep node sets can cause excessive CPU in removeSubsets. |
| [GHSA-qx47-vpjg-465w](https://github.com/advisories/GHSA-qx47-vpjg-465w) | domutils | Moderate | >=3.1.0 <=4.0.2 | Deep find/findAll traversal can take quadratic time. |
| [GHSA-f3vc-4w2g-4762](https://github.com/advisories/GHSA-f3vc-4w2g-4762) | domutils | Moderate | >=1.1.0 <=4.0.2 | Deep text extraction can overflow the stack. |
| [GHSA-5pwf-qwq7-cwxj](https://github.com/advisories/GHSA-5pwf-qwq7-cwxj) | domutils | Moderate | >=1.0.0 <=4.0.2 | Recursive single-node searches can overflow on deep trees. |
| [GHSA-pvqx-4ghw-x6gp](https://github.com/advisories/GHSA-pvqx-4ghw-x6gp) | domutils | Moderate | >=1.5.0 <=4.0.2 | Comparing deep node positions can take quadratic time. |
| [GHSA-67qx-9g9r-35qr](https://github.com/advisories/GHSA-67qx-9g9r-35qr) | domutils | High | >=2.8.0 <=4.0.2 | Nested feed items can amplify memory use in getFeed. |

**Exposure and action.** Astro's SVG optimizer imports SVGO during processing. SVGO uses css-what and css-select with its own adapter. No imported SVG files in src, untrusted selector intake, feed parsing or application calls to these utilities were identified. The public favicon.svg is copied, and inline icons are authored markup. Neither the browser booking flow nor static hosting executes this toolchain. No currently reachable high path identified for this build. A future untrusted asset pipeline or modified preview source changes that assessment. Review inputs before running development, preview or CI builds, isolate untrusted changes from secrets, bound build resources and keep the dev server private.

No compatible patch in the resolved parent ranges. No forced fix, downgrade, cross-major override, suppression or unrelated update. Track SVGO adoption of compatible css-select and css-what releases, then update the smallest supported chain, verify both resolved leaves, repeat both audits, clean install, build and regressions. Recheck before authorization and whenever build inputs change.

## Production behavior

- Static Astro sitemap integration, one HTML page and no adapter, functions or runtime environment requirement. `vercel.json` selects npm ci, npm run build and dist. Root `engines.node` selects 24.x over staging's 26.x default per [Vercel Node version selection](https://vercel.com/docs/functions/runtimes/node-js/node-js-versions). Confirm resolved Node/npm in build logs. Minor versions can drift.
- Inspected output types and 125 local references including responsive sources. None missing. No backup, maps of source code, tests, tooling, local URLs or secret patterns detected in checked output. Source and public files showed no required secret or environment reads. Check dashboard variable names, scopes, integrations and build logs for accidental injection before release. Do not export values.
- Live roots returned HSTS, Brotli and public max-age=0 with revalidation. Keep HTML, sitemap, robots and unversioned public assets revalidatable. Explicit no-store for /sw.js. Verify compressed JS and CSS, correct MIME and long immutable caching only for content-hashed assets on the candidate. No blanket cache policy.
- New global CSP restricts base URLs, plugins and embedding of this site. DENY reinforces framing protection. Child Maps frames remain permitted. nosniff, strict-origin-when-cross-origin and denied camera/microphone leave location, fonts, scripts, images and Maps interactions available. CSP does not prevent all script injection. Evaluate stricter script hashes in report-only testing after accounting for inline modules, structured data, dynamic styles and Maps. No unsafe global script exception added.
- Local SEO checks retained Phase 6 www canonical, sitemap index and child, open robots, OG and X, 1531 × 861 hero1.png, #business identity and four IDR offers, internal targets and public contacts. See [host checks and Search Console](DEPLOYMENT_RUNBOOK.md). No external indexing or rich-result claim.

## Manual acceptance record

Record tester, device, OS, browser, candidate SHA, findings and disposition. Automated checks cannot establish WCAG conformance.

- [ ] Physical iPhone and Safari with VoiceOver off first. Rotate and scroll through navbar attachment, safe areas and drawer. Inspect blur, text contrast, shadows, lightbox, both disclosure directions, touch swipes and focus after collapse.
- [ ] Physical Android Chrome. Repeat at narrow and landscape sizes, enlarged system text and reduced motion. Check tap targets, scroll lock, carousel bounds and quote persistence.
- [ ] Native macOS Safari. Test keyboard and reverse traversal, Escape, focus restoration, 200% zoom, reduced motion, shadows and blur compositing. Simulate missing backdrop-filter support and verify readable paper surfaces. Confirm native details works without transitions.
- [ ] VoiceOver on Safari. Check heading artwork, drawer/dialog names, inert slides, anchors, pause, quantity and total announcements, unavailable disclosure, map entry/exit and focus visibility.
- [ ] Live Maps. Check lazy frame, keyboard exit, pin, directions, listing, Pacitan address and business links. Owner confirms catalog and contact details.
- [ ] Real WhatsApp handoff on both phones. Inspect recipient +6285183001691, package, PAX, total and separate Intensive draft. Close without sending.
