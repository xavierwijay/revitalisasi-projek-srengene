# Srengenge gallery

## December 2026 collection

Reviewed all 21 local originals (9 JPEG, 12 HEIC, 39,229,687 bytes) at contact-sheet scale and checked detail in the finished WebPs. All had EXIF orientation 1 and DateTimeOriginal with OffsetTimeOriginal +07:00. The table follows capture time, newest first. The first six form the preview. The originals stay outside Git.

| Source | Capture (WIB) | Original px | Bytes | ID / quality | Selection |
|---|---|---:|---:|---|---|
| IMG_7313.JPG.jpeg | 12-13 09:39:17 | 1980×3520 | 1481559 | wave / 83 | Clear stance and wave against mist |
| IMG_6378.HEIC | 12-11 16:58:57 | 3897×3897 | 4221796 | balance / 81 | Whole group framed by trees |
| IMG_7315.HEIC | 11-14 15:30:46 | 3213×5712 | 2422988 | courtyard / 80 | Candid conversation between outings |
| IMG_5494.HEIC | 09-27 12:10:47 | 5712×4284 | 2961236 | cabin / 82 | Warm porch portrait, playful poses |
| IMG_3609.HEIC | 09-27 08:56:01 | 4236×4236 | 1806118 | beach / 82 | Shared board and open coastline |
| IMG_3316.JPG.jpeg | 09-26 14:49:15 | 3520×1980 | 3159349 | trail / 80 | Wide, sunlit hike across rocks |
| IMG_7306.JPG.jpeg | 09-06 07:39:14 | 1980×3520 | 1055478 | ride / 84 | Close water-level action and expression |
| IMG_2072.HEIC | 09-05 14:01:55 | 3730×3730 | 3655930 | boulders / 80 | Cliff scale and relaxed group |
| IMG_4765.JPG.jpeg | 09-05 08:09:06 | 1976×3282 | 1330322 | whitewater / 83 | Front-on ride with visible spray |
| IMG_1268.JPG.jpeg | 08-30 08:55:24 | 2688×4032 | 2420620 | fisheye / 82 | Playful perspective despite soft edges |
| IMG_9128.HEIC | 07-12 10:05:14 | 3604×4273 | 1221972 | boards / 83 | Strong low angle and board detail |
| IMG_8920.HEIC | 07-11 17:48:36 | 5712×3213 | 1492516 | sunset / 84 | Warm boat panorama |
| IMG_7304.HEIC | 07-11 15:14:45 | 2268×4032 | 2078046 | fishing / 82 | Fishing rods and group on the water |
| IMG_7300.HEIC | 05-16 21:56:07 | 2265×2724 | 953993 | fire / 81 | Distinct night scene despite motion blur |
| IMG_4104.JPG.jpeg | 04-28 17:14:56 | 2014×2014 | 1093569 | catch / 83 | Clear expression and vivid red catch |
| IMG_7314.JPG.jpeg | 12-13 09:39:45 | 1980×3520 | 1343621 | Excluded | Rider too small for a tile |
| IMG_7312.JPG.jpeg | 12-13 09:37:21 | 1980×3520 | 966819 | Excluded | Same misty session, less distinct stance |
| IMG_4761.JPG.jpeg | 09-04 16:47:02 | 1980×3520 | 1103022 | Excluded | Silhouette repeats the clearer whitewater ride |
| IMG_4783.HEIC | 07-11 15:40:06 | 2265×2883 | 933075 | Excluded | Second catch portrait, smaller fish |
| IMG_7303.HEIC | 05-31 16:51:44 | 2268×4032 | 1445245 | Excluded | Tightly cut selfie with little coastal context |
| IMG_7302.HEIC | 05-17 12:34:12 | 2268×4032 | 2082413 | Excluded | Print within the frame loses detail at thumbnail size |

## Publishing a batch locally

Use Ubuntu with Python 3, Pillow including WebP and ImageCms, and libheif's HEVC-capable `heif-convert` with `--png-compression-level` support (tested with Pillow 10.2 and libheif 1.23.2). The installed Sharp can encode WebP but lacks an HEVC decoder. The utility uses Pillow for color conversion, orientation, EXIF inspection and encoding, plus a temporary lossless PNG for HEIC. These are local preparation tools only.

1. Keep originals in an external directory. Inspect the framing and EXIF before choosing. From the repository root use a unique, descriptive ID for each new picture.

   ```sh
   python3 scripts/gallery.py ../gallery-source/IMG_7313.JPG.jpeg wave --quality 83
   python3 scripts/gallery.py ../gallery-source/IMG_6378.HEIC balance --quality 81 --edge 1600
   ```

   These examples reproduce existing IDs, so the script refuses them while their files exist. Use a fresh ID to replace an image. For this batch, balance, boulders and trail use 1600 px for dense foliage or rock texture. Other long edges cap at 1920. Thumbnails are 368 and 768 px **wide**, quality four below the table value. The script converts tagged inputs to sRGB, assumes sRGB for untagged RGB, strips metadata and rejects sources narrower than 768 px. Check orientation visually. Some older libheif tools may omit the original date in PNG output.
2. Add the printed ID and dimensions to `src/data/gallery.ts`, plus alt text, an ISO publication batch date, and a verified ISO capture timestamp including its offset if available. Omit uncertain capture dates. The stable descending sort uses the batch date as a fallback key, preserving array order for ties. Never use file numbers, upload time or modification time. All items in this batch have distinct timestamps.
3. Set `rows` to mobile and desktop tile heights in hundredths of the grid width. Start near [50, 33] for square subjects and [75, 47] for portraits. CSS Grid fills the next available position in DOM order. Check both grids after sorting, balancing the last row and adjusting optional CSS `focus` for important details. Only thumbnails use cover cropping.
4. Build and run the browser tests below with the existing external Playwright setup. Review both thumbnail candidates and the large image. Update count assertions for a different collection size. Remove superseded variants only after checking references.

   ```sh
   npm run build
   CHROME_PATH=/usr/bin/google-chrome node tests/gallery.cjs
   CHROME_PATH=/usr/bin/google-chrome node tests/widths.cjs
   ```

## Rendering and transfer

`Gallery.astro` renders two `GalleryGrid.astro` instances at #gallery, two columns below 768 px and three above. Closed native details and lazy images defer the second grid in Chrome with scripts enabled. Without scripts, open the native disclosure and follow direct WebP links. Browsers may disable lazy loading without JavaScript. The enhanced button moves focus to the first new photo and back on collapse. The native modal uses one contained image at a time, wraps on arrows, buttons or touch swipe, and returns focus on close. No Swiper state is shared.

Selected originals total 31,355,492 bytes. Public WebPs total 7,055,912 bytes (428,560 small, 1,509,584 large thumbnails, 5,117,768 lightbox). Removed unused production g2–g6 and m-g1–m-g5 PNGs. Keep g1.png for structured data and leave legacy backups intact.

Cold Chrome 158, local static builds with the test server, reduced motion, third parties stubbed, no gzip. Browser transfer bytes include Resource Timing overhead. Photo counts and bytes are cumulative within the gallery, excluding title and sticker.

| Profile | Initial page bytes | Photos before scrolling | Photos in view | Expanded |
|---|---:|---:|---:|---:|
| 390×844 DPR 2 baseline | 1,051,532 | 2 / 56,664 | 4 / 139,694 | 6 / 201,596 |
| 390×844 DPR 2 revised | 1,065,483 | 2 / 66,728 | 6 / 185,760 | 15 / 433,060 |
| 1440×960 DPR 1 baseline | 1,015,098 | 0 | 4 / 155,478 | unavailable |
| 1440×960 DPR 1 revised | 1,018,985 | 0 | 6 / 185,760 | 15 / 433,060 |

No originals or unopened lightbox photos requested. Opening wave added one request (140,078 bytes), then balance added one (748,930 bytes). The profiles both used 368w. Higher pixel densities can select 768w and transfer more. Compiled CSS fell by 1,381 bytes, inline gallery JS grew by 1,395 bytes and external JS was unchanged. No additional unexpected layout shifts were observed after navigation. These single runs describe local Chrome behavior only.
