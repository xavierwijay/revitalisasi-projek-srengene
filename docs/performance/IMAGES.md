# Phase 4 image inventory

Original files in `public/img` remain available. Slot widths are CSS px from the baseline initial DOM at 390 / 1440, including offscreen Swiper slides. A dash means hidden, absent or not loaded at the sample. The gallery reveals two more mobile cards on expansion. Title art is height-constrained. The background covers the entire hero. WebP widths include the fallback src, so a browser normally selects only one variant per visible slot.

| PNG path | Pixels | Bytes | Usage | Slot widths | WebP widths |
|---|---:|---:|---|---|---|
| Gallery.png | 1016 × 372 | 54579 | Menu | – / 68 | 128, 200, 254, 1016 |
| aboutus.png | 1016 × 268 | 49281 | Menu | – / 76 | 128, 200, 254, 1016 |
| aboutus/aboutus1.png | 333 × 250 | 52956 | About | 330 / 260 | 333 |
| aboutus/aboutus2.png | 345 × 240 | 63474 | About | 330 / 260 | 345 |
| aboutus/aboutus3.png | 365 × 243 | 57046 | About | 330 / 260 | 365 |
| aboutus/aboutus4.png | 384 × 265 | 81006 | About | 330 / 260 | 384 |
| contact.png | 1016 × 216 | 50557 | Menu | – / 94 | 128, 200, 254, 1016 |
| gallery/g1.png | 470 × 436 | 105937 | Gallery | 153 / 408 | 320, 470 |
| gallery/g2.png | 242 × 432 | 78718 | No page reference, retained | – / – | – |
| gallery/g3.png | 262 × 466 | 76626 | Gallery | – / 292 | 262 |
| gallery/g4.png | 245 × 226 | 36268 | No page reference, retained | – / – | – |
| gallery/g5.png | 699 × 305 | 122543 | Gallery | – / 604 | 480, 620, 699 |
| gallery/g6.png | 336 × 305 | 77878 | Gallery | 153 / 292 | 336 |
| hero1.png | 1531 × 861 | 871382 | Hero background and PNG social card | – / – | 1531 |
| herotext1.png | 701 × 218 | 100166 | LCP lettering | 342 / 600 | 520, 600, 701 |
| mobile/m-g1.png | 508 × 460 | 604150 | No page reference, retained | – / – | – |
| mobile/m-g2.png | 339 × 251 | 231981 | Gallery | 153 / – | 240, 339 |
| mobile/m-g3.png | 351 × 255 | 201185 | Gallery | 153 / – | 240, 351 |
| mobile/m-g4.png | 439 × 367 | 348945 | Gallery | – / – | 240, 352, 439 |
| mobile/m-g5.png | 479 × 442 | 394297 | Gallery | – / – | 288, 479 |
| packages.png | 1016 × 228 | 55123 | Menu | – / 89 | 128, 200, 254, 1016 |
| review.png | 254 × 56 | 14488 | Menu | – / 82 | 128, 200, 254 |
| srngengelogoo.png | 564 × 296 | 112607 | Header, footer, generated 64 px PNG favicon | 86 / 95 | 128, 192, 288, 564 |
| stiker/bintanglaut.png | 192 × 220 | 20324 | Sticker | 113 / 192 | 192 |
| stiker/stikerbintang.png | 212 × 284 | 23187 | Sticker | 52 / 52 | 64, 128, 212 |
| stiker/stikerbintang2.png | 240 × 232 | 24015 | Sticker | 72 / 52 | 80, 160, 240 |
| stiker/stikerburung.png | 234 × 165 | 29902 | Sticker | 184 / 255 | 234 |
| stiker/stikerkelapa.png | 908 × 1088 | 499143 | Sticker | 125 / 209 | 160, 224, 448, 640, 908 |
| title/PNGCONTACTUS.png | 1584 × 336 | 203254 | Section title | – / – | 288, 480, 576, 960, 1584 |
| title/PNGGALLERY.png | 1412 × 552 | 228555 | Section title | 153 / 307 | 156, 308, 616, 924, 1412 |
| title/PNGPACKAGES.png | 1536 × 524 | 276396 | Section title | 176 / 352 | 176, 352, 704, 1056, 1536 |
| title/PNGREVIEW.png | 1668 × 476 | 319169 | Section title | 210 / 250 | 250, 500, 750, 1668 |
| title/judulaboutus.png | 1796 × 308 | 134296 | Section title | 350 / 875 | 350, 700, 875, 1750, 1796 |
| usersvgg.png | 400 × 400 | 10220 | Review avatar | 50 / 50 | 50, 100, 150, 400 |

31 used PNG sources of 34. Originals total 5609654 bytes. Astro emits 88 WebP variants totalling 4,545,412 additional bytes on disk plus a 6,314-byte PNG favicon. Browser transfer is measured separately in the Lighthouse summaries.
