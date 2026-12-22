# Srengenge Surf Trip

One static page built with Astro 7.5.2. Astro renders the catalog, navigation, contact links and initial booking drafts at build time. Small browser scripts enhance the menu, gallery, booking counters and Swiper carousels. Hero motion uses CSS.

## Local development

Use a Node version supported by the locked Astro release. The Phase 3 checks used Node 24.22.1 and npm 11.19.1.

```sh
npm ci
npm run dev
```

Run `npm run build` to generate `dist/` and `npm run preview` to inspect it. Keep `public/sw.js` available at the root for former visitors. The site does not install a new offline worker.

## Where to make changes

- Edit [packages.ts](src/data/packages.ts) to change a trip. Keep IDs stable and prices in whole IDR. Rebuild to publish any data change. The [booking tests](tests/booking.cjs) independently encode the approved prices and states.
- Use [business.ts](src/data/business.ts) for shared contact destinations. Read the [open owner decisions](docs/ARCHITECTURE.md#owner-decisions) before editing location or search claims.
- Edit the section's own `.astro` file for its markup, interactions and scoped CSS. Use [tokens.css](src/styles/tokens.css) for reusable values. The [architecture guide](docs/ARCHITECTURE.md) covers file ownership, CSS and fallbacks.
- Keep the historical files in `legacy_backup/` outside the site. The current source is under `src/`.

## Verification

Run the browser checks against a fresh build. They use an external Playwright installation and Chromium. If needed, set `NODE_PATH` to the directory containing the Playwright package and `CHROME_PATH` to the Chrome executable.

```sh
npm run build
npm ls --all
for suite in widths navigation interactions booking worker; do
  node "tests/$suite.cjs" || exit 1
done
```

The runner serves `dist/` on loopback, isolates browser profiles and intercepts external requests. Set `LIVE_FONTS=1` for Google Fonts. Booking checks inspect URLs without sending messages. The worker suite uses isolated registrations and benign fixtures.

For type checks, run `tsc --noEmit` and `astro-check` from the project root with TypeScript and `@astrojs/check` available externally. Run `npm audit --json` separately. See the [audit](docs/TECHNICAL_AUDIT.md) for actual results and the [plan](docs/IMPLEMENTATION_PLAN.md) for review gates.

See the [performance protocol](docs/performance/README.md) for optional diagnostics, [image inventory](docs/performance/IMAGES.md) for responsive assets and [font provenance](docs/performance/FONTS.md) for local Poppins files.
