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
  lib/booking.ts     lib/packageIcons.ts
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

## Human-crafted artwork is permanent

Keep the designer’s original PNGs and their visual roles throughout the site. Do not remove, redraw, substitute, regenerate, recolor, crop or distort this work. Only adjust proportional display size, position and surrounding spacing. Keep the existing Astro image pipeline. Authorization to replace a photograph never covers lettering, logos or stickers.

| Source under `public/img/` | Owner and role |
|---|---|
| `title/PNGPACKAGES.png`, `title/judulaboutus.png`, `title/PNGGALLERY.png`, `title/PNGREVIEW.png`, `title/PNGCONTACTUS.png` | Packages, About, Gallery, Reviews and Contact each render their own handwritten heading. The Packages h2 contains the original Astro Image with its alt text, widths, sizes and quality preserved. |
| `aboutus.png`, `Gallery.png`, `packages.png`, `review.png`, `contact.png` | Header renders desktop and dialog navigation through `data/navigation.ts`. |
| `srngengelogoo.png`, `herotext1.png` | Header and Footer logo, Layout favicon and Hero lettering. |
| `stiker/stikerburung.png`, `stiker/stikerkelapa.png`, `stiker/stikerbintang2.png`, `stiker/stikerbintang.png`, `stiker/bintanglaut.png` | About owns the first four stickers. Gallery owns the starfish. |

Before editing, record source SHA-256 values outside the checkout. After building, compare hashes and verify image decoding, visibility and proportions on desktop and with the mobile menu open. The Packages source at `92a6743` has SHA-256 `fa65ecf1ed3bd843d8e2e29823b488892e8dceda3d557d2c08c96ba8c22c6572`.

## Pricing and booking

1. Edit the ordered records in [packages.ts](../src/data/packages.ts). Keep IDs stable, fixed prices in whole IDR and inclusion order intact. The discriminated union checks required fields. Keep the canonical name, including any duration suffix, for booking drafts. The visible title omits an exact trailing duration because the header labels it separately.
2. [Packages.astro](../src/components/Packages.astro) filters by status without sorting. Available Trips currently contains four fixed trips followed by Intensive Trip. Currently Unavailable counts and renders the remaining five in a collapsed native disclosure. Its grid works without scripts and never initializes Swiper.
3. [PackageCard.astro](../src/components/PackageCard.astro) renders the full inclusion list. [packageIcons.ts](../src/lib/packageIcons.ts) maps each catalog icon key to a unique ID and a 24-unit SVG path. Add a mapping for every new key. The section defines each path once and the cards reference it locally with decorative, hidden-from-assistive-technology SVGs.
4. Only fixed cards receive `data-booking`. [booking.ts](../src/lib/booking.ts) formats exact unit labels and retains the existing spaced totals and encoded WhatsApp text. ID 5 at three participants yields **Rp 2.850.000**. Each card owns its quantity and polite total announcement. Counters start hidden and disabled until wired. Decrements stop at one. Without scripts the initial one-person links and the custom consultation link still work.
5. The custom record requires its description and inquiry and forbids a price. Its teal card has no counter. Unavailable cards show neutral pricing and status with no overlay, booking action, counter or total. Preserve the independently approved fixtures in [booking.cjs](../tests/booking.cjs) and review metadata offers separately when the catalog changes.

### Carousel layout and interaction

The available trips start in a static grid with navigation hidden. Swiper enhances only this group. Show one card below 768 px, two from 768 px and three from 1120 px. Keep CSS grid columns and gaps aligned with the Swiper breakpoints. The 1200 px outer cap includes desktop gutters. Mobile uses 16 px gutters. The unavailable grid follows the same columns, with natural card heights.

Previous and next follow the card on mobile and precede the row at wider sizes, including in Tab order. Arrow keys work within the controls. Swiper handles touch and boundary disabling. A single status reports the visible range. Progress represents the last visible trip divided by the available count. Offscreen slides are inert and size-contained so their contents cannot stretch the row or take focus. Flex layout aligns visible footers and responds directly to fonts, larger text and changing totals. Avoid fixed heights or measuring cards on every interaction. Keep reduced-motion handling local to this carousel.

### Developer Revision 01 measurements

Local production builds at `92a6743` and after the redesign, using headless Chrome at 1×, reduced motion, loaded Poppins and touch emulation through 768 px. Each row measures the first Surfin Pacitan card in CSS pixels. Title to booking measures top edge to top edge. Artwork and introduction gaps run from the respective bottom edges to the card top, including the group heading or controls where stacked. Values are rounded after calculation.

| Viewport | Cards | Width (% of viewport) | Height | Reduction | Title to booking | Artwork gap | Intro gap |
|---|---:|---|---:|---:|---:|---:|---:|
| 390 × 844 | 1 | 283 (72.6%) → 358 (91.8%) | 857.2 → 479.9 | 44.0% | 745 → 373 | 143 → 95 | 87 → 45 |
| 768 × 1024 | 2 | 332 (43.2%) → 354 (46.1%) | 764.4 → 469.2 | 38.6% | 654 → 354 | 123 → 95 | 95 → 68 |
| 1366 × 768 | 3 | 343 (25.1%) → 368 (26.9%) | 771.7 → 489.5 | 36.6% | 657 → 375 | 132 → 51 | 100 → 24 |
| 1440 × 900 | 3 | 343 (23.8%) → 368 (25.6%) | 771.7 → 489.5 | 36.6% | 657 → 375 | 132 → 51 | 100 → 24 |

The old 85% slide width compounded the container gutters and slide padding. The centered active scale, 180 px minimum header, duplicate duration, stacked totals and stretch across ten slides made the cards tall. The first card previously exceeded the space below the header at 390 × 844 and 1366 × 768. Both now fit with the title, full list, price and action together. The 24–32 px spacing target applies most directly to the wide layout. Narrow layouts stack the introduction and group title, plus a separate control row on tablets.

At 390 px, Mystery Trip measured 502 px tall, Intensive Trip 445 px and unavailable Surfin Pacitan 348 px. The gap from the final inclusion to the footer rule fell from 123 to 16 px on the first trip and from 245 to 16 px on Intensive Trip. At 1366 px those gaps were 36 and 68 px after alignment. The first navigation button moved from the card sides to a row 12 px below on mobile or 12–24 px above at wider sizes.

A separate 390 px interaction trace with normal motion recorded no layout-shift entries without recent input during PAX changes, next/previous clicks and disclosure toggles. Programmatic slide changes and expansion during screenshot capture do shift the controls and following sections as content height changes. These are expected reflows.

The page still ships one external CSS file (65,704 → 64,699 bytes) and now four external JS chunks instead of five (93,457 → 88,088 bytes). HTML including inline styles, scripts and SVG definitions grew from 82,530 to 86,016 bytes. Combined HTML, CSS and JS fell by 2,888 bytes raw or 498 bytes with local per-file gzip. No new asset was introduced. By the first package screenshot, Chrome had fetched the existing lazy Contact heading earlier at 390, 1366 and 1440 px. The local server sent uncompressed files. First-party resource timing showed 34 → 34 entries (+15,392 bytes) at 390 px, 36 → 35 (−3,188 bytes) at 768 px and 40 → 40 (+35,838 bytes) at both desktop sizes.

In early resize checks, the shared reduced-motion rule still let progress show the previous width for a frame. Disabling transitions within Packages and keeping Swiper’s resize observer allowed the slider to follow the settled container. The width test waits for actual grid and Swiper widths before checking all positions. A fixed delay could sample intermediate widths. A concurrent diagnostic also hit the browser navigation timeout under local load. Run the browser suites serially.

At 200% root text size on 320, 390, 768 and 1366 px viewports, the content reflowed without measured horizontal clipping. Short screens and larger text can require vertical scrolling. The device checks used Chrome emulation and locally served output with third parties intercepted. Physical devices, Safari, Firefox, screen readers and the deployed site remain unverified. These local measurements do not establish field performance or booking conversion.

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

Media queries use literal widths because ordinary CSS custom properties cannot supply query conditions. Keep Swiper and CSS rules aligned when changing a threshold. About and Reviews switch at 640 and 1024 px, with a fourth About slide at 1280 px. Packages switches at 768 and 1120 px. Gallery switches to desktop at 768 px. The dialog remains available through 768 px. Contact stacks through 900 px. Keep hero orientation rules and artwork offsets local.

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
