# First cold navigation requests

Capture order follows the Lighthouse network audit. Times are rounded request start and end in ms relative to navigation. Local paths omit the loopback origin. Transferred bytes include headers. These traces describe individual visits, not the median.

## baseline-mobile

Lighthouse flagged `/css2` and `/_astro/index.BF2Gc87L.css` as render blocking. The LCP phases were timeToFirstByte 104 ms, resourceLoadDelay 68 ms, resourceLoadDuration 1012 ms, elementRenderDelay 940 ms.

| Resource | Priority | Start | End | Bytes |
|---|---|---:|---:|---:|
| `/` | VeryHigh | 2 | 125 | 11996 |
| `fonts.googleapis.com/css2` | VeryHigh | 164 | 928 | 1059 |
| `/_astro/index.BF2Gc87L.css` | VeryHigh | 179 | 377 | 14115 |
| `/img/srngengelogoo.png` | High | 180 | 1279 | 112796 |
| `/img/aboutus.png` | Medium | 180 | 986 | 49469 |
| `/img/Gallery.png` | Medium | 181 | 1101 | 54767 |
| `/img/packages.png` | Medium | 462 | 1150 | 55311 |
| `/img/review.png` | Medium | 600 | 875 | 14676 |
| `/img/contact.png` | Low | 875 | 1423 | 50745 |
| `/img/herotext1.png` | High | 182 | 1183 | 100355 |
| `/_astro/Hero.astro_astro_type_script_index_0_lang.aSCzmI7S.js` | High | 183 | 339 | 5083 |
| `/_astro/About.astro_astro_type_script_index_0_lang.B77fGAbF.js` | High | 184 | 302 | 561 |
| `/img/stiker/bintanglaut.png` | Low | 986 | 1261 | 20512 |
| `/img/title/PNGGALLERY.png` | Low | 1101 | 3913 | 228744 |
| `/img/title/PNGPACKAGES.png` | Low | 1150 | 4495 | 276585 |
| `/_astro/Packages.astro_astro_type_script_index_0_lang.CAlW_vJE.js` | High | 184 | 319 | 2479 |
| `/img/title/PNGREVIEW.png` | Low | 1183 | 4987 | 319358 |
| `/img/usersvgg.png` | Low | 1262 | 1470 | 10408 |
| `/_astro/Reviews.astro_astro_type_script_index_0_lang.ZWEJ2DK_.js` | High | 185 | 418 | 1966 |
| `/_astro/navigation.BwnhdAJf.js` | High | 307 | 600 | 22105 |
| `/_astro/pagination.CMjFvYbA.js` | High | 308 | 462 | 2997 |
| `/img/hero1.png` | High | 1276 | 7237 | 871571 |
| `fonts.gstatic.com/s/poppins/v24/pxiEyp8kv8JHgFVrJJfecg.woff2` | VeryHigh | 1352 | 1707 | 7911 |
| `fonts.gstatic.com/s/poppins/v24/pxiByp8kv8JHgFVrLCz7Z1xlFQ.woff2` | VeryHigh | 1353 | 1599 | 7843 |
| `fonts.gstatic.com/s/poppins/v24/pxiByp8kv8JHgFVrLDD4Z1xlFQ.woff2` | VeryHigh | 1353 | 1622 | 7851 |
| `fonts.gstatic.com/s/poppins/v24/pxiByp8kv8JHgFVrLGT9Z1xlFQ.woff2` | VeryHigh | 1354 | 1607 | 7775 |
| `fonts.gstatic.com/s/poppins/v24/pxiByp8kv8JHgFVrLEj6Z1xlFQ.woff2` | VeryHigh | 1354 | 1744 | 8027 |
| `/img/stiker/stikerkelapa.png` | High | 1364 | 6452 | 499332 |
| `/img/stiker/stikerbintang2.png` | Low | 1470 | 1905 | 24203 |
| `/img/stiker/stikerbintang.png` | Low | 1906 | 2307 | 23375 |
| `/img/title/judulaboutus.png` | Low | 2307 | 4015 | 134485 |
| `/img/aboutus/aboutus1.png` | Low | 3913 | 4618 | 53144 |
| `/img/aboutus/aboutus3.png` | Low | 4015 | 4759 | 57234 |
| `/img/aboutus/aboutus4.png` | Low | 4496 | 5426 | 81194 |
| `/img/stiker/stikerburung.png` | Low | 4618 | 5055 | 30090 |
| `/img/gallery/g1.png` | Low | 4759 | 5816 | 106126 |
| `/img/mobile/m-g2.png` | Low | 4988 | 6612 | 232170 |
| `fonts.gstatic.com/s/poppins/v24/pxiEyp8kv8JHgFVrJJbecmNE.woff2` | VeryHigh | 2063 | 2700 | 39692 |
| `/img/srngengelogoo.png` | High | 7304 | 7306 | 0 |

## baseline-desktop

Lighthouse flagged `/css2` and `/_astro/index.BF2Gc87L.css` as render blocking. The LCP phases were timeToFirstByte 44 ms, resourceLoadDelay 17 ms, resourceLoadDuration 403 ms, elementRenderDelay 1144 ms.

| Resource | Priority | Start | End | Bytes |
|---|---|---:|---:|---:|
| `/` | VeryHigh | 2 | 56 | 11996 |
| `fonts.googleapis.com/css2` | VeryHigh | 58 | 329 | 711 |
| `/_astro/index.BF2Gc87L.css` | VeryHigh | 59 | 140 | 14115 |
| `/img/srngengelogoo.png` | High | 59 | 496 | 112796 |
| `/img/aboutus.png` | High | 59 | 383 | 49469 |
| `/img/Gallery.png` | High | 60 | 433 | 54767 |
| `/img/packages.png` | High | 178 | 451 | 55311 |
| `/img/review.png` | High | 237 | 348 | 14676 |
| `/img/contact.png` | High | 348 | 569 | 50745 |
| `/img/herotext1.png` | High | 61 | 462 | 100355 |
| `/_astro/Hero.astro_astro_type_script_index_0_lang.aSCzmI7S.js` | High | 62 | 129 | 5083 |
| `/_astro/About.astro_astro_type_script_index_0_lang.B77fGAbF.js` | High | 63 | 112 | 561 |
| `/img/stiker/bintanglaut.png` | Low | 383 | 491 | 20512 |
| `/img/title/PNGGALLERY.png` | Low | 434 | 1539 | 228744 |
| `/img/title/PNGPACKAGES.png` | Low | 452 | 1786 | 276585 |
| `/_astro/Packages.astro_astro_type_script_index_0_lang.CAlW_vJE.js` | High | 64 | 120 | 2479 |
| `/img/title/PNGREVIEW.png` | Low | 463 | 1969 | 319358 |
| `/img/usersvgg.png` | Low | 497 | 585 | 10408 |
| `/_astro/Reviews.astro_astro_type_script_index_0_lang.ZWEJ2DK_.js` | High | 65 | 160 | 1966 |
| `/_astro/navigation.BwnhdAJf.js` | High | 114 | 236 | 22105 |
| `/_astro/pagination.CMjFvYbA.js` | High | 115 | 178 | 2997 |
| `/img/hero1.png` | High | 479 | 2708 | 871571 |
| `fonts.gstatic.com/s/poppins/v24/pxiByp8kv8JHgFVrLCz7Z1xlFQ.woff2` | VeryHigh | 484 | 663 | 7843 |
| `fonts.gstatic.com/s/poppins/v24/pxiEyp8kv8JHgFVrJJfecg.woff2` | VeryHigh | 485 | 714 | 7911 |
| `fonts.gstatic.com/s/poppins/v24/pxiByp8kv8JHgFVrLDD4Z1xlFQ.woff2` | VeryHigh | 485 | 713 | 7851 |
| `fonts.gstatic.com/s/poppins/v24/pxiByp8kv8JHgFVrLGT9Z1xlFQ.woff2` | VeryHigh | 486 | 711 | 7775 |
| `fonts.gstatic.com/s/poppins/v24/pxiByp8kv8JHgFVrLEj6Z1xlFQ.woff2` | VeryHigh | 486 | 722 | 8027 |
| `/img/stiker/stikerburung.png` | High | 570 | 783 | 30090 |
| `/img/stiker/stikerkelapa.png` | Low | 585 | 2397 | 499332 |
| `/img/stiker/stikerbintang2.png` | Low | 784 | 950 | 24203 |
| `/img/stiker/stikerbintang.png` | Low | 950 | 1102 | 23375 |
| `/img/title/judulaboutus.png` | Low | 1103 | 1792 | 134485 |
| `/img/aboutus/aboutus1.png` | Low | 1539 | 1819 | 53144 |
| `/img/aboutus/aboutus3.png` | Low | 1787 | 2069 | 57234 |
| `/img/aboutus/aboutus4.png` | Low | 1792 | 2145 | 81194 |
| `/img/aboutus/aboutus2.png` | Low | 1819 | 2118 | 63662 |
| `fonts.gstatic.com/s/poppins/v24/pxiEyp8kv8JHgFVrJJbecmNE.woff2` | VeryHigh | 755 | 1309 | 39692 |
| `/img/srngengelogoo.png` | High | 2715 | 2716 | 0 |

## final-mobile

Lighthouse flagged `/_astro/index.QIhEmpSu.css` as render blocking. The LCP phases were timeToFirstByte 104 ms, resourceLoadDelay 116 ms, resourceLoadDuration 387 ms, elementRenderDelay 1134 ms.

| Resource | Priority | Start | End | Bytes |
|---|---|---:|---:|---:|
| `/` | VeryHigh | 2 | 131 | 13860 |
| `/_astro/index.QIhEmpSu.css` | VeryHigh | 225 | 401 | 11443 |
| `/_astro/srngengelogoo.B6tO6wp5_cBguN.webp` | High | 226 | 445 | 19705 |
| `/_astro/hero1.4nwXPEeg_1d5t2A.webp` | High | 343 | 1604 | 353518 |
| `/_astro/herotext1.D1Hzg9st_ZzkLcy.webp` | High | 227 | 605 | 60823 |
| `/_astro/About.astro_astro_type_script_index_0_lang.B77fGAbF.js` | High | 228 | 343 | 561 |
| `/_astro/Packages.astro_astro_type_script_index_0_lang.CAlW_vJE.js` | High | 229 | 359 | 2479 |
| `/_astro/Reviews.astro_astro_type_script_index_0_lang.ZWEJ2DK_.js` | High | 229 | 363 | 1966 |
| `/fonts/poppins-v24-latin-400.woff2` | VeryHigh | 1011 | 1368 | 8072 |
| `/fonts/poppins-v24-latin-700.woff2` | VeryHigh | 1012 | 1382 | 8004 |
| `/fonts/poppins-v24-latin-800.woff2` | VeryHigh | 1012 | 1467 | 8012 |
| `/fonts/poppins-v24-latin-500.woff2` | VeryHigh | 1012 | 1546 | 7936 |
| `/fonts/poppins-v24-latin-600.woff2` | VeryHigh | 1013 | 1557 | 8188 |
| `/_astro/stikerkelapa.C6D9n21m_Z1NiDjk.webp` | High | 994 | 1608 | 62543 |
| `/_astro/stikerbintang2.D3W-Hdcf_1C0K3K.webp` | Low | 994 | 1195 | 8528 |
| `/_astro/stikerbintang.DqeL2jK3_1xikCQ.webp` | Low | 995 | 1180 | 7036 |
| `/_astro/judulaboutus.DYHzPR4z_1c5YIA.webp` | Low | 997 | 1525 | 47229 |
| `/_astro/aboutus1.BsdcsYs7_Z1aP8I3.webp` | Low | 998 | 1296 | 20545 |
| `/_astro/aboutus3.LUlfDDsy_wcEoU.webp` | Low | 1546 | 1725 | 21813 |
| `/_astro/aboutus4.oqvHWXj-_1RTD0Y.webp` | Low | 1558 | 1795 | 51251 |
| `/_astro/navigation.BwnhdAJf.js` | High | 1022 | 1646 | 22105 |
| `/_astro/pagination.CMjFvYbA.js` | High | 1023 | 1637 | 2997 |
| `/_astro/stikerburung.BjGhlqt7_Z1Jhguc.webp` | Low | 2059 | 2287 | 14209 |
| `/_astro/bintanglaut.DfBf3eSA_Z2fHe2a.webp` | Low | 2060 | 2284 | 13421 |
| `/_astro/PNGGALLERY.BEBqHWcL_ZaC4zQ.webp` | Low | 2061 | 2351 | 25513 |
| `/_astro/g1.dA4Q3SsZ_Z2tAIrH.webp` | Low | 2061 | 2310 | 15591 |
| `/_astro/m-g2.DF5qVYIJ_2qEA84.webp` | Low | 2062 | 2383 | 40851 |
| `/_astro/srngengelogoo.B6tO6wp5_A5Xu3.png` | High | 2880 | 2995 | 6501 |

## final-desktop

Lighthouse flagged `/_astro/index.QIhEmpSu.css` as render blocking. The LCP phases were timeToFirstByte 44 ms, elementRenderDelay 1721 ms.

| Resource | Priority | Start | End | Bytes |
|---|---|---:|---:|---:|
| `/` | VeryHigh | 2 | 60 | 13860 |
| `/_astro/index.QIhEmpSu.css` | VeryHigh | 56 | 129 | 11443 |
| `/_astro/srngengelogoo.B6tO6wp5_2cp2Ve.webp` | High | 57 | 137 | 10641 |
| `/_astro/hero1.4nwXPEeg_1d5t2A.webp` | High | 65 | 611 | 353518 |
| `/_astro/herotext1.D1Hzg9st_Zq0O6t.webp` | High | 58 | 243 | 63497 |
| `/_astro/About.astro_astro_type_script_index_0_lang.B77fGAbF.js` | High | 58 | 106 | 561 |
| `/_astro/Packages.astro_astro_type_script_index_0_lang.CAlW_vJE.js` | High | 71 | 123 | 2479 |
| `/_astro/Reviews.astro_astro_type_script_index_0_lang.ZWEJ2DK_.js` | High | 72 | 154 | 1966 |
| `/_astro/navigation.BwnhdAJf.js` | High | 109 | 217 | 22105 |
| `/_astro/pagination.CMjFvYbA.js` | High | 109 | 179 | 2997 |
| `/fonts/poppins-v24-latin-700.woff2` | VeryHigh | 455 | 554 | 8004 |
| `/fonts/poppins-v24-latin-400.woff2` | VeryHigh | 456 | 582 | 8072 |
| `/fonts/poppins-v24-latin-800.woff2` | VeryHigh | 457 | 585 | 8012 |
| `/fonts/poppins-v24-latin-500.woff2` | VeryHigh | 458 | 587 | 7936 |
| `/fonts/poppins-v24-latin-600.woff2` | VeryHigh | 459 | 590 | 8188 |
| `/_astro/aboutus.CUwDU9jl_Z2eQOsM.webp` | High | 438 | 497 | 4862 |
| `/_astro/Gallery.BZoeSe5d_25NaQL.webp` | High | 438 | 508 | 5638 |
| `/_astro/packages.nNu-dIHl_NWWt4.webp` | High | 439 | 510 | 4852 |
| `/_astro/review.BUBAzKI9_Z21pw8a.webp` | High | 440 | 512 | 5096 |
| `/_astro/contact.vw88jycB_1k3dsV.webp` | High | 441 | 513 | 4518 |
| `/_astro/stikerburung.BjGhlqt7_Z1Jhguc.webp` | High | 509 | 615 | 14209 |
| `/_astro/stikerkelapa.C6D9n21m_1zVA3t.webp` | Low | 583 | 677 | 22797 |
| `/_astro/stikerbintang2.D3W-Hdcf_Z26zqpE.webp` | Low | 586 | 641 | 3704 |
| `/_astro/stikerbintang.DqeL2jK3_ZvOQCj.webp` | Low | 589 | 644 | 3000 |
| `/_astro/judulaboutus.DYHzPR4z_Z9fzp2.webp` | Low | 592 | 801 | 65611 |
| `/_astro/aboutus1.BsdcsYs7_Z1aP8I3.webp` | Low | 612 | 720 | 20545 |
| `/_astro/aboutus3.LUlfDDsy_wcEoU.webp` | Low | 616 | 730 | 21813 |
| `/_astro/aboutus4.oqvHWXj-_1RTD0Y.webp` | Low | 642 | 811 | 51251 |
| `/_astro/aboutus2.Bklvlvld_Z2vtjGK.webp` | Low | 645 | 781 | 31207 |
| `/_astro/bintanglaut.DfBf3eSA_Z2fHe2a.webp` | Low | 804 | 871 | 13421 |
| `/_astro/PNGGALLERY.BEBqHWcL_ZaC4zQ.webp` | Low | 805 | 884 | 25513 |
| `/_astro/srngengelogoo.B6tO6wp5_A5Xu3.png` | High | 931 | 982 | 6501 |
