# Phase 7.2 visual review

The cards use the coastal ivory surface and shadow, 26px corners, and 3:2 photos inset by 12px. Removing the numbers leaves the photos unobstructed. Flex stretch sizes the row to the longest copy. All four original entries and all artwork files are unchanged.

About slides override the shared hidden overflow. A carousel clip allows 40px vertically and 16px horizontally, inside the smallest 20px slide gap. With all four cards visible the clip is unnecessary. Only the photo wrapper crops the image. Hover lifts cards 4px when hover is available and motion is allowed. The progress bar sits below the cards.

Below 1200px, the bird, palm and stars sit above the About lettering. The starfish scales proportionally beside Gallery to clear the grid.

## Spacing in CSS pixels

Each adjacent section contributes half of `--section-gap`. The gap is 48px below 768px, 64px from 768px and 80px from 1024px. Hero and footer retain their existing inner spacing. Contact supplies the full gap before the footer background. Above 768px the Reviews padding discounts 16px of transparent image space.

| Transition | 390 | 768 | 1440 |
| --- | ---: | ---: | ---: |
| About to starfish / Gallery lettering | 43 / 52 | 59 / 68 | 76 / 88 |
| Gallery button to Packages | 50 | 66 | 84 |
| Packages disclosure to Reviews | 51 | 67 | 80 |
| Reviews link to Contact | 49 | 65 | 82 |
| Contact grid to footer background | 48 | 64 | 80 |

Approximate distances from the last control or content box to the first visible artwork pixels (alpha above 45/255). About ends at the progress bar on smaller screens and the resting card edge on desktop. Shadows fade inside the gaps. At 1440px the original starfish was only 10px below the cards.

## Local Chromium checks

| Width | Before | After | All four card heights after |
| --- | --- | --- | ---: |
| 390 | [Before](before390.webp) | [After](after390.webp) | 359px |
| 768 | [Before](before768.webp) | [After](after768.webp) | 355px |
| 1440 | [Before](before1440.webp) | [After](after1440.webp) | 321px |

Captures use a hover-capable pointer at each width. Checked the production build for shadow clearance, artwork separation and horizontal overflow. Tested keyboard advance and reduced-motion return on both carousel layouts. The local harness stubs external content including the map. Final visual acceptance remains with the owner.
