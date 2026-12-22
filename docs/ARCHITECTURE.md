# Srengenge frontend architecture

The production artifact is a static Astro 7.5.2 page. A catalog edit takes effect on rebuild. The browser needs no data request, application store or client router.

## Source map

```text
src/
  pages/index.astro
  layouts/Layout.astro
  components/
    Header.astro     Hero.astro       About.astro
    Gallery.astro    Packages.astro   PackageCard.astro
    Reviews.astro    Contact.astro    Footer.astro
  data/
    packages.ts      business.ts      navigation.ts
    reviews.ts       metadata.ts
  lib/booking.ts
  styles/
    tokens.css       global.css       carousels.css
    fonts.css
public/
  img/               robots.txt       sw.js
  favicon.ico        favicon.svg      fonts/
tests/
  browser.cjs        booking.cjs      navigation.cjs
  interactions.cjs   widths.cjs       worker.cjs
  performance.cjs    performance-browser.cjs
  performance-visual.cjs
```

## Phase 3 architecture checkpoint

| Concern | Phase 2 at `684a62b` | Phase 3 |
|---|---|---|
| Packages | Eight slides in a 784-line section with repeated titles, prices, initial links and controls | One ordered TypeScript catalog and one card template. The section owns slides and Swiper. |
| Repeated content | Three sets of navigation links and four copies each of the About and review card markup | Shared navigation and testimonial records. About keeps its four local highlights alongside a single template. |
| Identity and search | Contact destinations repeated across cards, sections and the layout. Static JSON-LD embedded in the head. | Common contact destinations in `business.ts`. Published claims isolated in `metadata.ts`. Layout renders escaped JSON-LD. |
| Styles | Global rules mixed resets, widgets, old markup, vendor overrides and section layout | Tokens, base styles and shared carousel behavior live in three stylesheets. Each section owns scoped styles. |
| Browser lifecycle | Booking and slider code shared a section. AOS started at page level. | The card binds its own counter. Each section binds only its carousel controls. Hero owns AOS. The page retains worker retirement. |

## Phase 4 asset delivery

- Keep stable source PNGs in `public/img/`. Astro imports image metadata for `Image` and builds WebP variants. The [inventory](performance/IMAGES.md) records origin dimensions, visible slots and generated widths. Update `sizes` if those layout slots change. Fixed-height navigation uses the original aspect ratios to avoid rounding changes across variants.
- Hero uses `getImage` for the CSS background, preserving its fixed and scrolling modes. The preload and background reference the same output. Hero lettering stays eager with high priority. Offscreen photos and artwork use native lazy loading.
- [fonts.css](../src/styles/fonts.css) defines the existing Poppins weights with swap and local Latin files. Retain [the license](../public/fonts/OFL.txt). Include new language subsets only after checking the required glyphs.
- Normal hero motion is CSS-only. The three keyframe effects retain their original durations and delays. Reduced motion skips the hero animations entirely. AOS and its local type declaration were retired in Phase 4.
- See the [lab protocol](performance/README.md) and [checkpoint log](PHASE_4_PROGRESS.md) for the measurement conditions, trade-offs and regression record.

## Pricing and booking

1. Edit the ordered records in [packages.ts](../src/data/packages.ts). The discriminated union checks each record with `satisfies`. IDs remain stable through reordering. Keep the copy, icon and feature order together.
2. [Packages.astro](../src/components/Packages.astro) renders each record inside a slide. [PackageCard.astro](../src/components/PackageCard.astro) handles three cases. Fixed packages have integer unit prices, exact one-passenger totals and initial WhatsApp links. The custom record requires a description and inquiry and forbids a price. Unavailable packages display the price and disabled controls without a booking link.
3. Only fixed cards receive `data-booking`. Astro includes the processed script once per document. Each card has its own count, link, total and listeners. Counters start disabled until wired. Decrements stop at one. No feature array or client-side price table is shipped as script data.
4. [booking.ts](../src/lib/booking.ts) formats compact unit labels separately from calculated totals. Both rendering paths use `formatIDR` and `bookingURL` with the same price and count. ID 5 at three passengers yields **Rp 2.850.000** in both places. The custom inquiry uses its own encoded text.
5. Preserve the independent expected values in [booking.cjs](../tests/booking.cjs). When approved prices or copy change, review the fixtures separately so the test can detect accidental catalog changes.

## Component boundaries

- `index.astro` composes eight sections and performs temporary, origin-specific worker retirement. Keep [public/sw.js](../public/sw.js) at its historic path. Do not expand cache deletion beyond the three previously shipped names.
- `Layout.astro` owns document metadata and stylesheet imports. `astro.config.mjs` supplies the current site URL to canonical, Open Graph and sitemap generation.
- `Header` owns the fixed header and mobile dialog, focus, scroll and resize listeners. Without dialog support or working scripts, a footer anchor exposes the same navigation. Header and Footer map [navigation.ts](../src/data/navigation.ts). Preserve the singular `#review` fragment.
- `Hero` owns its background, responsive lettering, CTA and CSS animations. It has no browser initialization step.
- `About`, `Packages` and `Reviews` configure separate Swipers with explicit control elements. Reviews owns pause, resume and motion preference handling. Without initialization the slide wrappers form grids and inactive controls stay hidden.
- `Gallery` retains its two compositions and toggles only mobile photos. All six mobile items are available without JavaScript. `Contact`, `Footer`, `Reviews` and booking links reuse the shared contact channels while keeping distinct messages and existing URL forms.
- Keep section scripts as Astro-processed modules. A normal navigation creates a new document. Do not add extra load callbacks around them. Reconsider teardown and rebinding if a client router or dynamic section replacement is introduced later.

## JavaScript initialization

| Owner | Initialization and fallback |
|---|---|
| Header | Checks dialog support before wiring controls. The `menu-ready` class enables the enhanced trigger. One passive scroll listener updates header direction and one media query listener closes an open dialog on desktop. |
| PackageCard | A single processed script visits fixed cards. Each closure attaches two button listeners after finding all required elements. Unavailable and custom cards skip this path. |
| About, Packages and Reviews | Each module starts its own Swiper on its section root. Explicit navigation and pagination elements prevent cross-section events. Breakpoints reconfigure existing instances. |
| Reviews | One button toggles motion. A media query change listener stops autoplay and hides the button when reduced motion is requested. |
| Gallery and Hero | Gallery binds the expansion control once before revealing it. Hero renders independently of JavaScript. |
| Page | Worker unregister and named cache cleanup run with `Promise.allSettled`. Storage failures remain isolated from page controls. |

## CSS conventions

Use PascalCase for Astro files, lower-case data and utility filenames, camelCase for TypeScript values and hyphenated CSS classes. Keep public fragment IDs stable. Use native attributes for control state and data attributes for values consumed by JavaScript.

| File or token family | Responsibility |
|---|---|
| [tokens.css](../src/styles/tokens.css) | Palette, type, spacing, surfaces, layout and stacking. Change shared values here before adding overrides. |
| `--color-*`, `--gradient-brand` | Existing brand orange, darker shade, accent, sand, surfaces, text, muted and focus colors. |
| `--font-body`, `--text-*`, `--weight-*` | Poppins stack, shared rem sizes and medium through heavy weights. |
| `--space-*`, `--page-width`, `--page-gutter`, `--header-height` | A 4 px spacing scale, 1200 px layout width, 24/20 px gutters and 80/75 px header heights. |
| `--radius-*`, `--shadow-*`, `--transition` | Shared corners, card and control shadows, inherited interaction timing. |
| `--layer-*` | Overlay, content, controls, header, menu, floating button and artwork. Existing art stacks remain separate from dialog top-layer behavior. |
| [global.css](../src/styles/global.css) | Reset, base type, focus, motion, reusable buttons, container, section headings and sticker defaults. |
| [carousels.css](../src/styles/carousels.css) | Uninitialized grids, shared slide bounds and runtime Swiper pagination. Use vendor variables for progress colors. |

Keep structure-specific CSS inside the owning component. Use a bounded `:global()` when crossing a style boundary, for example Swiper's generated arrow SVG. Three important declarations shorten motion against vendor and component styles. One hides uninitialized navigation controls. There are no component-level important declarations.

Media queries use literal widths because ordinary CSS custom properties cannot supply query conditions. Keep Swiper and CSS rules aligned when changing a threshold. Swipers switch at 640 and 1024 px, with a fourth About slide at 1280 px. Gallery switches to desktop at 768 px. The dialog remains available through 768 px. Contact stacks through 900 px. Keep hero orientation rules and artwork offsets local.

## Owner decisions

The common contact values come from matching existing site references. They have not been independently reconfirmed with the business. These conflicts remain visible in the same places as Phase 2.

| Decision | Current usage |
|---|---|
| Public name, postal address and trip locations | Contact, Footer, title and geo tags use Yogyakarta or DIY. Hero heading, About, descriptions, social titles and structured address use Jawa Tengah. Confirm the legal or trading name, region, postal code, basecamp, pickup point and destinations. |
| Maps location | Geo tags and JSON-LD use −8.153508, 110.706540. The Contact embed and previously inspected place marker use −8.1535134, 110.709115. Reviews and Footer link to the existing short URL. Confirm center versus entrance or meeting point. |
| Canonical host | Config, canonical, social URLs, JSON-LD, robots and sitemaps use the apex host. Phase 1 observed a redirect to `www`. Confirm the preferred host and redirect policy before aligning the outputs. |
| Structured offers, hours and payments | [metadata.ts](../src/data/metadata.ts) preserves the legacy offer descriptions and Rp 250.000–750.000 range. All three prices match unavailable cards. Confirm offer eligibility, hours, payment methods and schema identity before deriving search offers from the catalog. These claims never supply booking prices. |
| Testimonials | Existing relative dates and quotations are preserved verbatim. Obtain verified dates before replacing them. |

See the [audit](TECHNICAL_AUDIT.md#phase-3-results) for validation and [implementation plan](IMPLEMENTATION_PLAN.md) for later work.
