# GSC opportunity analysis: kaiteki.my (Dec 2026 – Mar 2027 planning)

Property `sc-domain:kaiteki.my`, search type WEB, pulled 2026-12-05 via the GSC API (data_state "all"). Every figure below comes from these pulls:

- **Page-level monthly** (dimension `page`, no filter, all rows, segmented locally by URL): Aug 1–31, Sep 1–30, Oct 1–31, Nov 1–30 2026. Nov kaiteki.my total (excl. blog.kaiteki.my) = **5,272**, matching the planning baseline.
- **Query+page** (dimensions `query,page`, filter page notContains `blog.kaiteki.my`, all 24,778 rows, no truncation): **2026-11-06 → 2026-12-03** (28 days) for striking distance, low-CTR and cannibalisation; and Nov 1–30 (24,199 rows) for the locale tables.
- **Query-level** (dimension `query`, same filter): Oct 1–31 and Nov 1–30, for query decay.

**Caveats**
- Query-level data covers only **1,969 of the 5,272** Nov clicks (37%). The other ~63% sit in anonymised / rare queries that GSC never returns at query level, so query-based opportunity sums understate the real total. (A device- or date-grouped pull with a page filter also returns ~1,969, so those were not used for totals; page-grouped rows were.)
- Jump-link URLs (`…/alma-titanium-lifting#how-many-sessions` etc.) are reported by GSC as separate pages. In the query+page tables they are collapsed into the base URL (clicks summed; impressions/position taken from the base-URL row, else the largest fragment row) so a query is not counted 4–6 times.
- "Est. gain @pos3" = impressions × 10% − current clicks over the 28-day window (≈ one month). "@pos5" uses 6%. These are ceilings for planning, not forecasts. Gains are deduplicated per query (best-ranked-by-impressions page only).
- Query `4d` (2,836 impr → /ms/technology/fotona-sp-dynamis) is excluded from opportunities: in Malaysia "4D" is overwhelmingly the lottery, not the Fotona 4D laser.


## Key findings

1. **Growth source.** kaiteki.my (excl. blog subdomain) clicks: Sep 2,504 → Oct 3,382 → Nov 5,272. The Oct→Nov +1,890 splits into EN /blog +686, /zh/ pages +619, /ms/ pages +481, and all other EN pages +104.
2. **Migration vs real growth.** blog.kaiteki.my fell from 471 clicks (Aug) and 369 (Sep) to 7 (Nov). The same legacy slugs earned 1,277 clicks on kaiteki.my in Nov, roughly 2.7× what the subdomain earned in Aug. New (non-legacy) /blog slugs added 455. So only ~470/month of the Nov total is "moved" traffic. The rest is real uplift from the migration (authority consolidation), plus new posts and the zh/ms launch.
3. **English money pages are not growing.** EN /treatments 233 → 230 → 211, EN /concerns 121 → 124 → 133, EN /locations 641 → 644 → 522 (Sep→Oct→Nov), while their impressions grew. Growth so far comes from the blog and the new locales, not the commercial pages.
4. **CTR is the constraint.** Non-brand query+page rows at pos 2–3.9 get 1.8% CTR, and several pos-1 rows get 0 clicks (likely AI Overview citations). The benchmark curve overstates gains by ~5×: 9,314 non-brand clicks/month @pos3 benchmark vs ~1,481 at the site’s own CTR. Use the benchmark only to rank opportunities.
5. **Blind spot.** Only 1,969 of 5,272 Nov clicks (37%) are visible at query level. The rest are anonymised or long-tail queries.

---
## 1. Where the growth came from

### 1a. Monthly clicks/impressions by section (page-level, all locales folded into their section)

| Segment | Sep clicks | Sep impr | Oct clicks | Oct impr | Nov clicks | Nov impr | Oct→Nov Δclicks |
|---|---|---|---|---|---|---|---|
| /blog | 125 | 13,946 | 875 | 104,118 | 1,734 | 232,817 | +859 |
| /technology | 384 | 24,576 | 385 | 28,043 | 796 | 54,428 | +411 |
| /locations | 641 | 46,951 | 653 | 49,990 | 661 | 58,572 | +8 |
| /concerns | 121 | 32,271 | 155 | 33,953 | 463 | 80,803 | +308 |
| /treatments | 233 | 37,455 | 255 | 44,979 | 449 | 70,318 | +194 |
| homepage | 445 | 15,651 | 403 | 12,835 | 426 | 13,802 | +23 |
| other | 213 | 9,572 | 257 | 12,369 | 304 | 20,328 | +47 |
| legacy .php/.html URLs | 162 | 3,750 | 221 | 4,054 | 246 | 5,301 | +25 |
| legacy .php/.html URLs (www host) | 146 | 7,564 | 131 | 6,021 | 139 | 6,727 | +8 |
| homepage (www host) | 19 | 1,569 | 36 | 1,425 | 42 | 1,677 | +6 |
| other (www host) | 15 | 587 | 11 | 526 | 11 | 653 | +0 |
| LEGACY blog.kaiteki.my | 369 | 98,103 | 147 | 57,401 | 7 | 3,665 | -140 |
| /blog (www host) | 0 | 0 | 0 | 0 | 1 | 1 | +1 |
| /treatments (www host) | 0 | 1 | 0 | 0 | 0 | 0 | +0 |
| **kaiteki.my total (excl. blog subdomain)** | 2,504 | 193,893 | 3,382 | 298,313 | 5,272 | 545,427 | +1,890 |
| All hosts | 2,873 | | 3,529 | | 5,279 | | |

"legacy .php/.html URLs" are old-site URLs (e.g. `/johor.php`, `www.kaiteki.my/petaling-jaya.php`) that already 301 to `/locations/*` (checked with curl 2026-12-05; the www ones are a 2-hop chain www→non-www .php→/locations). Google still shows the old URLs, so ~385 Nov clicks are credited there. Not lost traffic, but it will migrate to /locations as Google consolidates.

### 1b. Locale split (kaiteki.my + www, excl. blog subdomain)

| Locale (kaiteki.my + www) | Sep clicks | Sep impr | Oct clicks | Oct impr | Nov clicks | Nov impr |
|---|---|---|---|---|---|---|
| en | 2,504 | 193,886 | 3,294 | 291,433 | 4,084 | 433,949 |
| cn | 0 | 7 | 0 | 10 | 0 | 13 |
| zh | 0 | 0 | 54 | 2,339 | 673 | 45,283 |
| ms | 0 | 0 | 34 | 4,531 | 515 | 66,182 |

### 1b-2. Section × locale (kaiteki.my + www folded together, excl. blog subdomain)

| Section x locale | Sep clicks | Oct clicks | Nov clicks | Nov impr | Oct→Nov Δ |
|---|---|---|---|---|---|
| en /blog | 125 | 875 | 1,561 | 221,089 | +686 |
| en /technology | 384 | 368 | 542 | 39,668 | +174 |
| en /locations | 641 | 644 | 522 | 43,857 | -122 |
| en homepage | 464 | 439 | 468 | 15,479 | +29 |
| en legacy .php/.html URLs | 308 | 352 | 385 | 12,015 | +33 |
| en other | 228 | 262 | 262 | 14,900 | +0 |
| en /treatments | 233 | 230 | 211 | 49,471 | -19 |
| en /concerns | 121 | 124 | 133 | 37,470 | +9 |
| ms /concerns | 0 | 13 | 150 | 26,252 | +137 |
| ms /locations | 0 | 5 | 112 | 12,130 | +107 |
| ms /blog | 0 | 0 | 105 | 6,270 | +105 |
| ms /treatments | 0 | 9 | 69 | 10,577 | +60 |
| ms /technology | 0 | 1 | 53 | 6,756 | +52 |
| ms other | 0 | 6 | 26 | 4,197 | +20 |
| zh /technology | 0 | 16 | 201 | 8,004 | +185 |
| zh /concerns | 0 | 18 | 180 | 17,081 | +162 |
| zh /treatments | 0 | 16 | 169 | 10,270 | +153 |
| zh /blog | 0 | 0 | 69 | 5,459 | +69 |
| zh /locations | 0 | 4 | 27 | 2,585 | +23 |
| zh other | 0 | 0 | 27 | 1,884 | +27 |


**Decomposition of the Oct→Nov +1,890:** EN /blog +686, /zh/ (all sections) +619, /ms/ (all sections) +481, EN non-blog +104 (EN /locations −122, EN /treatments −19, EN /concerns +9, EN /technology +174). Section totals in §1a that look like growth for /concerns and /treatments are almost entirely the new zh/ms pages.


### 1c. Legacy blog subdomain vs migrated /blog

| Month | blog.kaiteki.my clicks | blog.kaiteki.my impr | kaiteki.my/blog clicks (all locales) | of which slugs that existed on legacy blog | of which new (non-legacy) slugs |
|---|---|---|---|---|---|
| Aug | 471 | 134,022 | 57 | 16 | 41 |
| Sep | 369 | 98,103 | 123 | 18 | 105 |
| Oct | 147 | 57,401 | 870 | 673 | 197 |
| Nov | 7 | 3,665 | 1,732 | 1,277 | 455 |

"Slugs that existed on legacy blog" = slug seen with ≥1 impression on blog.kaiteki.my in Aug–Oct 2026, matched to kaiteki.my/blog/<slug>, /zh/blog/<slug> or /ms/blog/<slug>.

Top 25 /blog slugs, Nov clicks on kaiteki.my vs the same slug on blog.kaiteki.my in Aug and Sep:

| Slug | legacy Aug clicks | legacy Sep clicks | kaiteki.my Nov clicks | kaiteki.my Nov impr |
|---|---|---|---|---|
| accutane-malaysia | 56 | 41 | 82 | 5,860 |
| fat-melting-injection | 5 | 2 | 76 | 3,220 |
| sylfirm-x-price-malaysia | 23 | 14 | 74 | 3,189 |
| after-facial-laser-aftercare | 0 | 0 | 70 | 2,742 |
| plinest-before-and-after | 5 | 2 | 58 | 3,641 |
| plenhyage-vs-rejuran | 25 | 13 | 52 | 3,650 |
| darkening-after-laser | 0 | 0 | 52 | 1,536 |
| alma-titanium-lifting | 0 | 0 | 51 | 10,583 |
| fotona-laser-vs-pico-laser | 40 | 29 | 41 | 2,427 |
| plinest-vs-rejuran | 16 | 14 | 40 | 1,425 |
| pico-laser-vs-carbon-laser | 0 | 1 | 38 | 4,704 |
| pro-yellow-laser | 6 | 13 | 35 | 3,800 |
| skin-booster-vs-microneedling | 0 | 0 | 34 | 2,811 |
| keloid-scar-treatment-malaysia | 4 | 8 | 33 | 5,391 |
| belotero-revive | 12 | 8 | 33 | 2,503 |
| pico-laser | 3 | 0 | 32 | 8,465 |
| juvelook-skin-booster | 12 | 7 | 30 | 6,512 |
| plinest-injection-treatment | 3 | 4 | 30 | 2,632 |
| what-does-potenza-rf-microneedling-do | 2 | 2 | 29 | 5,411 |
| melasma-vs-pigmentation | 0 | 0 | 28 | 4,258 |
| oligio-x-malaysia-the-next-gen-rf-lifting-treatment-thats-taking-over | 19 | 13 | 27 | 1,498 |
| pico-laser-side-effects | 1 | 1 | 26 | 2,410 |
| sylfirm-x-before-and-after | 3 | 3 | 24 | 2,433 |
| nasolabial-folds | 0 | 0 | 24 | 3,015 |
| picocare-vs-picosure | 0 | 0 | 20 | 1,357 |

### 1d. Decaying pages (page-level, Oct→Nov, Oct clicks ≥15 and Nov down ≥25%)

| Page | Sep clicks | Oct clicks | Nov clicks | Nov impr | Nov pos |
|---|---|---|---|---|---|
| /locations/cheras | 39 | 58 | 29 | 2,404 | 7.0 |
| /blog/picocare-vs-picosure | 5 | 40 | 20 | 1,308 | 8.6 |
| /treatments/microneedling | 36 | 35 | 16 | 3,302 | 12.7 |
| /locations/kota-kemuning | 54 | 48 | 30 | 2,048 | 8.8 |
| /treatments/exosome-therapy | 65 | 56 | 39 | 4,862 | 8.5 |
| /locations/pelangi-johor-bahru | 50 | 55 | 38 | 4,740 | 22.9 |
| /blog/wegovy-vs-mounjaro | 6 | 21 | 7 | 479 | 6.7 |
| www:/mont-kiara.php | 51 | 37 | 25 | 1,571 | 5.2 |
| /technology/m22-ipl | 26 | 22 | 15 | 537 | 5.6 |
| /blog/skin-tag-removal-malaysia | 0 | 19 | 13 | 2,710 | 8.0 |
| /blog/ultherapy-vs-hifu-difference-which-suits-you | 12 | 16 | 12 | 2,077 | 8.0 |
| /technology/dermav | 24 | 16 | 12 | 404 | 16.4 |

Pages losing clicks Sep→Nov (Sep clicks ≥20, Nov ≤ 75% of Sep):

| Page | Aug clicks | Sep clicks | Oct clicks | Nov clicks |
|---|---|---|---|---|
| /our-story | 35 | 62 | 35 | 29 |
| /treatments/exosome-therapy | 41 | 65 | 56 | 39 |
| www:/mont-kiara.php | 67 | 51 | 37 | 25 |
| /locations/kota-kemuning | 58 | 54 | 48 | 30 |
| /locations/bukit-jalil | 57 | 50 | 34 | 30 |
| /treatments/microneedling | 43 | 36 | 35 | 16 |
| /technology/dermav | 14 | 24 | 16 | 12 |
| /technology/m22-ipl | 6 | 26 | 22 | 15 |
| /technology/coolsculpting | 12 | 21 | 11 | 10 |
| /locations/cheras | 33 | 39 | 58 | 29 |

### 1e. Decaying queries (query-level, Oct→Nov, Oct clicks ≥10, Nov down ≥30%)

| Query | Oct clicks | Oct pos | Nov clicks | Nov impr | Nov pos |
|---|---|---|---|---|---|
| kaiteki clinic jb | 58 | 5.2 | 32 | 2,075 | 4.9 |
| kaiteki clinic kota kemuning | 18 | 6.1 | 7 | 430 | 4.6 |
| exosome | 10 | 4.7 | 1 | 1,156 | 5.4 |
| rf microneedling | 10 | 2.8 | 1 | 579 | 5.2 |
| exosome therapy | 16 | 2.4 | 10 | 703 | 3.1 |
| aesthetic clinic jb | 13 | 9.4 | 8 | 571 | 13.1 |
| kaiteki malaysia | 11 | 1.5 | 6 | 179 | 1.5 |
| kaiteki skin aesthetic clinic \|\| southkey, johor bahru reviews | 10 | 5.3 | 5 | 312 | 5.2 |
| kaiteki clinic price list | 12 | 3.8 | 8 | 387 | 3.3 |

---
## 2. Striking distance (2026-11-06 → 2026-12-03)

Query+page rows at avg position 4–20 with ≥100 impressions: 440 rows (after fragment collapse), 372 unique queries once each query is assigned to its highest-impression page. Sum of est. gain @pos3 across unique queries = **9,581** clicks/month; @pos5 = **5,604**.

### Reality check: this site's own CTR by position (non-brand, 28d, query+page rows with ≥100 impressions)

| Avg position | Rows | Impr | Clicks | CTR |
|---|---|---|---|---|
| 1-1.9 | 3 | 2,001 | 2 | 0.10% |
| 2-2.9 | 13 | 3,054 | 94 | 3.08% |
| 3-3.9 | 19 | 4,888 | 51 | 1.04% |
| 4-4.9 | 30 | 8,487 | 61 | 0.72% |
| 5-5.9 | 37 | 12,693 | 45 | 0.35% |
| 6-7.9 | 88 | 21,320 | 113 | 0.53% |
| 8-10.9 | 132 | 41,531 | 106 | 0.26% |
| 11-20 | 124 | 27,544 | 35 | 0.13% |
| >20 | 81 | 13,487 | 6 | 0.04% |

The site's observed CTR is far below the benchmark curve (10% at pos 3): non-brand rows at pos 2–3.9 convert at **1.8%** combined (145 clicks / 7,942 impr). Several pos-1 rows have zero clicks (e.g. "dark circles treatment" → /concerns/dark-eye-circles, 974 impr, pos 1.5, 0 clicks; "remedies for dark circles", 856 impr, pos 1.0, 0 clicks), the pattern of AI Overview citations or other SERP features counted at top position. So the benchmark gains below are ceilings. A calibrated column uses 1.83% (the site's own pos 2–3.9 CTR): sum across unique striking-distance queries = **1,515** clicks/month.

### 2a. All striking-distance queries, ranked by est. gain @pos3

| # | Query | Page | Impr | Clicks | CTR | Pos | Gain @pos3 | Gain @pos5 | Gain @site-CTR 1.83% | Cluster |
|---|---|---|---|---|---|---|---|---|---|---|
| 1 | rejuran healer | /blog/rejuran-healer | 3,966 | 4 | 0.1% | 5.4 | 393 | 234 | 69 | Skin boosters (Rejuran/PN/Profhilo/Juvelook/exosome) |
| 2 | accutane | /blog/accutane-malaysia | 2,234 | 4 | 0.2% | 8.4 | 219 | 130 | 37 | Acne / acne scars |
| 3 | hifu treatment | /blog/hifu | 1,904 | 0 | 0.0% | 13.3 | 190 | 114 | 35 | HIFU / Ultherapy / energy lifting & V-face |
| 4 | pico laser | /blog/pico-laser | 1,536 | 1 | 0.1% | 13.8 | 153 | 91 | 27 | Pico laser |
| 5 | jeragat | /ms/blog/melasma-vs-pigmentation | 1,441 | 0 | 0.0% | 9.9 | 144 | 86 | 26 | Melasma / pigmentation |
| 6 | titanium lifting | /blog/alma-titanium-lifting | 1,458 | 8 | 0.5% | 9.9 | 138 | 79 | 19 | HIFU / Ultherapy / energy lifting & V-face |
| 7 | 法令纹 | /zh/blog/nasolabial-folds | 1,126 | 2 | 0.2% | 6.3 | 111 | 66 | 19 | Fillers / botox |
| 8 | kaiteki | /products | 1,185 | 8 | 0.7% | 4.3 | 110 | 63 | 14 | Brand (Kaiteki) |
| 9 | pico laser treatment | /blog/pico-laser | 1,155 | 6 | 0.5% | 9.2 | 110 | 63 | 15 | Pico laser |
| 10 | profhilo before and after | /blog/profhilo-before-and-after | 1,082 | 3 | 0.3% | 9.8 | 105 | 62 | 17 | Skin boosters (Rejuran/PN/Profhilo/Juvelook/exosome) |
| 11 | exosome | /treatments/exosome-therapy | 1,054 | 0 | 0.0% | 5.8 | 105 | 63 | 19 | Skin boosters (Rejuran/PN/Profhilo/Juvelook/exosome) |
| 12 | onda | /technology/onda-coolwaves | 990 | 10 | 1.0% | 6.4 | 89 | 49 | 8 | Body slimming / fat |
| 13 | pico laser malaysia | /treatments/pico-laser | 807 | 0 | 0.0% | 4.2 | 81 | 48 | 15 | Pico laser |
| 14 | hair loss treatment | /blog/hair-loss-treatment-malaysia-options-how-to-choose | 797 | 0 | 0.0% | 10.8 | 80 | 48 | 15 | Hair loss |
| 15 | profhilo | /blog/profhilo | 780 | 2 | 0.3% | 10.3 | 76 | 45 | 12 | Skin boosters (Rejuran/PN/Profhilo/Juvelook/exosome) |
| 16 | skin tag removal | /concerns/skin-tags-moles | 754 | 0 | 0.0% | 8.7 | 75 | 45 | 14 | Skin tags / moles / warts |
| 17 | v shape face | /blog/how-to-get-v-shape-face | 747 | 0 | 0.0% | 6.4 | 75 | 45 | 14 | HIFU / Ultherapy / energy lifting & V-face |
| 18 | sylfirm x before and after | /blog/sylfirm-x-before-and-after | 753 | 3 | 0.4% | 8.8 | 72 | 42 | 11 | RF microneedling (Potenza/Sylfirm) |
| 19 | nose thread lift | /blog/nose-thread-lift | 707 | 0 | 0.0% | 4.5 | 71 | 42 | 13 | Thread lift |
| 20 | deusaderm | /blog/deusaderm | 755 | 6 | 0.8% | 5.3 | 70 | 39 | 8 | Skin boosters (Rejuran/PN/Profhilo/Juvelook/exosome) |
| 21 | plenhyage | /blog/plenhyage-vs-rejuran | 765 | 8 | 1.0% | 4.1 | 68 | 38 | 6 | Skin boosters (Rejuran/PN/Profhilo/Juvelook/exosome) |
| 22 | causes of stretch marks | /blog/stretch-mark | 675 | 0 | 0.0% | 9.3 | 68 | 40 | 12 | Stretch marks |
| 23 | facial treatment | /treatments/facial-treatments | 675 | 0 | 0.0% | 10.3 | 68 | 40 | 12 | Facials / peels |
| 24 | plinest | /blog/plinest-before-and-after | 650 | 3 | 0.5% | 7.4 | 62 | 36 | 9 | Skin boosters (Rejuran/PN/Profhilo/Juvelook/exosome) |
| 25 | rejuran hb | /blog/rejuran-hb-the-skin-booster-for-sensitive-and-dry-skin | 639 | 2 | 0.3% | 5.7 | 62 | 36 | 10 | Skin boosters (Rejuran/PN/Profhilo/Juvelook/exosome) |
| 26 | juvelook | /blog/juvelook-skin-booster | 626 | 4 | 0.6% | 6.3 | 59 | 34 | 7 | Skin boosters (Rejuran/PN/Profhilo/Juvelook/exosome) |
| 27 | potenza | /blog/what-does-potenza-rf-microneedling-do | 597 | 2 | 0.3% | 8.5 | 58 | 34 | 9 | RF microneedling (Potenza/Sylfirm) |
| 28 | ellanse | /technology/ellanse | 535 | 1 | 0.2% | 6.5 | 52 | 31 | 9 | Collagen stimulators (Sculptra/Ellanse/Radiesse) |
| 29 | skin booster injection | /treatments/skin-booster | 516 | 0 | 0.0% | 9.7 | 52 | 31 | 9 | Skin boosters (Rejuran/PN/Profhilo/Juvelook/exosome) |
| 30 | fotona laser before and after | /blog/fotona-laser-before-and-after | 522 | 1 | 0.2% | 9.4 | 51 | 30 | 9 | Lasers misc (Fotona/CO2/M22/IPL/yellow) |
| 31 | stretch marks | /blog/stretch-mark | 507 | 0 | 0.0% | 8.4 | 51 | 30 | 9 | Stretch marks |
| 32 | slimming treatment | /concerns/body-slimming | 507 | 1 | 0.2% | 4.2 | 50 | 29 | 8 | Body slimming / fat |
| 33 | hifu treatment malaysia | /treatments/hifu | 497 | 0 | 0.0% | 10.0 | 50 | 30 | 9 | HIFU / Ultherapy / energy lifting & V-face |
| 34 | potenza treatment | /blog/what-does-potenza-rf-microneedling-do | 494 | 0 | 0.0% | 10.4 | 49 | 30 | 9 | RF microneedling (Potenza/Sylfirm) |
| 35 | onda pro | /technology/onda-coolwaves | 508 | 3 | 0.6% | 6.3 | 48 | 27 | 6 | Body slimming / fat |
| 36 | plinest injection | /blog/plinest-injection-treatment | 511 | 4 | 0.8% | 6.9 | 47 | 27 | 5 | Skin boosters (Rejuran/PN/Profhilo/Juvelook/exosome) |
| 37 | hifu malaysia | /treatments/hifu | 476 | 1 | 0.2% | 10.1 | 47 | 28 | 8 | HIFU / Ultherapy / energy lifting & V-face |
| 38 | pigmentation treatment | /concerns/pigmentation | 476 | 1 | 0.2% | 6.3 | 47 | 28 | 8 | Melasma / pigmentation |
| 39 | ultherapy prime | /blog/ultherapy-prime-vs-ultherapy | 465 | 1 | 0.2% | 14.9 | 46 | 27 | 8 | HIFU / Ultherapy / energy lifting & V-face |
| 40 | dark circle eye | /concerns/dark-eye-circles | 459 | 1 | 0.2% | 8.1 | 45 | 27 | 7 | Dark eye circles |
| 41 | lip filler | /blog/lip-filler-malaysia-types-cost-what-to-expect | 457 | 2 | 0.4% | 5.9 | 44 | 25 | 6 | Fillers / botox |
| 42 | potenza microneedling | /blog/what-does-potenza-rf-microneedling-do | 489 | 6 | 1.2% | 9.3 | 43 | 23 | 3 | RF microneedling (Potenza/Sylfirm) |
| 43 | aesthetic clinic malaysia | / | 426 | 0 | 0.0% | 16.3 | 43 | 26 | 8 | Generic aesthetic clinic |
| 44 | v shape face treatment | /blog/v-shape-face | 427 | 0 | 0.0% | 12.5 | 43 | 26 | 8 | HIFU / Ultherapy / energy lifting & V-face |
| 45 | yellow laser | /blog/pro-yellow-laser | 440 | 2 | 0.5% | 5.9 | 42 | 24 | 6 | Lasers misc (Fotona/CO2/M22/IPL/yellow) |
| 46 | acne treatment malaysia | /concerns/acne | 416 | 0 | 0.0% | 12.8 | 42 | 25 | 8 | Acne / acne scars |
| 47 | lip filler malaysia | /blog/lip-filler-malaysia-types-cost-what-to-expect | 420 | 1 | 0.2% | 4.9 | 41 | 24 | 7 | Fillers / botox |
| 48 | hydrafacial | /blog/hydrafacial-ultimate-guide-to-clear-glowing-skin | 404 | 0 | 0.0% | 8.3 | 40 | 24 | 7 | Facials / peels |
| 49 | ice pick scars | /blog/ice-pick-scars | 398 | 0 | 0.0% | 6.3 | 40 | 24 | 7 | Acne / acne scars |
| 50 | wrinkles treatment | /concerns/fine-lines-wrinkles | 401 | 1 | 0.2% | 7.1 | 39 | 23 | 6 | Wrinkles / anti-ageing |
| 51 | hifu | /blog/hifu | 388 | 0 | 0.0% | 15.6 | 39 | 23 | 7 | HIFU / Ultherapy / energy lifting & V-face |
| 52 | skin booster | /blog/skin-booster | 376 | 0 | 0.0% | 16.9 | 38 | 23 | 7 | Skin boosters (Rejuran/PN/Profhilo/Juvelook/exosome) |
| 53 | stretch mark | /blog/stretch-mark | 379 | 0 | 0.0% | 9.1 | 38 | 23 | 7 | Stretch marks |
| 54 | potenza rf microneedling | /blog/what-does-potenza-rf-microneedling-do | 432 | 6 | 1.4% | 7.4 | 37 | 20 | 2 | RF microneedling (Potenza/Sylfirm) |
| 55 | radiesse | /blog/radiesse | 370 | 0 | 0.0% | 11.3 | 37 | 22 | 7 | Collagen stimulators (Sculptra/Ellanse/Radiesse) |
| 56 | skin tag | /concerns/skin-tags-moles | 374 | 0 | 0.0% | 9.4 | 37 | 22 | 7 | Skin tags / moles / warts |
| 57 | dark eye circle treatment | /concerns/dark-eye-circles | 369 | 1 | 0.3% | 16.8 | 36 | 21 | 6 | Dark eye circles |
| 58 | dermapen | /blog/dermapen-vs-rf-microneedling | 357 | 0 | 0.0% | 6.3 | 36 | 21 | 7 | RF microneedling (Potenza/Sylfirm) |
| 59 | pico laser before and after | /blog/pico-laser | 374 | 2 | 0.5% | 8.2 | 35 | 20 | 5 | Pico laser |
| 60 | exosome treatment for hair loss malaysia | /treatments/exosome-therapy | 347 | 0 | 0.0% | 12.1 | 35 | 21 | 6 | Skin boosters (Rejuran/PN/Profhilo/Juvelook/exosome) |
| 61 | tattoo removal malaysia | /concerns/tattoo-removal | 383 | 4 | 1.0% | 10.6 | 34 | 19 | 3 | Tattoo removal |
| 62 | microneedling malaysia | /treatments/microneedling | 346 | 1 | 0.3% | 5.9 | 34 | 20 | 5 | RF microneedling (Potenza/Sylfirm) |
| 63 | skin booster treatment | /treatments/skin-booster | 342 | 0 | 0.0% | 13.8 | 34 | 21 | 6 | Skin boosters (Rejuran/PN/Profhilo/Juvelook/exosome) |
| 64 | skin clinic johor bahru | /locations/southkey-johor-bahru | 336 | 0 | 0.0% | 14.6 | 34 | 20 | 6 | Location / branch |
| 65 | 下颚线 | /zh/concerns/face-contouring | 335 | 0 | 0.0% | 4.8 | 34 | 20 | 6 | HIFU / Ultherapy / energy lifting & V-face |
| 66 | ultherapy | /blog/ultherapy-vs-hifu-difference-which-suits-you | 354 | 2 | 0.6% | 6.9 | 33 | 19 | 4 | HIFU / Ultherapy / energy lifting & V-face |
| 67 | btl | /technology/btl-exilis | 331 | 0 | 0.0% | 9.8 | 33 | 20 | 6 | Body slimming / fat |
| 68 | face lifting treatment | /concerns/face-lifting | 333 | 0 | 0.0% | 10.0 | 33 | 20 | 6 | HIFU / Ultherapy / energy lifting & V-face |
| 69 | pigmentation | /concerns/pigmentation | 334 | 0 | 0.0% | 8.6 | 33 | 20 | 6 | Melasma / pigmentation |
| 70 | picosure laser | /blog/picosure-laser | 334 | 1 | 0.3% | 8.4 | 32 | 19 | 5 | Pico laser |
| 71 | hair transplant | /blog/hair-transplant-everything-you-should-know | 320 | 0 | 0.0% | 10.5 | 32 | 19 | 6 | Hair loss |
| 72 | laser treatment for pigmentation | /concerns/pigmentation | 322 | 0 | 0.0% | 5.2 | 32 | 19 | 6 | Melasma / pigmentation |
| 73 | ultherapy malaysia | /treatments/ultherapy | 321 | 0 | 0.0% | 17.4 | 32 | 19 | 6 | HIFU / Ultherapy / energy lifting & V-face |
| 74 | dark circle treatment | /concerns/dark-eye-circles | 336 | 3 | 0.9% | 6.9 | 31 | 17 | 3 | Dark eye circles |
| 75 | diode laser hair removal | /blog/diode-laser-hair-removal | 338 | 3 | 0.9% | 7.7 | 31 | 17 | 3 | Laser hair removal |
| 76 | profhilo structura | /blog/profhilo-structura | 334 | 2 | 0.6% | 7.1 | 31 | 18 | 4 | Skin boosters (Rejuran/PN/Profhilo/Juvelook/exosome) |
| 77 | v shape treatment | /blog/v-shape-face | 309 | 0 | 0.0% | 16.9 | 31 | 19 | 6 | HIFU / Ultherapy / energy lifting & V-face |
| 78 | m22 laser | /blog/lumenis-m22-laser | 359 | 6 | 1.7% | 10.2 | 30 | 16 | 1 | Lasers misc (Fotona/CO2/M22/IPL/yellow) |
| 79 | rejuran s | /blog/rejuran-i-vs-rejuran-s | 323 | 2 | 0.6% | 4.6 | 30 | 17 | 4 | Skin boosters (Rejuran/PN/Profhilo/Juvelook/exosome) |
| 80 | parut jerawat | /ms/concerns/acne-scars | 299 | 0 | 0.0% | 8.7 | 30 | 18 | 5 | Acne / acne scars |
| 81 | aesthetic clinic petaling jaya | /locations/petaling-jaya | 297 | 1 | 0.3% | 10.6 | 29 | 17 | 4 | Location / branch |
| 82 | keloid treatment | /blog/keloid-scar-treatment-malaysia | 286 | 0 | 0.0% | 9.8 | 29 | 17 | 5 | Acne / acne scars |
| 83 | mesolipolysis | /blog/mesolipolysis | 291 | 0 | 0.0% | 6.0 | 29 | 17 | 5 | Fillers / botox |
| 84 | pico laser treatment side effects | /blog/pico-laser-side-effects | 293 | 0 | 0.0% | 6.5 | 29 | 18 | 5 | Pico laser |
| 85 | 水光针 | /zh/treatments/skin-booster | 290 | 1 | 0.3% | 5.7 | 28 | 16 | 4 | Skin boosters (Rejuran/PN/Profhilo/Juvelook/exosome) |
| 86 | skin booster malaysia | /treatments/skin-booster | 304 | 2 | 0.7% | 4.6 | 28 | 16 | 4 | Skin boosters (Rejuran/PN/Profhilo/Juvelook/exosome) |
| 87 | dark eye circles | /concerns/dark-eye-circles | 277 | 0 | 0.0% | 4.6 | 28 | 17 | 5 | Dark eye circles |
| 88 | face lifting treatment malaysia | /concerns/face-lifting | 278 | 0 | 0.0% | 16.8 | 28 | 17 | 5 | HIFU / Ultherapy / energy lifting & V-face |
| 89 | fat freezing treatment | /technology/coolsculpting | 278 | 0 | 0.0% | 8.8 | 28 | 17 | 5 | Body slimming / fat |
| 90 | pigmentation treatment malaysia | /concerns/pigmentation | 281 | 0 | 0.0% | 10.1 | 28 | 17 | 5 | Melasma / pigmentation |
| 91 | profhilo treatment | /blog/profhilo | 281 | 0 | 0.0% | 17.4 | 28 | 17 | 5 | Skin boosters (Rejuran/PN/Profhilo/Juvelook/exosome) |
| 92 | skin whitening treatment | /blog/skin-brightening-treatment | 280 | 0 | 0.0% | 8.8 | 28 | 17 | 5 | Melasma / pigmentation |
| 93 | tanda lahir | /ms/concerns/birthmark | 281 | 0 | 0.0% | 5.9 | 28 | 17 | 5 | Melasma / pigmentation |
| 94 | aesthetic clinic jb | /locations/southkey-johor-bahru | 323 | 5 | 1.5% | 8.8 | 27 | 14 | 1 | Location / branch |
| 95 | birthmark removal | /blog/birthmark-removal | 281 | 1 | 0.4% | 6.8 | 27 | 16 | 4 | Melasma / pigmentation |
| 96 | yellow laser treatment | /blog/pro-yellow-laser | 288 | 3 | 1.0% | 8.1 | 26 | 14 | 2 | Lasers misc (Fotona/CO2/M22/IPL/yellow) |
| 97 | caha | /technology/radiesse | 282 | 2 | 0.7% | 4.4 | 26 | 15 | 3 | Collagen stimulators (Sculptra/Ellanse/Radiesse) |
| 98 | silk peel facial | /blog/silk-peel-facial | 270 | 1 | 0.4% | 6.5 | 26 | 15 | 4 | Facials / peels |
| 99 | aesthetic clinic johor bahru | /locations/southkey-johor-bahru | 266 | 1 | 0.4% | 15.8 | 26 | 15 | 4 | Location / branch |
| 100 | kaiteki ss2 | /locations | 255 | 0 | 0.0% | 8.3 | 26 | 15 | 5 | Brand (Kaiteki) |
| 101 | belotero | /technology/belotero | 260 | 0 | 0.0% | 8.9 | 26 | 16 | 5 | Fillers / botox |
| 102 | body slimming treatments | /concerns/body-slimming | 257 | 0 | 0.0% | 16.3 | 26 | 15 | 5 | Body slimming / fat |
| 103 | klinik kota kemuning | /ms/locations/kota-kemuning | 257 | 0 | 0.0% | 7.7 | 26 | 15 | 5 | Location / branch |
| 104 | stretch marks treatment | /blog/stretch-mark | 260 | 0 | 0.0% | 15.0 | 26 | 16 | 5 | Stretch marks |
| 105 | 法令纹怎么消除 | /zh/blog/nasolabial-folds | 262 | 0 | 0.0% | 6.6 | 26 | 16 | 5 | Fillers / botox |
| 106 | juvelook skin booster | /blog/juvelook-skin-booster | 314 | 6 | 1.9% | 4.8 | 25 | 13 | 0 | Skin boosters (Rejuran/PN/Profhilo/Juvelook/exosome) |
| 107 | co2 laser | /blog/co2-fractional-laser | 262 | 1 | 0.4% | 8.1 | 25 | 15 | 4 | Lasers misc (Fotona/CO2/M22/IPL/yellow) |
| 108 | kaiteki clinic jb | / | 260 | 1 | 0.4% | 4.5 | 25 | 15 | 4 | Brand (Kaiteki) |
| 109 | sculptra anti aging aesthetic treatment malaysia | /technology/sculptra | 246 | 0 | 0.0% | 16.5 | 25 | 15 | 5 | Collagen stimulators (Sculptra/Ellanse/Radiesse) |
| 110 | plinest skin booster | /technology/plinest | 261 | 2 | 0.8% | 7.3 | 24 | 14 | 3 | Skin boosters (Rejuran/PN/Profhilo/Juvelook/exosome) |
| 111 | rejuran i | /blog/rejuran-i-vs-rejuran-s | 247 | 1 | 0.4% | 5.0 | 24 | 14 | 4 | Skin boosters (Rejuran/PN/Profhilo/Juvelook/exosome) |
| 112 | facial treatment malaysia | /treatments/facial-treatments | 238 | 0 | 0.0% | 15.6 | 24 | 14 | 4 | Facials / peels |
| 113 | chin filler | /blog/chin-filler-before-and-after | 253 | 2 | 0.8% | 6.7 | 23 | 13 | 3 | Fillers / botox |
| 114 | titanium face lift | /blog/alma-titanium-lifting | 242 | 1 | 0.4% | 12.0 | 23 | 14 | 3 | HIFU / Ultherapy / energy lifting & V-face |
| 115 | hifu facial | /blog/hifu | 226 | 0 | 0.0% | 13.9 | 23 | 14 | 4 | HIFU / Ultherapy / energy lifting & V-face |
| 116 | icepick scar | /blog/ice-pick-scars | 227 | 0 | 0.0% | 7.0 | 23 | 14 | 4 | Acne / acne scars |
| 117 | mole removal | /concerns/skin-tags-moles | 226 | 0 | 0.0% | 9.0 | 23 | 14 | 4 | Skin tags / moles / warts |
| 118 | vaginal tightening | /blog/vaginal-tightening-laser | 229 | 0 | 0.0% | 11.4 | 23 | 14 | 4 | HIFU / Ultherapy / energy lifting & V-face |
| 119 | kaiteki clinic | /locations/pelangi-johor-bahru | 230 | 1 | 0.4% | 5.0 | 22 | 13 | 3 | Brand (Kaiteki) |
| 120 | juvelook vs profhilo | /blog/juvelook-vs-profhilo | 227 | 1 | 0.4% | 6.2 | 22 | 13 | 3 | Skin boosters (Rejuran/PN/Profhilo/Juvelook/exosome) |
| 121 | onda vs ultherapy | /blog/onda-face-vs-ultherapy | 225 | 1 | 0.4% | 8.4 | 22 | 12 | 3 | HIFU / Ultherapy / energy lifting & V-face |
| 122 | pico laser vs carbon laser | /blog/pico-laser-vs-carbon-laser | 228 | 1 | 0.4% | 6.8 | 22 | 13 | 3 | Pico laser |
| 123 | aesthetic clinic in malaysia | / | 216 | 0 | 0.0% | 19.4 | 22 | 13 | 4 | Generic aesthetic clinic |
| 124 | aesthetic clinic kuala lumpur | / | 218 | 0 | 0.0% | 17.9 | 22 | 13 | 4 | Location / branch |
| 125 | aesthetic clinic pj | /locations/petaling-jaya | 224 | 0 | 0.0% | 4.7 | 22 | 13 | 4 | Location / branch |
| 126 | dermal filler malaysia | /treatments/dermal-fillers | 222 | 0 | 0.0% | 10.0 | 22 | 13 | 4 | Fillers / botox |
| 127 | rejuran aesthetic korean skin repair in malaysia | /technology/rejuran | 224 | 0 | 0.0% | 16.7 | 22 | 13 | 4 | Skin boosters (Rejuran/PN/Profhilo/Juvelook/exosome) |
| 128 | fat melting injection | /blog/fat-melting-injection | 362 | 15 | 4.1% | 4.0 | 21 | 7 | -8 | Body slimming / fat |
| 129 | co2 laser malaysia | /treatments/resurfacing-laser | 231 | 2 | 0.9% | 14.0 | 21 | 12 | 2 | Lasers misc (Fotona/CO2/M22/IPL/yellow) |
| 130 | body slimming treatment | /concerns/body-slimming | 224 | 1 | 0.4% | 5.9 | 21 | 12 | 3 | Body slimming / fat |
| 131 | ellanse filler | /blog/ellanse-filler-price | 223 | 1 | 0.4% | 4.8 | 21 | 12 | 3 | Collagen stimulators (Sculptra/Ellanse/Radiesse) |
| 132 | fotona laser | /blog/fotona-4d-laser | 219 | 1 | 0.5% | 7.9 | 21 | 12 | 3 | Lasers misc (Fotona/CO2/M22/IPL/yellow) |
| 133 | acne scar treatment malaysia | /concerns/acne | 210 | 0 | 0.0% | 10.8 | 21 | 13 | 4 | Acne / acne scars |
| 134 | dark circles | /concerns/dark-eye-circles | 208 | 0 | 0.0% | 9.1 | 21 | 12 | 4 | Dark eye circles |
| 135 | juvederm filler | /blog/juvederm-filler | 207 | 0 | 0.0% | 7.7 | 21 | 12 | 4 | Fillers / botox |
| 136 | large pores treatment | /concerns/enlarged-pores | 210 | 0 | 0.0% | 12.3 | 21 | 13 | 4 | Pores / skin texture |
| 137 | picosecond laser | /technology/picosure | 207 | 0 | 0.0% | 4.8 | 21 | 12 | 4 | Pico laser |
| 138 | plinest treatment | /blog/plinest-before-and-after | 208 | 0 | 0.0% | 7.1 | 21 | 12 | 4 | Skin boosters (Rejuran/PN/Profhilo/Juvelook/exosome) |
| 139 | 双眼皮 | /zh/treatments/double-eyelid | 206 | 0 | 0.0% | 4.5 | 21 | 12 | 4 | Double eyelid |
| 140 | 头发 | /zh/concerns/hair-loss | 206 | 0 | 0.0% | 9.2 | 21 | 12 | 4 | Hair loss |
| 141 | kaiteki bukit jalil | / | 232 | 3 | 1.3% | 6.1 | 20 | 11 | 1 | Brand (Kaiteki) |
| 142 | xerf | /technology/xerf | 230 | 3 | 1.3% | 6.7 | 20 | 11 | 1 | HIFU / Ultherapy / energy lifting & V-face |
| 143 | aesthetic clinic | /locations/mont-kiara | 219 | 2 | 0.9% | 15.2 | 20 | 11 | 2 | Generic aesthetic clinic |
| 144 | hair loss treatment malaysia | /blog/hair-loss-treatment-malaysia-options-how-to-choose | 208 | 1 | 0.5% | 11.6 | 20 | 11 | 3 | Hair loss |
| 145 | sylfirm x | /technology/sylfirm-x | 213 | 1 | 0.5% | 14.0 | 20 | 12 | 3 | RF microneedling (Potenza/Sylfirm) |
| 146 | pico laser benefits | /blog/pico-laser | 203 | 0 | 0.0% | 10.4 | 20 | 12 | 4 | Pico laser |
| 147 | pigmentation removal | /concerns/pigmentation | 197 | 0 | 0.0% | 14.2 | 20 | 12 | 4 | Melasma / pigmentation |
| 148 | profhilo vs rejuran | /blog/profhilo-vs-rejuran | 205 | 0 | 0.0% | 14.1 | 20 | 12 | 4 | Skin boosters (Rejuran/PN/Profhilo/Juvelook/exosome) |
| 149 | sculptra treatment | /blog/sculptra-treatment-for-facial-rejuvenation | 199 | 0 | 0.0% | 10.8 | 20 | 12 | 4 | Collagen stimulators (Sculptra/Ellanse/Radiesse) |
| 150 | skin clinic petaling jaya | /locations/petaling-jaya | 196 | 0 | 0.0% | 7.2 | 20 | 12 | 4 | Location / branch |
| 151 | ultherapy prime skin tightening treatment kuala lumpur | /blog/ultherapy-prime | 196 | 0 | 0.0% | 11.4 | 20 | 12 | 4 | HIFU / Ultherapy / energy lifting & V-face |
| 152 | sylfirm | /technology/sylfirm-x | 213 | 2 | 0.9% | 4.6 | 19 | 11 | 2 | RF microneedling (Potenza/Sylfirm) |
| 153 | 点痣 | /zh/concerns/skin-tags-moles | 214 | 2 | 0.9% | 4.2 | 19 | 11 | 2 | Skin tags / moles / warts |
| 154 | carbon laser vs pico laser | /blog/pico-laser-vs-carbon-laser | 198 | 1 | 0.5% | 4.7 | 19 | 11 | 3 | Pico laser |
| 155 | dermal fillers | /blog/dermal-fillers | 192 | 0 | 0.0% | 16.4 | 19 | 12 | 4 | Fillers / botox |
| 156 | diode laser | /blog/diode-laser-hair-removal | 187 | 0 | 0.0% | 12.5 | 19 | 11 | 3 | Laser hair removal |
| 157 | ellanse malaysia | /blog/ellanse-filler-price | 186 | 0 | 0.0% | 11.4 | 19 | 11 | 3 | Collagen stimulators (Sculptra/Ellanse/Radiesse) |
| 158 | estetik | /ms | 192 | 0 | 0.0% | 9.7 | 19 | 12 | 4 | Generic aesthetic clinic |
| 159 | 胎记 | /zh/concerns/birthmark | 186 | 0 | 0.0% | 7.2 | 19 | 11 | 3 | Melasma / pigmentation |
| 160 | onda treatment | /technology/onda-coolwaves | 312 | 13 | 4.2% | 6.2 | 18 | 6 | -7 | Body slimming / fat |
| 161 | kaiteki cheras | /locations/cheras | 228 | 5 | 2.2% | 5.6 | 18 | 9 | -1 | Brand (Kaiteki) |
| 162 | ultherapy malaysia price | /blog/ultherapy-malaysia | 195 | 2 | 1.0% | 12.7 | 18 | 10 | 2 | HIFU / Ultherapy / energy lifting & V-face |
| 163 | microneedling treatment malaysia | /treatments/microneedling | 192 | 1 | 0.5% | 13.9 | 18 | 11 | 3 | RF microneedling (Potenza/Sylfirm) |
| 164 | ultherapy price malaysia | /blog/ultherapy-malaysia | 189 | 1 | 0.5% | 15.3 | 18 | 10 | 2 | HIFU / Ultherapy / energy lifting & V-face |
| 165 | ultherapy prime price malaysia | /blog/ultherapy-malaysia | 187 | 1 | 0.5% | 5.8 | 18 | 10 | 2 | HIFU / Ultherapy / energy lifting & V-face |
| 166 | density radiofrequency skin laxity treatment sagging skin malaysia | /blog/density-treatment | 184 | 0 | 0.0% | 5.9 | 18 | 11 | 3 | HIFU / Ultherapy / energy lifting & V-face |
| 167 | face thread lift | /blog/face-thread-lift | 176 | 0 | 0.0% | 12.1 | 18 | 11 | 3 | Thread lift |
| 168 | laser tattoo removal | /concerns/tattoo-removal | 184 | 0 | 0.0% | 10.7 | 18 | 11 | 3 | Tattoo removal |
| 169 | peluh | /ms/concerns/excessive-sweating | 175 | 0 | 0.0% | 7.2 | 18 | 10 | 3 | Sweating |
| 170 | pico laser price | /treatments/pico-laser | 180 | 0 | 0.0% | 16.2 | 18 | 11 | 3 | Pico laser |
| 171 | sculptra | /technology/sculptra | 178 | 0 | 0.0% | 19.2 | 18 | 11 | 3 | Collagen stimulators (Sculptra/Ellanse/Radiesse) |
| 172 | thread lift | /blog/face-thread-lift | 185 | 0 | 0.0% | 13.9 | 18 | 11 | 3 | Thread lift |
| 173 | ultherapy prime non-invasive skin lifting treatment kuala lumpur | /blog/ultherapy-prime | 184 | 0 | 0.0% | 9.7 | 18 | 11 | 3 | HIFU / Ultherapy / energy lifting & V-face |
| 174 | sculptra malaysia | /technology/sculptra | 191 | 2 | 1.0% | 6.8 | 17 | 9 | 1 | Collagen stimulators (Sculptra/Ellanse/Radiesse) |
| 175 | heliocare oral sunblock | /blog/heliocare-oral-sunblock | 180 | 1 | 0.6% | 12.1 | 17 | 10 | 2 | Melasma / pigmentation |
| 176 | skin lifting treatment | /concerns/face-lifting | 184 | 1 | 0.5% | 6.6 | 17 | 10 | 2 | HIFU / Ultherapy / energy lifting & V-face |
| 177 | aesthetic doctor | /doctors | 169 | 0 | 0.0% | 7.2 | 17 | 10 | 3 | Doctors (named) |
| 178 | coolsculpting | /technology/coolsculpting | 171 | 0 | 0.0% | 11.5 | 17 | 10 | 3 | Body slimming / fat |
| 179 | cryolipolysis | /treatments/fat-freezing | 168 | 0 | 0.0% | 8.7 | 17 | 10 | 3 | Fillers / botox |
| 180 | double eyelid stitching | /blog/double-eyelid-suture | 170 | 0 | 0.0% | 10.0 | 17 | 10 | 3 | Double eyelid |
| 181 | hifu facial treatment | /blog/hifu | 173 | 0 | 0.0% | 14.4 | 17 | 10 | 3 | HIFU / Ultherapy / energy lifting & V-face |
| 182 | jerawat | /ms/concerns/acne | 169 | 0 | 0.0% | 17.0 | 17 | 10 | 3 | Acne / acne scars |
| 183 | klinik bukit jalil | /ms/locations/bukit-jalil | 168 | 0 | 0.0% | 7.8 | 17 | 10 | 3 | Location / branch |
| 184 | laser for pigmentation | /concerns/pigmentation | 171 | 0 | 0.0% | 13.5 | 17 | 10 | 3 | Melasma / pigmentation |
| 185 | laser treatment malaysia | /treatments/pico-laser | 169 | 0 | 0.0% | 5.9 | 17 | 10 | 3 | Lasers misc (Fotona/CO2/M22/IPL/yellow) |
| 186 | melasma treatment malaysia | /blog/melasma-treatment-malaysia-causes-skincare | 168 | 0 | 0.0% | 14.1 | 17 | 10 | 3 | Melasma / pigmentation |
| 187 | pico treatment | /blog/pico-laser | 166 | 0 | 0.0% | 8.5 | 17 | 10 | 3 | Pico laser |
| 188 | scar treatment malaysia | /concerns/acne-scars | 173 | 0 | 0.0% | 13.7 | 17 | 10 | 3 | Acne / acne scars |
| 189 | skin specialist petaling jaya | /locations/petaling-jaya | 168 | 0 | 0.0% | 19.0 | 17 | 10 | 3 | Location / branch |
| 190 | skin whitening | /blog/skin-brightening-treatment | 173 | 0 | 0.0% | 10.5 | 17 | 10 | 3 | Melasma / pigmentation |
| 191 | stretch mark removal | /blog/stretch-mark | 172 | 0 | 0.0% | 14.1 | 17 | 10 | 3 | Stretch marks |
| 192 | 黄褐斑 | /zh/concerns/melasma | 169 | 0 | 0.0% | 6.6 | 17 | 10 | 3 | Melasma / pigmentation |
| 193 | fat melting | /blog/fat-melting-injection | 189 | 3 | 1.6% | 4.9 | 16 | 8 | 0 | Body slimming / fat |
| 194 | keloid scar treatment | /blog/keloid-scar-treatment-malaysia | 179 | 2 | 1.1% | 9.7 | 16 | 9 | 1 | Acne / acne scars |
| 195 | body slimming | /concerns/body-slimming | 175 | 1 | 0.6% | 7.6 | 16 | 10 | 2 | Body slimming / fat |
| 196 | bukit jalil clinic | /ms/locations/bukit-jalil | 166 | 1 | 0.6% | 5.4 | 16 | 9 | 2 | Location / branch |
| 197 | dark circle | /concerns/dark-eye-circles | 164 | 0 | 0.0% | 7.6 | 16 | 10 | 3 | Dark eye circles |
| 198 | exosome malaysia | /treatments/exosome-therapy | 162 | 0 | 0.0% | 9.6 | 16 | 10 | 3 | Skin boosters (Rejuran/PN/Profhilo/Juvelook/exosome) |
| 199 | fat freezing malaysia | /treatments/fat-freezing | 164 | 0 | 0.0% | 16.8 | 16 | 10 | 3 | Body slimming / fat |
| 200 | keloid scar removal | /blog/keloid-scar-treatment-malaysia | 155 | 0 | 0.0% | 8.7 | 16 | 9 | 3 | Acne / acne scars |
| 201 | klinik kota kinabalu | /ms/locations/kota-kinabalu | 164 | 0 | 0.0% | 7.5 | 16 | 10 | 3 | Location / branch |
| 202 | laser treatment for acne scars | /blog/best-laser-for-acne-scars | 162 | 0 | 0.0% | 9.9 | 16 | 10 | 3 | Acne / acne scars |
| 203 | laser vaginal tightening | /blog/vaginal-tightening-laser | 157 | 0 | 0.0% | 14.1 | 16 | 9 | 3 | HIFU / Ultherapy / energy lifting & V-face |
| 204 | lip augmentation malaysia | /blog/lip-filler-malaysia-types-cost-what-to-expect | 164 | 0 | 0.0% | 4.9 | 16 | 10 | 3 | Fillers / botox |
| 205 | pico laser kl | /treatments/pico-laser | 156 | 0 | 0.0% | 9.7 | 16 | 9 | 3 | Pico laser |
| 206 | profhilo before after | /blog/profhilo-before-and-after | 159 | 0 | 0.0% | 11.0 | 16 | 10 | 3 | Skin boosters (Rejuran/PN/Profhilo/Juvelook/exosome) |
| 207 | rejuran healer malaysia | /blog/rejuran-healer | 161 | 0 | 0.0% | 13.9 | 16 | 10 | 3 | Skin boosters (Rejuran/PN/Profhilo/Juvelook/exosome) |
| 208 | skin lightening treatment | /blog/skin-brightening-treatment | 164 | 0 | 0.0% | 10.2 | 16 | 10 | 3 | Melasma / pigmentation |
| 209 | ultherapy vs hifu | /blog/ultherapy-vs-hifu-difference-which-suits-you | 157 | 0 | 0.0% | 9.8 | 16 | 9 | 3 | HIFU / Ultherapy / energy lifting & V-face |
| 210 | facial petaling jaya | /locations/petaling-jaya | 157 | 1 | 0.6% | 8.6 | 15 | 8 | 2 | Facials / peels |
| 211 | hydrafacial treatment | /blog/hydrafacial-ultimate-guide-to-clear-glowing-skin | 161 | 1 | 0.6% | 11.1 | 15 | 9 | 2 | Facials / peels |
| 212 | juvederm | /blog/juvederm-filler | 156 | 1 | 0.6% | 9.8 | 15 | 8 | 2 | Fillers / botox |
| 213 | slimming treatment near me | /concerns/body-slimming | 163 | 1 | 0.6% | 18.1 | 15 | 9 | 2 | Body slimming / fat |
| 214 | booster for skin | /blog/skin-booster | 148 | 0 | 0.0% | 14.3 | 15 | 9 | 3 | Skin boosters (Rejuran/PN/Profhilo/Juvelook/exosome) |
| 215 | botox是什么 | /zh/treatments/botulinum-toxin | 150 | 0 | 0.0% | 7.1 | 15 | 9 | 3 | Fillers / botox |
| 216 | exosome是什么 | /zh/treatments/exosome-therapy | 148 | 0 | 0.0% | 8.0 | 15 | 9 | 3 | Skin boosters (Rejuran/PN/Profhilo/Juvelook/exosome) |
| 217 | pico laser near me | /treatments/pico-laser | 150 | 0 | 0.0% | 13.9 | 15 | 9 | 3 | Pico laser |
| 218 | skin laser treatment malaysia | /treatments/pico-laser | 149 | 0 | 0.0% | 7.4 | 15 | 9 | 3 | Lasers misc (Fotona/CO2/M22/IPL/yellow) |
| 219 | 暗疮 | /zh/concerns/acne | 153 | 0 | 0.0% | 5.9 | 15 | 9 | 3 | Acne / acne scars |
| 220 | chin filler before and after | /blog/chin-filler-before-and-after | 160 | 2 | 1.2% | 11.3 | 14 | 8 | 1 | Fillers / botox |
| 221 | 纹身 | /zh/concerns/tattoo-removal | 155 | 2 | 1.3% | 10.4 | 14 | 7 | 1 | Tattoo removal |
| 222 | aesthetic clinic mont kiara | /locations/mont-kiara | 151 | 1 | 0.7% | 19.2 | 14 | 8 | 2 | Location / branch |
| 223 | how to get v shape face | /blog/how-to-get-v-shape-face | 145 | 1 | 0.7% | 7.1 | 14 | 8 | 2 | HIFU / Ultherapy / energy lifting & V-face |
| 224 | kaiteki mont kiara | /our-story | 137 | 0 | 0.0% | 6.5 | 14 | 8 | 3 | Brand (Kaiteki) |
| 225 | skinvive vs rejuran | /blog/skinvive-vs-rejuran | 150 | 1 | 0.7% | 7.4 | 14 | 8 | 2 | Skin boosters (Rejuran/PN/Profhilo/Juvelook/exosome) |
| 226 | acutane | /blog/accutane-malaysia | 142 | 0 | 0.0% | 8.4 | 14 | 9 | 3 | Acne / acne scars |
| 227 | clinic bukit jalil | /locations/bukit-jalil | 140 | 0 | 0.0% | 6.0 | 14 | 8 | 3 | Location / branch |
| 228 | dermal filler | /blog/dermal-fillers | 135 | 0 | 0.0% | 13.3 | 14 | 8 | 2 | Fillers / botox |
| 229 | dermapen vs microneedling | /blog/dermapen-vs-rf-microneedling | 138 | 0 | 0.0% | 11.3 | 14 | 8 | 3 | RF microneedling (Potenza/Sylfirm) |
| 230 | facial lifting treatment | /concerns/face-lifting | 143 | 0 | 0.0% | 9.1 | 14 | 9 | 3 | HIFU / Ultherapy / energy lifting & V-face |
| 231 | fat freezing | /technology/coolsculpting | 136 | 0 | 0.0% | 6.5 | 14 | 8 | 2 | Body slimming / fat |
| 232 | hifu facial treatments | /blog/hifu | 142 | 0 | 0.0% | 13.7 | 14 | 9 | 3 | HIFU / Ultherapy / energy lifting & V-face |
| 233 | jenis jerawat | /ms/concerns/acne | 139 | 0 | 0.0% | 10.3 | 14 | 8 | 3 | Acne / acne scars |
| 234 | klinik kulit dr chew | /ms/doctors/dr-chew-yuhhui | 141 | 0 | 0.0% | 7.4 | 14 | 8 | 3 | Doctors (named) |
| 235 | klinik pelangi | /ms/locations/pelangi-johor-bahru | 138 | 0 | 0.0% | 7.8 | 14 | 8 | 3 | Location / branch |
| 236 | lip fillers | /blog/lip-filler-malaysia-types-cost-what-to-expect | 144 | 0 | 0.0% | 10.0 | 14 | 9 | 3 | Fillers / botox |
| 237 | melasma treatment | /blog/melasma-treatment-malaysia-causes-skincare | 138 | 0 | 0.0% | 14.5 | 14 | 8 | 3 | Melasma / pigmentation |
| 238 | open pores treatment | /concerns/enlarged-pores | 145 | 0 | 0.0% | 4.1 | 14 | 9 | 3 | Pores / skin texture |
| 239 | pigmentasi | /ms/blog/melasma-vs-pigmentation | 137 | 0 | 0.0% | 8.9 | 14 | 8 | 3 | Melasma / pigmentation |
| 240 | profhilo benefits | /blog/profhilo-benefits | 136 | 0 | 0.0% | 13.5 | 14 | 8 | 2 | Skin boosters (Rejuran/PN/Profhilo/Juvelook/exosome) |
| 241 | rejuran treatment | /technology/rejuran | 135 | 0 | 0.0% | 9.5 | 14 | 8 | 2 | Skin boosters (Rejuran/PN/Profhilo/Juvelook/exosome) |
| 242 | skin tightening treatment malaysia | /concerns/aging | 143 | 0 | 0.0% | 10.5 | 14 | 9 | 3 | HIFU / Ultherapy / energy lifting & V-face |
| 243 | v shaped face | /blog/how-to-get-v-shape-face | 143 | 0 | 0.0% | 7.5 | 14 | 9 | 3 | HIFU / Ultherapy / energy lifting & V-face |
| 244 | 皱纹 | /zh/concerns/fine-lines-wrinkles | 139 | 0 | 0.0% | 6.6 | 14 | 8 | 3 | Wrinkles / anti-ageing |
| 245 | rf treatment | /treatments/radiofrequency | 137 | 1 | 0.7% | 4.3 | 13 | 7 | 2 | RF microneedling (Potenza/Sylfirm) |
| 246 | silk peel | /blog/silk-peel-facial | 140 | 1 | 0.7% | 7.0 | 13 | 7 | 2 | Facials / peels |
| 247 | skin specialist kota kinabalu | /locations/kota-kinabalu | 137 | 1 | 0.7% | 10.4 | 13 | 7 | 2 | Location / branch |
| 248 | dr say | /doctors/dr-say-wei-xian | 131 | 0 | 0.0% | 5.1 | 13 | 8 | 2 | Doctors (named) |
| 249 | face fillers | /blog/dermal-fillers | 132 | 0 | 0.0% | 19.7 | 13 | 8 | 2 | Fillers / botox |
| 250 | fotona 4d | /blog/fotona-4d-laser | 127 | 0 | 0.0% | 6.3 | 13 | 8 | 2 | Lasers misc (Fotona/CO2/M22/IPL/yellow) |
| 251 | nose tip thread lift | /blog/nose-thread-lift | 130 | 0 | 0.0% | 4.6 | 13 | 8 | 2 | Thread lift |
| 252 | pico laser vs co2 laser | /blog/pico-laser-vs-co2-laser | 134 | 0 | 0.0% | 5.3 | 13 | 8 | 2 | Pico laser |
| 253 | plenhyage skin booster | /blog/plenhyage-vs-rejuran | 129 | 0 | 0.0% | 7.2 | 13 | 8 | 2 | Skin boosters (Rejuran/PN/Profhilo/Juvelook/exosome) |
| 254 | sculptra collagen stimulation dermal filler in klang valley | /blog/sculptra-treatment-for-facial-rejuvenation | 127 | 0 | 0.0% | 11.6 | 13 | 8 | 2 | Collagen stimulators (Sculptra/Ellanse/Radiesse) |
| 255 | silkpeel dermalinfusion | /blog/silkpeel-dermalinfusion | 127 | 0 | 0.0% | 11.7 | 13 | 8 | 2 | Facials / peels |
| 256 | skin tag removal malaysia | /concerns/skin-tags-moles | 130 | 0 | 0.0% | 5.8 | 13 | 8 | 2 | Skin tags / moles / warts |
| 257 | thermage flx sagging skin treatment malaysia | /concerns/aging | 133 | 0 | 0.0% | 17.7 | 13 | 8 | 2 | HIFU / Ultherapy / energy lifting & V-face |
| 258 | thread face lift | /blog/face-thread-lift | 134 | 0 | 0.0% | 15.0 | 13 | 8 | 2 | Thread lift |
| 259 | ultherapy treatment | /treatments/ultherapy | 131 | 0 | 0.0% | 14.5 | 13 | 8 | 2 | HIFU / Ultherapy / energy lifting & V-face |
| 260 | vaginal tightening treatment | /blog/vaginal-tightening-laser | 132 | 0 | 0.0% | 11.6 | 13 | 8 | 2 | HIFU / Ultherapy / energy lifting & V-face |
| 261 | yellow laser benefits | /blog/pro-yellow-laser | 131 | 0 | 0.0% | 8.3 | 13 | 8 | 2 | Lasers misc (Fotona/CO2/M22/IPL/yellow) |
| 262 | berpeluh | /ms/concerns/excessive-sweating | 158 | 4 | 2.5% | 9.2 | 12 | 5 | -1 | Sweating |
| 263 | double eyelid surgery malaysia | /treatments/double-eyelid | 154 | 3 | 1.9% | 10.4 | 12 | 6 | 0 | Double eyelid |
| 264 | ellanse vs sculptra | /blog/ellanse-vs-sculptra | 147 | 3 | 2.0% | 7.7 | 12 | 6 | 0 | Collagen stimulators (Sculptra/Ellanse/Radiesse) |
| 265 | fat melting treatment | /blog/fat-melting-injection | 151 | 3 | 2.0% | 7.4 | 12 | 6 | 0 | Body slimming / fat |
| 266 | kaiteki southkey | / | 121 | 0 | 0.0% | 4.2 | 12 | 7 | 2 | Brand (Kaiteki) |
| 267 | titanium lift | /blog/alma-titanium-lifting | 143 | 2 | 1.4% | 12.0 | 12 | 7 | 1 | HIFU / Ultherapy / energy lifting & V-face |
| 268 | carbon laser | /blog/pico-laser-vs-carbon-laser | 134 | 1 | 0.7% | 6.3 | 12 | 7 | 1 | Pico laser |
| 269 | facial cheras | /locations/cheras | 135 | 1 | 0.7% | 6.7 | 12 | 7 | 1 | Facials / peels |
| 270 | hydra facial | /blog/hydrafacial-ultimate-guide-to-clear-glowing-skin | 127 | 1 | 0.8% | 7.6 | 12 | 7 | 1 | Facials / peels |
| 271 | newest skin booster | /technology/plinest | 126 | 1 | 0.8% | 7.2 | 12 | 7 | 1 | Skin boosters (Rejuran/PN/Profhilo/Juvelook/exosome) |
| 272 | acne laser treatment | /concerns/acne | 122 | 0 | 0.0% | 15.9 | 12 | 7 | 2 | Acne / acne scars |
| 273 | co2 laser treatment | /blog/co2-fractional-laser | 123 | 0 | 0.0% | 12.0 | 12 | 7 | 2 | Lasers misc (Fotona/CO2/M22/IPL/yellow) |
| 274 | dark circles under eyes | /concerns/dark-eye-circles | 122 | 0 | 0.0% | 5.0 | 12 | 7 | 2 | Dark eye circles |
| 275 | dark eye circle removal | /concerns/dark-eye-circles | 122 | 0 | 0.0% | 8.4 | 12 | 7 | 2 | Dark eye circles |
| 276 | density microneedling skin laxity treatment sagging skin malaysia | /treatments/microneedling | 119 | 0 | 0.0% | 11.3 | 12 | 7 | 2 | HIFU / Ultherapy / energy lifting & V-face |
| 277 | epilation | /blog/epilation-vs-hair-removal | 122 | 0 | 0.0% | 8.4 | 12 | 7 | 2 | Laser hair removal |
| 278 | face lifting | /concerns/face-lifting | 119 | 0 | 0.0% | 8.8 | 12 | 7 | 2 | HIFU / Ultherapy / energy lifting & V-face |
| 279 | face treatment | /treatments/facial-treatments | 121 | 0 | 0.0% | 11.8 | 12 | 7 | 2 | Facials / peels |
| 280 | facial malaysia | /treatments/facial-treatments | 124 | 0 | 0.0% | 13.9 | 12 | 7 | 2 | Facials / peels |
| 281 | facial treatment petaling jaya | /locations/petaling-jaya | 120 | 0 | 0.0% | 6.0 | 12 | 7 | 2 | Facials / peels |
| 282 | fat freezing therapy | /blog/fat-freezing-therapy | 115 | 0 | 0.0% | 11.5 | 12 | 7 | 2 | Body slimming / fat |
| 283 | fotona 6d | /blog/fotona-6d-vs-fotona-4d | 124 | 0 | 0.0% | 5.5 | 12 | 7 | 2 | Lasers misc (Fotona/CO2/M22/IPL/yellow) |
| 284 | hifu face treatment | /blog/hifu | 122 | 0 | 0.0% | 17.7 | 12 | 7 | 2 | HIFU / Ultherapy / energy lifting & V-face |
| 285 | hydrafacial malaysia | /technology/hydrafacial | 117 | 0 | 0.0% | 10.3 | 12 | 7 | 2 | Facials / peels |
| 286 | hyperpigmentation treatment | /concerns/pigmentation | 117 | 0 | 0.0% | 15.9 | 12 | 7 | 2 | Melasma / pigmentation |
| 287 | ice pick scar | /blog/ice-pick-scars | 115 | 0 | 0.0% | 7.2 | 12 | 7 | 2 | Acne / acne scars |
| 288 | laser acne | /concerns/acne | 121 | 0 | 0.0% | 12.6 | 12 | 7 | 2 | Acne / acne scars |
| 289 | pico laser kuala lumpur | /treatments/pico-laser | 123 | 0 | 0.0% | 10.8 | 12 | 7 | 2 | Pico laser |
| 290 | pico laser malaysia price | /treatments/pico-laser | 115 | 0 | 0.0% | 9.1 | 12 | 7 | 2 | Pico laser |
| 291 | pico laser treatment for acne scars and hyperpigmentation kuala lumpur | /treatments/pico-laser | 117 | 0 | 0.0% | 10.6 | 12 | 7 | 2 | Pico laser |
| 292 | plinest one | /blog/plinest-before-and-after | 121 | 0 | 0.0% | 10.6 | 12 | 7 | 2 | Skin boosters (Rejuran/PN/Profhilo/Juvelook/exosome) |
| 293 | profhilo collagen stimulation kuala lumpur | /blog/profhilo-before-and-after | 117 | 0 | 0.0% | 11.1 | 12 | 7 | 2 | Skin boosters (Rejuran/PN/Profhilo/Juvelook/exosome) |
| 294 | profhilo filler | /blog/profhilo | 116 | 0 | 0.0% | 8.4 | 12 | 7 | 2 | Skin boosters (Rejuran/PN/Profhilo/Juvelook/exosome) |
| 295 | rambut gugur | /ms/concerns/hair-loss | 120 | 0 | 0.0% | 10.8 | 12 | 7 | 2 | Hair loss |
| 296 | skin facial | /treatments/facial-treatments | 115 | 0 | 0.0% | 10.0 | 12 | 7 | 2 | Facials / peels |
| 297 | titanium lift laser | /blog/alma-titanium-lifting | 115 | 0 | 0.0% | 8.2 | 12 | 7 | 2 | HIFU / Ultherapy / energy lifting & V-face |
| 298 | vagina tightening treatment | /blog/vaginal-tightening-laser | 124 | 0 | 0.0% | 9.7 | 12 | 7 | 2 | HIFU / Ultherapy / energy lifting & V-face |
| 299 | william yap | /doctors/dr-william-yap | 125 | 0 | 0.0% | 5.7 | 12 | 8 | 2 | Doctors (named) |
| 300 | 掉头发的原因 | /zh/concerns/hair-loss | 115 | 0 | 0.0% | 7.9 | 12 | 7 | 2 | Hair loss |
| 301 | 法令纹怎么改善 | /zh/blog/nasolabial-folds | 120 | 0 | 0.0% | 7.0 | 12 | 7 | 2 | Fillers / botox |
| 302 | 脸 | /zh/concerns/face-contouring | 125 | 0 | 0.0% | 7.3 | 12 | 8 | 2 | Generic aesthetic clinic |
| 303 | 黑眼圈 | /zh/concerns/dark-eye-circles | 115 | 0 | 0.0% | 5.3 | 12 | 7 | 2 | Dark eye circles |
| 304 | belotero revive | /blog/belotero-revive | 206 | 10 | 4.9% | 4.1 | 11 | 2 | -6 | Fillers / botox |
| 305 | aesthetic clinic near me | /locations/petaling-jaya | 128 | 2 | 1.6% | 8.8 | 11 | 6 | 0 | Location / branch |
| 306 | fotona pico laser | /blog/fotona-laser-vs-pico-laser | 116 | 1 | 0.9% | 4.3 | 11 | 6 | 1 | Pico laser |
| 307 | keloid removal | /blog/keloid-scar-treatment-malaysia | 121 | 1 | 0.8% | 7.6 | 11 | 6 | 1 | Acne / acne scars |
| 308 | skin specialist cheras | /locations/cheras | 124 | 1 | 0.8% | 10.3 | 11 | 6 | 1 | Location / branch |
| 309 | 毛孔粗大 | /zh/concerns/enlarged-pores | 121 | 1 | 0.8% | 5.0 | 11 | 6 | 1 | Pores / skin texture |
| 310 | aesthetic clinic cheras | /locations/cheras | 111 | 0 | 0.0% | 5.0 | 11 | 7 | 2 | Location / branch |
| 311 | cryolipolysis fat freezing | /technology/coolsculpting | 108 | 0 | 0.0% | 8.7 | 11 | 6 | 2 | Fillers / botox |
| 312 | dark circles under eyes treatment | /concerns/dark-eye-circles | 109 | 0 | 0.0% | 9.2 | 11 | 7 | 2 | Dark eye circles |
| 313 | double suture and twist | /blog/double-eyelid-suture | 114 | 0 | 0.0% | 6.7 | 11 | 7 | 2 | Double eyelid |
| 314 | ellanse dermal filler | /blog/ellanse | 109 | 0 | 0.0% | 8.8 | 11 | 7 | 2 | Collagen stimulators (Sculptra/Ellanse/Radiesse) |
| 315 | exosome injection | /treatments/exosome-therapy | 110 | 0 | 0.0% | 9.3 | 11 | 7 | 2 | Skin boosters (Rejuran/PN/Profhilo/Juvelook/exosome) |
| 316 | fat freeze treatment | /blog/fat-freezing-therapy | 111 | 0 | 0.0% | 17.6 | 11 | 7 | 2 | Body slimming / fat |
| 317 | fractional co2 laser malaysia | /technology/fractional-co2 | 112 | 0 | 0.0% | 11.8 | 11 | 7 | 2 | Lasers misc (Fotona/CO2/M22/IPL/yellow) |
| 318 | hiperhidrosis | /ms/concerns/excessive-sweating | 107 | 0 | 0.0% | 8.8 | 11 | 6 | 2 | Sweating |
| 319 | laser for acne scars | /blog/best-laser-for-acne-scars | 109 | 0 | 0.0% | 6.9 | 11 | 7 | 2 | Acne / acne scars |
| 320 | laser pico | /blog/pico-laser-vs-co2-laser | 109 | 0 | 0.0% | 8.1 | 11 | 7 | 2 | Pico laser |
| 321 | laser skin tag removal | /concerns/skin-tags-moles | 106 | 0 | 0.0% | 10.0 | 11 | 6 | 2 | Skin tags / moles / warts |
| 322 | lip filler malaysia price | /blog/lip-filler-malaysia-types-cost-what-to-expect | 109 | 0 | 0.0% | 8.4 | 11 | 7 | 2 | Fillers / botox |
| 323 | pore treatment | /concerns/enlarged-pores | 113 | 0 | 0.0% | 16.2 | 11 | 7 | 2 | Pores / skin texture |
| 324 | pori besar | /ms/concerns/enlarged-pores | 110 | 0 | 0.0% | 7.5 | 11 | 7 | 2 | Pores / skin texture |
| 325 | radiesse filler | /blog/radiesse | 110 | 0 | 0.0% | 14.3 | 11 | 7 | 2 | Collagen stimulators (Sculptra/Ellanse/Radiesse) |
| 326 | rawatan rambut gugur | /ms/concerns/hair-loss | 107 | 0 | 0.0% | 9.0 | 11 | 6 | 2 | Hair loss |
| 327 | rejuran healer benefits | /blog/rejuran-healer | 108 | 0 | 0.0% | 7.4 | 11 | 6 | 2 | Skin boosters (Rejuran/PN/Profhilo/Juvelook/exosome) |
| 328 | skin booster injection malaysia | /treatments/skin-booster | 108 | 0 | 0.0% | 8.5 | 11 | 6 | 2 | Skin boosters (Rejuran/PN/Profhilo/Juvelook/exosome) |
| 329 | ss2 clinic | /locations/petaling-jaya | 109 | 0 | 0.0% | 5.2 | 11 | 7 | 2 | Location / branch |
| 330 | sylfirm before and after | /blog/sylfirm-x-before-and-after | 108 | 0 | 0.0% | 10.9 | 11 | 6 | 2 | RF microneedling (Potenza/Sylfirm) |
| 331 | pro yellow laser | /blog/pro-yellow-laser | 128 | 3 | 2.3% | 6.4 | 10 | 5 | -1 | Lasers misc (Fotona/CO2/M22/IPL/yellow) |
| 332 | profhilo vs juvelook | /blog/juvelook-vs-profhilo | 133 | 3 | 2.3% | 5.3 | 10 | 5 | -1 | Skin boosters (Rejuran/PN/Profhilo/Juvelook/exosome) |
| 333 | isotretinoin malaysia | /blog/accutane-malaysia | 119 | 2 | 1.7% | 7.7 | 10 | 5 | 0 | Acne / acne scars |
| 334 | nose thread | /treatments/nose-thread-lift | 120 | 2 | 1.7% | 4.8 | 10 | 5 | 0 | Thread lift |
| 335 | aesthetic clinic kl | /locations/mont-kiara | 114 | 1 | 0.9% | 14.3 | 10 | 6 | 1 | Location / branch |
| 336 | body whitening treatment | /blog/skin-brightening-treatment | 107 | 1 | 0.9% | 7.2 | 10 | 5 | 1 | Melasma / pigmentation |
| 337 | dark circles removal | /concerns/dark-eye-circles | 112 | 1 | 0.9% | 5.2 | 10 | 6 | 1 | Dark eye circles |
| 338 | hifu treatment near me | /treatments/hifu | 112 | 1 | 0.9% | 10.4 | 10 | 6 | 1 | HIFU / Ultherapy / energy lifting & V-face |
| 339 | hifu vs ultherapy | /blog/ultherapy-vs-hifu-difference-which-suits-you | 106 | 1 | 0.9% | 7.0 | 10 | 5 | 1 | HIFU / Ultherapy / energy lifting & V-face |
| 340 | kaiteki pelangi | /locations/pelangi-johor-bahru | 114 | 1 | 0.9% | 4.1 | 10 | 6 | 1 | Brand (Kaiteki) |
| 341 | side effect of pico laser | /blog/pico-laser-side-effects | 110 | 1 | 0.9% | 4.4 | 10 | 6 | 1 | Pico laser |
| 342 | types of stretch marks | /blog/stretch-mark | 110 | 1 | 0.9% | 11.6 | 10 | 6 | 1 | Stretch marks |
| 343 | co2 laser vs pico laser | /blog/pico-laser-vs-co2-laser | 104 | 0 | 0.0% | 5.1 | 10 | 6 | 2 | Pico laser |
| 344 | coolsculpting malaysia | /technology/coolsculpting | 103 | 0 | 0.0% | 7.9 | 10 | 6 | 2 | Body slimming / fat |
| 345 | coolsculpting malaysia price | /technology/coolsculpting | 105 | 0 | 0.0% | 12.0 | 10 | 6 | 2 | Body slimming / fat |
| 346 | dark circle treatment malaysia | /concerns/dark-eye-circles | 104 | 0 | 0.0% | 10.9 | 10 | 6 | 2 | Dark eye circles |
| 347 | dark eye circles treatment | /concerns/dark-eye-circles | 104 | 0 | 0.0% | 4.1 | 10 | 6 | 2 | Dark eye circles |
| 348 | facial treatment kota kinabalu | /locations/kota-kinabalu | 102 | 0 | 0.0% | 16.6 | 10 | 6 | 2 | Facials / peels |
| 349 | hydration facial treatment | /blog/hydrafacial-ultimate-guide-to-clear-glowing-skin | 102 | 0 | 0.0% | 12.3 | 10 | 6 | 2 | Facials / peels |
| 350 | kaiteki skin aesthetic clinic \|\| southkey, johor bahru reviews | / | 103 | 0 | 0.0% | 5.7 | 10 | 6 | 2 | Brand (Kaiteki) |
| 351 | klinik kulit johor bahru | /ms/locations/pelangi-johor-bahru | 104 | 0 | 0.0% | 7.3 | 10 | 6 | 2 | Location / branch |
| 352 | oligio | /blog/oligio-treatment | 101 | 0 | 0.0% | 11.7 | 10 | 6 | 2 | HIFU / Ultherapy / energy lifting & V-face |
| 353 | pico spot treatment | /blog/pico-laser | 104 | 0 | 0.0% | 7.1 | 10 | 6 | 2 | Pico laser |
| 354 | picocare | /blog/picocare-vs-picosure | 103 | 0 | 0.0% | 5.6 | 10 | 6 | 2 | Pico laser |
| 355 | silkpeel vs hydrafacial | /blog/silkpeel-vs-hydrafacial | 103 | 0 | 0.0% | 6.8 | 10 | 6 | 2 | Facials / peels |
| 356 | skin clinic in petaling jaya | /locations/petaling-jaya | 103 | 0 | 0.0% | 14.1 | 10 | 6 | 2 | Location / branch |
| 357 | skin specialist johor bahru | /locations/southkey-johor-bahru | 100 | 0 | 0.0% | 16.6 | 10 | 6 | 2 | Location / branch |
| 358 | slimming body | /concerns/body-slimming | 104 | 0 | 0.0% | 9.5 | 10 | 6 | 2 | Body slimming / fat |
| 359 | tattoo removal kl | /concerns/tattoo-removal | 100 | 0 | 0.0% | 9.5 | 10 | 6 | 2 | Tattoo removal |
| 360 | under eye treatment | /concerns/dark-eye-circles | 100 | 0 | 0.0% | 12.0 | 10 | 6 | 2 | Dark eye circles |
| 361 | what is potenza treatment | /blog/what-does-potenza-rf-microneedling-do | 105 | 0 | 0.0% | 7.8 | 10 | 6 | 2 | RF microneedling (Potenza/Sylfirm) |
| 362 | wonder face | /blog/wonder-face-tightening-pain-free-facial-toning | 102 | 0 | 0.0% | 9.9 | 10 | 6 | 2 | HIFU / Ultherapy / energy lifting & V-face |
| 363 | plinest vs rejuran | /blog/plinest-vs-rejuran | 181 | 9 | 5.0% | 5.4 | 9 | 2 | -6 | Skin boosters (Rejuran/PN/Profhilo/Juvelook/exosome) |
| 364 | sylfirm treatment | /technology/sylfirm-x | 121 | 3 | 2.5% | 8.3 | 9 | 4 | -1 | RF microneedling (Potenza/Sylfirm) |
| 365 | botox malaysia | /technology/botox | 106 | 2 | 1.9% | 8.6 | 9 | 4 | 0 | Fillers / botox |
| 366 | double eyelid suture | /blog/double-eyelid-suture | 110 | 2 | 1.8% | 5.7 | 9 | 5 | 0 | Double eyelid |
| 367 | dual yellow laser | /blog/pro-yellow-laser | 110 | 2 | 1.8% | 10.1 | 9 | 5 | 0 | Lasers misc (Fotona/CO2/M22/IPL/yellow) |
| 368 | hifu treatment price | /blog/ultherapy-vs-hifu-difference-which-suits-you | 100 | 1 | 1.0% | 9.5 | 9 | 5 | 1 | HIFU / Ultherapy / energy lifting & V-face |
| 369 | 皮赘 | /zh/concerns/skin-tags-moles | 102 | 1 | 1.0% | 5.2 | 9 | 5 | 1 | Skin tags / moles / warts |
| 370 | keloid treatment malaysia | /blog/keloid-scar-treatment-malaysia | 111 | 3 | 2.7% | 6.4 | 8 | 4 | -1 | Acne / acne scars |
| 371 | pico carbon laser | /blog/pico-laser-vs-carbon-laser | 112 | 3 | 2.7% | 8.3 | 8 | 4 | -1 | Pico laser |
| 372 | sylfirm x malaysia | /blog/sylfirm-x-price-malaysia | 136 | 12 | 8.8% | 6.4 | 2 | -4 | -10 | RF microneedling (Potenza/Sylfirm) |

### 2a-2. Top 40 non-brand opportunities (excludes queries containing "kaiteki", whose multi-URL rows are sitelinks)

| # | Query | Page | Impr | Pos | Clicks | Gain @pos3 | Gain @site-CTR |
|---|---|---|---|---|---|---|---|
| 1 | rejuran healer | /blog/rejuran-healer | 3,966 | 5.4 | 4 | 393 | 69 |
| 2 | accutane | /blog/accutane-malaysia | 2,234 | 8.4 | 4 | 219 | 37 |
| 3 | hifu treatment | /blog/hifu | 1,904 | 13.3 | 0 | 190 | 35 |
| 4 | pico laser | /blog/pico-laser | 1,536 | 13.8 | 1 | 153 | 27 |
| 5 | jeragat | /ms/blog/melasma-vs-pigmentation | 1,441 | 9.9 | 0 | 144 | 26 |
| 6 | titanium lifting | /blog/alma-titanium-lifting | 1,458 | 9.9 | 8 | 138 | 19 |
| 7 | 法令纹 | /zh/blog/nasolabial-folds | 1,126 | 6.3 | 2 | 111 | 19 |
| 8 | pico laser treatment | /blog/pico-laser | 1,155 | 9.2 | 6 | 110 | 15 |
| 9 | profhilo before and after | /blog/profhilo-before-and-after | 1,082 | 9.8 | 3 | 105 | 17 |
| 10 | exosome | /treatments/exosome-therapy | 1,054 | 5.8 | 0 | 105 | 19 |
| 11 | onda | /technology/onda-coolwaves | 990 | 6.4 | 10 | 89 | 8 |
| 12 | pico laser malaysia | /treatments/pico-laser | 807 | 4.2 | 0 | 81 | 15 |
| 13 | hair loss treatment | /blog/hair-loss-treatment-malaysia-options-how-to-choose | 797 | 10.8 | 0 | 80 | 15 |
| 14 | profhilo | /blog/profhilo | 780 | 10.3 | 2 | 76 | 12 |
| 15 | skin tag removal | /concerns/skin-tags-moles | 754 | 8.7 | 0 | 75 | 14 |
| 16 | v shape face | /blog/how-to-get-v-shape-face | 747 | 6.4 | 0 | 75 | 14 |
| 17 | sylfirm x before and after | /blog/sylfirm-x-before-and-after | 753 | 8.8 | 3 | 72 | 11 |
| 18 | nose thread lift | /blog/nose-thread-lift | 707 | 4.5 | 0 | 71 | 13 |
| 19 | deusaderm | /blog/deusaderm | 755 | 5.3 | 6 | 70 | 8 |
| 20 | plenhyage | /blog/plenhyage-vs-rejuran | 765 | 4.1 | 8 | 68 | 6 |
| 21 | causes of stretch marks | /blog/stretch-mark | 675 | 9.3 | 0 | 68 | 12 |
| 22 | facial treatment | /treatments/facial-treatments | 675 | 10.3 | 0 | 68 | 12 |
| 23 | plinest | /blog/plinest-before-and-after | 650 | 7.4 | 3 | 62 | 9 |
| 24 | rejuran hb | /blog/rejuran-hb-the-skin-booster-for-sensitive-and-dry-skin | 639 | 5.7 | 2 | 62 | 10 |
| 25 | juvelook | /blog/juvelook-skin-booster | 626 | 6.3 | 4 | 59 | 7 |
| 26 | potenza | /blog/what-does-potenza-rf-microneedling-do | 597 | 8.5 | 2 | 58 | 9 |
| 27 | ellanse | /technology/ellanse | 535 | 6.5 | 1 | 52 | 9 |
| 28 | skin booster injection | /treatments/skin-booster | 516 | 9.7 | 0 | 52 | 9 |
| 29 | fotona laser before and after | /blog/fotona-laser-before-and-after | 522 | 9.4 | 1 | 51 | 9 |
| 30 | stretch marks | /blog/stretch-mark | 507 | 8.4 | 0 | 51 | 9 |
| 31 | slimming treatment | /concerns/body-slimming | 507 | 4.2 | 1 | 50 | 8 |
| 32 | hifu treatment malaysia | /treatments/hifu | 497 | 10.0 | 0 | 50 | 9 |
| 33 | potenza treatment | /blog/what-does-potenza-rf-microneedling-do | 494 | 10.4 | 0 | 49 | 9 |
| 34 | onda pro | /technology/onda-coolwaves | 508 | 6.3 | 3 | 48 | 6 |
| 35 | plinest injection | /blog/plinest-injection-treatment | 511 | 6.9 | 4 | 47 | 5 |
| 36 | hifu malaysia | /treatments/hifu | 476 | 10.1 | 1 | 47 | 8 |
| 37 | pigmentation treatment | /concerns/pigmentation | 476 | 6.3 | 1 | 47 | 8 |
| 38 | ultherapy prime | /blog/ultherapy-prime-vs-ultherapy | 465 | 14.9 | 1 | 46 | 8 |
| 39 | dark circle eye | /concerns/dark-eye-circles | 459 | 8.1 | 1 | 45 | 7 |
| 40 | lip filler | /blog/lip-filler-malaysia-types-cost-what-to-expect | 457 | 5.9 | 2 | 44 | 6 |

Top 40 non-brand total: gain @pos3 = 3,481; @site-CTR = 568. All non-brand unique queries: @pos3 = 9,314.

### 2b. Position 1–6, ≥300 impressions, CTR under half the position norm

Norm used: pos ≤1.5 25%, ≤2.5 15%, ≤3.5 10%, ≤4.5 8%, ≤5.5 6%, ≤6.5 5%. Gain = impr × norm − clicks. Low CTR at a good position usually means a weak title/meta, a SERP feature (AI Overview, map pack, images) absorbing clicks, or a wrong-intent page.

| Query | Page | Impr | Clicks | CTR | Pos | Norm | Gain to norm | Cluster |
|---|---|---|---|---|---|---|---|---|
| dark circles treatment | /concerns/dark-eye-circles | 974 | 0 | 0.00% | 1.5 | 25% | 244 | Dark eye circles |
| rejuran healer | /blog/rejuran-healer | 3,966 | 4 | 0.10% | 5.4 | 6% | 234 | Skin boosters (Rejuran/PN/Profhilo/Juvelook/exosome) |
| remedies for dark circles | /concerns/dark-eye-circles | 856 | 0 | 0.00% | 1.0 | 25% | 214 | Dark eye circles |
| sylfirm x | /blog/sylfirm-x-price-malaysia | 798 | 33 | 4.14% | 2.3 | 15% | 87 | RF microneedling (Potenza/Sylfirm) |
| kaiteki | /products | 1,185 | 8 | 0.68% | 4.3 | 8% | 87 | Brand (Kaiteki) |
| exosome treatment | /treatments/exosome-therapy | 549 | 6 | 1.09% | 2.4 | 15% | 76 | Skin boosters (Rejuran/PN/Profhilo/Juvelook/exosome) |
| kaiteki | /our-story | 677 | 1 | 0.15% | 3.5 | 10% | 67 | Brand (Kaiteki) |
| pico laser malaysia | /treatments/pico-laser | 807 | 0 | 0.00% | 4.2 | 8% | 65 | Pico laser |
| kaiteki | /locations | 684 | 5 | 0.73% | 3.0 | 10% | 63 | Brand (Kaiteki) |
| exosome therapy | /treatments/exosome-therapy | 668 | 6 | 0.90% | 3.0 | 10% | 61 | Skin boosters (Rejuran/PN/Profhilo/Juvelook/exosome) |
| nose thread lift | /blog/nose-thread-lift | 707 | 0 | 0.00% | 4.5 | 8% | 57 | Thread lift |
| kaiteki clinic | /locations | 601 | 6 | 1.00% | 2.8 | 10% | 54 | Brand (Kaiteki) |
| rf microneedling | /treatments/microneedling | 551 | 1 | 0.18% | 3.3 | 10% | 54 | RF microneedling (Potenza/Sylfirm) |
| plenhyage | /blog/plenhyage-vs-rejuran | 765 | 8 | 1.05% | 4.1 | 8% | 53 | Skin boosters (Rejuran/PN/Profhilo/Juvelook/exosome) |
| exosome | /treatments/exosome-therapy | 1,054 | 0 | 0.00% | 5.8 | 5% | 53 | Skin boosters (Rejuran/PN/Profhilo/Juvelook/exosome) |
| kaiteki | /treatments | 689 | 20 | 2.90% | 3.0 | 10% | 49 | Brand (Kaiteki) |
| kaiteki clinic | /treatments | 570 | 8 | 1.40% | 3.0 | 10% | 49 | Brand (Kaiteki) |
| kaiteki clinic | /concerns | 471 | 0 | 0.00% | 2.7 | 10% | 47 | Brand (Kaiteki) |
| kaiteki clinic | /locations/petaling-jaya | 313 | 0 | 0.00% | 2.5 | 15% | 47 | Brand (Kaiteki) |
| plinest injection | /technology/plinest | 455 | 0 | 0.00% | 3.5 | 10% | 46 | Skin boosters (Rejuran/PN/Profhilo/Juvelook/exosome) |
| slimming treatment | /concerns/body-slimming | 507 | 1 | 0.20% | 4.2 | 8% | 40 | Body slimming / fat |
| kaiteki bukit jalil | /ms/locations/bukit-jalil | 321 | 9 | 2.80% | 2.5 | 15% | 39 | Brand (Kaiteki) |
| deusaderm | /blog/deusaderm | 755 | 6 | 0.79% | 5.3 | 6% | 39 | Skin boosters (Rejuran/PN/Profhilo/Juvelook/exosome) |
| potenza | /technology/potenza | 536 | 8 | 1.49% | 3.7 | 8% | 35 | RF microneedling (Potenza/Sylfirm) |
| kaiteki clinic | /locations/mont-kiara | 346 | 0 | 0.00% | 2.6 | 10% | 35 | Brand (Kaiteki) |
| kaiteki | /locations/bukit-jalil | 330 | 0 | 0.00% | 2.6 | 10% | 33 | Brand (Kaiteki) |
| kaiteki clinic | /locations/southkey-johor-bahru | 317 | 16 | 5.05% | 2.4 | 15% | 32 | Brand (Kaiteki) |
| rejuran hb | /blog/rejuran-hb-the-skin-booster-for-sensitive-and-dry-skin | 639 | 2 | 0.31% | 5.7 | 5% | 30 | Skin boosters (Rejuran/PN/Profhilo/Juvelook/exosome) |
| kaiteki | /locations/petaling-jaya | 314 | 1 | 0.32% | 2.7 | 10% | 30 | Brand (Kaiteki) |
| kaiteki bukit jalil | www:/kuala-lumpur.php | 337 | 9 | 2.67% | 2.7 | 10% | 25 | Brand (Kaiteki) |
| lip filler malaysia | /blog/lip-filler-malaysia-types-cost-what-to-expect | 420 | 1 | 0.24% | 4.9 | 6% | 24 | Fillers / botox |
| lip filler | /blog/lip-filler-malaysia-types-cost-what-to-expect | 457 | 2 | 0.44% | 5.9 | 5% | 21 | Fillers / botox |
| yellow laser | /blog/pro-yellow-laser | 440 | 2 | 0.45% | 5.9 | 5% | 20 | Lasers misc (Fotona/CO2/M22/IPL/yellow) |
| 下颚线 | /zh/concerns/face-contouring | 335 | 0 | 0.00% | 4.8 | 6% | 20 | HIFU / Ultherapy / energy lifting & V-face |
| laser treatment for pigmentation | /concerns/pigmentation | 322 | 0 | 0.00% | 5.2 | 6% | 19 | Melasma / pigmentation |
| rejuran s | /blog/rejuran-i-vs-rejuran-s | 323 | 2 | 0.62% | 4.6 | 6% | 17 | Skin boosters (Rejuran/PN/Profhilo/Juvelook/exosome) |
| skin booster malaysia | /treatments/skin-booster | 304 | 2 | 0.66% | 4.6 | 6% | 16 | Skin boosters (Rejuran/PN/Profhilo/Juvelook/exosome) |
| microneedling malaysia | /treatments/microneedling | 346 | 1 | 0.29% | 5.9 | 5% | 16 | RF microneedling (Potenza/Sylfirm) |
| nose thread lift | /treatments/nose-thread-lift | 351 | 3 | 0.85% | 5.6 | 5% | 15 | Thread lift |
| juvelook skin booster | /blog/juvelook-skin-booster | 314 | 6 | 1.91% | 4.8 | 6% | 13 | Skin boosters (Rejuran/PN/Profhilo/Juvelook/exosome) |

---
## 3. Cannibalisation (2026-11-06 → 2026-12-03)

Queries with ≥100 total impressions where 2+ kaiteki.my URLs each hold ≥20 impressions and ≥10% of the query's impressions (fragment URLs collapsed; zh/ms versions of the same page count as separate URLs). Sorted by total impressions; top 80 shown of 333 .

| Query | Total impr | URLs (impr / clicks / pos) | Type |
|---|---|---|---|
| kaiteki | 6,432 | /products (1185/8/4.3)<br>/ (828/115/2.6)<br>/treatments (689/20/3.0)<br>/locations (684/5/3.0)<br>/our-story (677/1/3.5) | brand query: sitelinks, not real cannibalisation |
| kaiteki clinic | 5,017 | / (663/65/2.5)<br>/locations (601/6/2.8)<br>/treatments (570/8/3.0) | brand query: sitelinks, not real cannibalisation |
| pico laser | 3,839 | /blog/pico-laser (1536/1/13.8)<br>/treatments/pico-laser (971/2/8.0)<br>/blog/pico-laser-vs-carbon-laser (565/2/12.5) | blog vs money page |
| hifu treatment | 2,649 | /blog/hifu (1904/0/13.3)<br>/treatments/hifu (727/0/11.9) | blog vs money page |
| kaiteki bukit jalil | 2,080 | www:/kuala-lumpur.php (337/9/2.7)<br>/ms/locations/bukit-jalil (321/9/2.5)<br>/ (232/3/6.1) | brand query: sitelinks, not real cannibalisation |
| kaiteki clinic jb | 1,919 | /johor.php (263/12/1.4)<br>/locations/southkey-johor-bahru (261/12/1.5)<br>/locations/pelangi-johor-bahru (261/1/3.1)<br>/ (260/1/4.5)<br>/doctors (257/0/6.8)<br>/locations (256/0/4.8) | brand query: sitelinks, not real cannibalisation |
| kaiteki cheras | 1,756 | / (292/5/2.0)<br>/ms/locations/cheras (273/15/2.0)<br>/locations/cheras (228/5/5.6)<br>/doctors (187/2/5.2) | brand query: sitelinks, not real cannibalisation |
| kaiteki ss2 | 1,720 | /locations/petaling-jaya (272/15/1.5)<br>www:/petaling-jaya.php (272/12/2.3)<br>www:/promo (272/2/2.4)<br>/our-story (267/4/3.8)<br>/locations (255/0/8.3) | brand query: sitelinks, not real cannibalisation |
| pico laser treatment | 1,635 | /blog/pico-laser (1155/6/9.2)<br>/treatments/pico-laser (269/0/28.1) | blog vs money page |
| plinest | 1,542 | /blog/plinest-before-and-after (650/3/7.4)<br>/blog/plinest-injection-treatment (442/3/8.1)<br>/technology/plinest (420/1/9.5) | blog vs money page |
| ultherapy malaysia | 1,400 | /blog/ultherapy-malaysia (502/0/20.5)<br>/treatments/ultherapy (321/0/17.4)<br>/blog/ultherapy-prime (199/0/36.0)<br>/technology/ultherapy-system (194/1/66.7) | blog vs money page |
| plinest injection | 1,339 | /blog/plinest-injection-treatment (511/4/6.9)<br>/technology/plinest (455/0/3.5)<br>/blog/plinest-before-and-after (349/1/9.1) | blog vs money page |
| skin tag removal | 1,331 | /concerns/skin-tags-moles (754/0/8.7)<br>/blog/skin-tag-removal-malaysia (562/1/6.9) | blog vs money page |
| profhilo | 1,329 | /blog/profhilo (780/2/10.3)<br>/blog/profhilo-benefits (303/0/10.7)<br>/blog/profhilo-before-and-after (198/0/20.4) | blog vs blog |
| v shape face | 1,289 | /blog/how-to-get-v-shape-face (747/0/6.4)<br>/blog/v-shape-face (542/0/9.0) | blog vs blog |
| nose thread lift | 1,255 | /blog/nose-thread-lift (707/0/4.5)<br>/treatments/nose-thread-lift (351/3/5.6)<br>/blog/rhinoplasty-vs-nose-thread-lift (197/0/36.8) | blog vs money page |
| potenza | 1,137 | /blog/what-does-potenza-rf-microneedling-do (597/2/8.5)<br>/technology/potenza (536/8/3.7) | blog vs money page |
| sylfirm x | 1,117 | /blog/sylfirm-x-price-malaysia (798/33/2.3)<br>/technology/sylfirm-x (213/1/14.0) | blog vs money page |
| deusaderm | 1,107 | /blog/deusaderm (755/6/5.3)<br>/blog/deusaderm-collagen-boosting-injectable (337/1/6.6) | blog vs blog |
| pico laser malaysia | 1,037 | /treatments/pico-laser (807/0/4.2)<br>/technology/picosure (132/0/20.1) | money page vs money page |
| ultherapy | 959 | /blog/ultherapy-vs-hifu-difference-which-suits-you (354/2/6.9)<br>/blog/ultherapy-malaysia (273/0/14.0)<br>/treatments/ultherapy (168/0/33.1)<br>/technology/ultherapy-system (110/0/60.8) | blog vs money page |
| kaiteki pelangi | 941 | www:/ (132/5/3.4)<br>/locations/pelangi-johor-bahru (114/1/4.1)<br>/ms/locations/pelangi-johor-bahru (111/2/3.5) | brand query: sitelinks, not real cannibalisation |
| aesthetic clinic | 938 | /locations/mont-kiara (219/2/15.2)<br>/ (135/0/21.6)<br>/locations/petaling-jaya (128/0/21.9)<br>/locations/kota-kemuning (126/1/16.2)<br>/locations/bukit-jalil (125/2/16.9) | money page vs money page |
| ellanse | 894 | /technology/ellanse (535/1/6.5)<br>/blog/ellanse (179/0/20.0)<br>/blog/ellanse-filler-price (171/0/11.3) | blog vs money page |
| rf microneedling skin texture treatment malaysia | 862 | /treatments/microneedling (377/0/22.5)<br>/technology/morpheus8 (161/0/39.2)<br>/technology/sylfirm-x (138/0/40.5)<br>/ms/treatments/microneedling (90/0/51.2) | money page vs money page |
| juvelook | 842 | /blog/juvelook-skin-booster (626/4/6.3)<br>/technology/juvelook (198/0/13.2) | blog vs money page |
| skin booster | 828 | /blog/skin-booster (376/0/16.9)<br>/treatments/skin-booster (228/1/13.6)<br>/blog/skin-booster-vs-microneedling (218/1/8.5) | blog vs money page |
| picosure laser | 820 | /blog/picosure-laser (334/1/8.4)<br>/blog/picosure-laser-vs-picolaser-which-is-right-for-you (197/0/10.1)<br>/technology/picosure (138/2/30.4) | blog vs money page |
| kaiteki mont kiara | 797 | /locations/mont-kiara (140/7/1.5)<br>www:/mont-kiara.php (138/1/3.0)<br>/our-story (137/0/6.5)<br>/ (118/1/3.7)<br>/doctors (108/1/7.6)<br>/locations (100/0/8.8) | brand query: sitelinks, not real cannibalisation |
| hifu | 776 | /blog/hifu (388/0/15.6)<br>/treatments/hifu (274/0/10.9) | blog vs money page |
| ultherapy prime | 776 | /blog/ultherapy-prime-vs-ultherapy (465/1/14.9)<br>/blog/ultherapy-prime (217/0/16.1)<br>/technology/ultherapy-system (88/0/78.5) | blog vs money page |
| potenza treatment | 769 | /blog/what-does-potenza-rf-microneedling-do (494/0/10.4)<br>/technology/potenza (240/8/3.6) | blog vs money page |
| fotona laser | 749 | /treatments/fotona-4d (424/0/25.2)<br>/blog/fotona-4d-laser (219/1/7.9)<br>/blog/fotona-laser-before-and-after (85/0/12.4) | blog vs money page |
| skin tag | 733 | /concerns/skin-tags-moles (374/0/9.4)<br>/blog/skin-tag-removal-malaysia (356/0/9.4) | blog vs money page |
| kaiteki skin aesthetic clinic | 726 | / (104/11/2.0)<br>/locations (100/0/2.4)<br>/treatments (94/2/2.5)<br>/locations/southkey-johor-bahru (74/3/2.0) | brand query: sitelinks, not real cannibalisation |
| ultherapy prime skin tightening treatment kuala lumpur | 709 | /blog/ultherapy-prime (196/0/11.4)<br>/blog/ultherapy-malaysia (173/0/23.5)<br>/treatments/ultherapy (164/0/58.5)<br>/technology/ultherapy-system (163/0/52.2) | blog vs money page |
| v shape face treatment | 708 | /blog/v-shape-face (427/0/12.5)<br>/blog/how-to-get-v-shape-face (281/0/9.6) | blog vs blog |
| kaiteki jb | 707 | /johor.php (98/8/3.5)<br>/locations/southkey-johor-bahru (98/7/1.4)<br>/locations/pelangi-johor-bahru (98/1/3.5)<br>/doctors (98/0/6.7)<br>/locations (93/0/5.3)<br>/ (91/0/4.8) | brand query: sitelinks, not real cannibalisation |
| silk peel facial | 681 | /blog/silk-peel-facial (270/1/6.5)<br>/technology/silkpeel (159/2/19.2)<br>/blog/silkpeel-vs-hydrafacial (84/0/16.7)<br>/blog/silkpeel-vs-other-facials-whats-the-difference (73/0/49.1)<br>/blog/silkpeel-dermalinfusion (69/0/35.1) | blog vs money page |
| kaiteki southkey | 664 | /locations/southkey-johor-bahru (121/6/1.5)<br>/ (121/0/4.2)<br>/johor.php (119/8/2.1)<br>/doctors (112/2/8.1)<br>/locations (110/1/4.9) | brand query: sitelinks, not real cannibalisation |
| fat freezing treatment | 659 | /technology/coolsculpting (278/0/8.8)<br>/blog/fat-freezing-therapy (259/0/16.5)<br>/treatments/fat-freezing (93/0/87.6) | blog vs money page |
| skin booster treatment | 644 | /treatments/skin-booster (342/0/13.8)<br>/blog/skin-booster (297/0/14.1) | blog vs money page |
| hifu treatment malaysia | 642 | /treatments/hifu (497/0/10.0)<br>/ms/treatments/hifu (99/0/63.1) | locale duplicates |
| co2 laser malaysia | 632 | /treatments/resurfacing-laser (231/2/14.0)<br>/technology/fractional-co2 (178/0/22.1)<br>/treatments (139/0/40.1)<br>/blog/co2-fractional-laser (83/0/30.8) | blog vs money page |
| ultherapy prime non-invasive skin lifting treatment kuala lumpur | 623 | /blog/ultherapy-prime (184/0/9.7)<br>/technology/ultherapy-system (148/0/30.6)<br>/blog/ultherapy-malaysia (141/0/35.1)<br>/treatments/ultherapy (136/0/64.7) | blog vs money page |
| profhilo treatment | 593 | /blog/profhilo (281/0/17.4)<br>/blog/profhilo-benefits (212/0/21.5)<br>/blog/profhilo-before-and-after (99/0/12.8) | blog vs blog |
| hifu malaysia | 582 | /treatments/hifu (476/1/10.1)<br>/ms/treatments/hifu (69/0/11.3) | locale duplicates |
| kaiteki kota kemuning | 580 | www:/shah-alam.php (84/3/2.8)<br>/ms/locations/kota-kemuning (81/0/2.4)<br>/doctors (71/0/9.6)<br>/ms (64/0/3.9)<br>/ms/locations (64/0/6.2) | brand query: sitelinks, not real cannibalisation |
| aesthetic clinic malaysia | 579 | / (426/0/16.3)<br>/treatments (148/1/48.8) | money page vs money page |
| 水光针 | 560 | /zh/treatments/skin-booster (290/1/5.7)<br>/zh/blog/skin-booster-vs-microneedling (250/3/5.2) | blog vs money page |
| aesthetic clinic near me | 553 | /locations/petaling-jaya (128/2/8.8)<br>/ (104/1/36.9)<br>/locations/mont-kiara (92/2/14.8)<br>/locations/kota-kemuning (61/0/11.5) | money page vs money page |
| v shape treatment | 551 | /blog/v-shape-face (309/0/16.9)<br>/blog/how-to-get-v-shape-face (242/0/9.1) | blog vs blog |
| aesthetic clinic jb | 545 | /locations/southkey-johor-bahru (323/5/8.8)<br>/locations/pelangi-johor-bahru (140/0/29.2) | money page vs money page |
| plinest skin booster | 537 | /technology/plinest (261/2/7.3)<br>/blog/plinest-before-and-after (188/1/7.3) | blog vs money page |
| plinest treatment | 537 | /blog/plinest-before-and-after (208/0/7.1)<br>/blog/plinest-injection-treatment (208/0/17.3)<br>/technology/plinest (91/0/67.5) | blog vs money page |
| estetik | 522 | /ms (192/0/9.7)<br>/ms/blog (187/0/9.1)<br>/ms/treatments (126/0/10.0) | blog vs money page |
| fat freezing malaysia | 517 | /treatments/fat-freezing (164/0/16.8)<br>/technology/coolsculpting (145/0/5.0)<br>/blog/fat-freezing-therapy (127/0/28.0)<br>/concerns/body-slimming (77/0/49.5) | blog vs money page |
| hydrafacial | 516 | /blog/hydrafacial-ultimate-guide-to-clear-glowing-skin (404/0/8.3)<br>/technology/hydrafacial (102/1/16.1) | blog vs money page |
| skin clinic johor bahru | 514 | /locations/southkey-johor-bahru (336/0/14.6)<br>/locations/pelangi-johor-bahru (145/0/27.6) | money page vs money page |
| rejuran | 509 | /blog/rejuran-healer (377/0/29.5)<br>/technology/rejuran (75/0/9.9) | blog vs money page |
| yellow laser | 499 | /blog/pro-yellow-laser (440/2/5.9)<br>/technology/pro-yellow (57/0/26.5) | blog vs money page |
| ellanse filler | 499 | /blog/ellanse-filler-price (223/1/4.8)<br>/blog/ellanse (188/0/12.3)<br>/technology/ellanse (84/0/26.9) | blog vs money page |
| co2 laser | 492 | /blog/co2-fractional-laser (262/1/8.1)<br>/blog/pico-laser-vs-co2-laser (105/0/10.5)<br>/technology/fractional-co2 (61/0/39.7) | blog vs money page |
| face lifting treatment malaysia | 474 | /concerns/face-lifting (278/0/16.8)<br>/treatments (115/0/71.3)<br>/concerns/aging (64/0/24.5) | money page vs money page |
| pigmentation | 473 | /concerns/pigmentation (334/0/8.6)<br>/blog/melasma-vs-pigmentation (131/0/8.0) | blog vs money page |
| density radiofrequency skin laxity treatment sagging skin malaysia | 460 | /blog/density-treatment (184/0/5.9)<br>/treatments/radiofrequency (94/0/39.0)<br>/concerns/aging (80/0/57.4) | blog vs money page |
| 黄金微针 | 454 | /zh/treatments/microneedling (202/12/3.2)<br>/zh/technology/sylfirm-x (140/6/2.1)<br>/zh/technology/potenza (107/4/3.0) | money page vs money page |
| aesthetic clinic kuala lumpur | 451 | / (218/0/17.9)<br>/locations/mont-kiara (128/0/71.3)<br>/locations/bukit-jalil (102/0/9.0) | money page vs money page |
| microneedling malaysia | 450 | /treatments/microneedling (346/1/5.9)<br>/ms/treatments/microneedling (81/0/9.0) | locale duplicates |
| ellanse malaysia | 448 | /blog/ellanse-filler-price (186/0/11.4)<br>/technology/ellanse (178/0/4.3)<br>/blog/ellanse (72/0/31.6) | blog vs money page |
| m22 laser | 445 | /blog/lumenis-m22-laser (359/6/10.2)<br>/technology/m22-ipl (84/0/6.1) | blog vs money page |
| hair loss treatment malaysia | 444 | /concerns/hair-loss (236/0/29.8)<br>/blog/hair-loss-treatment-malaysia-options-how-to-choose (208/1/11.6) | blog vs money page |
| nose thread | 434 | /blog/nose-thread-lift (283/0/3.1)<br>/treatments/nose-thread-lift (120/2/4.8) | blog vs money page |
| kaiteki skin aesthetic clinic \|\| southkey, johor bahru | 428 | /locations/southkey-johor-bahru (68/4/1.4)<br>/ (68/0/3.3)<br>/doctors (66/0/5.3)<br>/locations (65/0/6.3)<br>/johor.php (62/3/1.9) | brand query: sitelinks, not real cannibalisation |
| aesthetic clinic johor bahru | 428 | /locations/southkey-johor-bahru (266/1/15.8)<br>/locations/pelangi-johor-bahru (116/0/28.2) | money page vs money page |
| sculptra anti aging aesthetic treatment malaysia | 425 | /technology/sculptra (246/0/16.5)<br>/blog/sculptra-treatment-for-facial-rejuvenation (163/0/12.4) | blog vs money page |
| dark eye circle treatment | 421 | /concerns/dark-eye-circles (369/1/16.8)<br>/blog/dark-eye-circles (52/0/25.0) | blog vs money page |
| oligio | 420 | /blog/oligio-x-malaysia-the-next-gen-rf-lifting-treatment-thats-taking-over (185/1/3.3)<br>/blog/oligio-treatment (101/0/11.7)<br>/blog/oligio-vs-density (69/0/8.9) | blog vs blog |
| pico laser for pigmentation | 417 | /treatments/pico-laser (264/0/2.2)<br>/blog/pico-laser (145/0/24.3) | blog vs money page |
| oligio x | 413 | /blog/oligio-x-malaysia-the-next-gen-rf-lifting-treatment-thats-taking-over (263/7/2.4)<br>/blog/xerf-vs-oligio-vs-density (63/0/5.1)<br>/technology/oligio (48/0/26.6) | blog vs money page |

Note: EN and MS location pages split several branch queries (e.g. Cheras: EN /locations/cheras Oct 58 → Nov 29 clicks while /ms/locations/cheras took 25 in Nov). Check hreflang/canonical on locale location pages.

Type counts across all 333 cannibalised queries: {'brand query: sitelinks, not real cannibalisation': 25, 'blog vs money page': 173, 'blog vs blog': 26, 'money page vs money page': 97, 'locale duplicates': 12}

---
## 4. Topic clusters (striking-distance queries, deduplicated per query)

| Cluster | # queries | Impr (28d) | Clicks | Est. gain @pos3 | Top ranking pages (impr) | Page that should own it |
|---|---|---|---|---|---|---|
| Skin boosters (Rejuran/PN/Profhilo/Juvelook/exosome) | 44 | 18,075 | 67 | 1,742 | /blog/rejuran-healer (4,235); /treatments/exosome-therapy (1,673); /blog/profhilo-before-and-after (1,358) | /treatments/skin-booster (hub) + /technology/rejuran, /technology/profhilo, /technology/plinest, /technology/juvelook for brand queries; /treatments/exosome-therapy for exosome |
| HIFU / Ultherapy / energy lifting & V-face | 48 | 13,625 | 28 | 1,336 | /blog/hifu (2,955); /blog/alma-titanium-lifting (1,958); /treatments/hifu (1,085) | /treatments/hifu (HIFU), /treatments/ultherapy (Ultherapy), /concerns/face-lifting + /concerns/face-contouring (V-face, lifting) |
| Pico laser | 26 | 7,368 | 18 | 719 | /blog/pico-laser (3,538); /treatments/pico-laser (1,648); /blog/pico-laser-vs-carbon-laser (672) | /treatments/pico-laser |
| Acne / acne scars | 22 | 6,160 | 12 | 605 | /blog/accutane-malaysia (2,495); /concerns/acne (869); /blog/keloid-scar-treatment-malaysia (852) | /concerns/acne-scars (scars), /concerns/acne (acne, Accutane) |
| Melasma / pigmentation | 20 | 5,603 | 4 | 557 | /concerns/pigmentation (1,898); /ms/blog/melasma-vs-pigmentation (1,578); /blog/skin-brightening-treatment (724) | /concerns/pigmentation, /concerns/melasma |
| Fillers / botox | 23 | 5,548 | 22 | 534 | /zh/blog/nasolabial-folds (1,508); /blog/lip-filler-malaysia-types-cost-what-to-expect (1,294); /blog/dermal-fillers (459) | /treatments/dermal-fillers, /treatments/botulinum-toxin |
| Body slimming / fat | 21 | 5,456 | 51 | 493 | /technology/onda-coolwaves (1,810); /concerns/body-slimming (1,430); /technology/coolsculpting (793) | /concerns/body-slimming, /technology/onda-coolwaves, /treatments/fat-freezing |
| RF microneedling (Potenza/Sylfirm) | 16 | 4,831 | 38 | 445 | /blog/what-does-potenza-rf-microneedling-do (2,117); /blog/sylfirm-x-before-and-after (861); /technology/sylfirm-x (547) | /treatments/microneedling + /technology/potenza, /technology/sylfirm-x |
| Location / branch | 24 | 4,242 | 14 | 411 | /locations/petaling-jaya (1,225); /locations/southkey-johor-bahru (1,025); /ms/locations/bukit-jalil (334) | /locations/<branch> |
| Facials / peels | 18 | 3,338 | 6 | 328 | /treatments/facial-treatments (1,273); /blog/hydrafacial-ultimate-guide-to-clear-glowing-skin (794); /blog/silk-peel-facial (410) | /treatments/facial-treatments |
| Lasers misc (Fotona/CO2/M22/IPL/yellow) | 16 | 3,494 | 21 | 328 | /blog/pro-yellow-laser (1,097); /blog/fotona-laser-before-and-after (522); /blog/co2-fractional-laser (385) | /treatments/resurfacing-laser, /treatments/fotona-4d, /technology/pro-yellow, /technology/m22-ipl |
| Collagen stimulators (Sculptra/Ellanse/Radiesse) | 13 | 2,903 | 9 | 282 | /technology/sculptra (615); /technology/ellanse (535); /blog/radiesse (480) | /treatments/bio-stimulator + /technology/sculptra, /technology/ellanse, /technology/radiesse |
| Brand (Kaiteki) | 10 | 2,865 | 19 | 267 | /products (1,185); / (716); /locations/pelangi-johor-bahru (344) | / (homepage) and /locations |
| Dark eye circles | 14 | 2,701 | 6 | 264 | /concerns/dark-eye-circles (2,586); /zh/concerns/dark-eye-circles (115) | /concerns/dark-eye-circles (+ /treatments/panda-eye-treatment) |
| Stretch marks | 6 | 2,103 | 1 | 210 | /blog/stretch-mark (2,103) | no money page exists; /blog/stretch-mark is the only ranking URL |
| Hair loss | 7 | 1,873 | 1 | 188 | /blog/hair-loss-treatment-malaysia-options-how-to-choose (1,005); /zh/concerns/hair-loss (321); /blog/hair-transplant-everything-you-should-know (320) | /concerns/hair-loss |
| Skin tags / moles / warts | 7 | 1,906 | 3 | 187 | /concerns/skin-tags-moles (1,590); /zh/concerns/skin-tags-moles (316) | /concerns/skin-tags-moles |
| Thread lift | 6 | 1,452 | 2 | 143 | /blog/nose-thread-lift (837); /blog/face-thread-lift (495); /treatments/nose-thread-lift (120) | /treatments/nose-thread-lift vs /blog/nose-thread-lift (choose one) |
| Generic aesthetic clinic | 5 | 1,178 | 2 | 116 | / (642); /locations/mont-kiara (219); /ms (192) | / (homepage) for national; /locations/<branch> for city terms |
| Tattoo removal | 4 | 822 | 6 | 76 | /concerns/tattoo-removal (667); /zh/concerns/tattoo-removal (155) | /concerns/tattoo-removal |
| Double eyelid | 5 | 754 | 5 | 70 | /blog/double-eyelid-suture (394); /zh/treatments/double-eyelid (206); /treatments/double-eyelid (154) | /treatments/double-eyelid (blog/double-eyelid-suture currently outranks it) |
| Pores / skin texture | 5 | 699 | 1 | 68 | /concerns/enlarged-pores (468); /zh/concerns/enlarged-pores (121); /ms/concerns/enlarged-pores (110) | /concerns/enlarged-pores |
| Laser hair removal | 3 | 647 | 3 | 62 | /blog/diode-laser-hair-removal (525); /blog/epilation-vs-hair-removal (122) | /treatments/laser-hair-removal (not in the ranking set; blog posts rank instead) |
| Doctors (named) | 4 | 566 | 0 | 56 | /doctors (169); /ms/doctors/dr-chew-yuhhui (141); /doctors/dr-say-wei-xian (131) | /doctors/<slug> |
| Wrinkles / anti-ageing | 2 | 540 | 1 | 53 | /concerns/fine-lines-wrinkles (401); /zh/concerns/fine-lines-wrinkles (139) | /concerns/fine-lines-wrinkles |
| Sweating | 3 | 440 | 4 | 41 | /ms/concerns/excessive-sweating (440) | /concerns/excessive-sweating |

---
## 5. Locale traction (Nov 1–30 2026)


### /zh/ — page-level: 673 clicks, 45,283 impressions, 119 URLs with impressions, 90 with ≥1 click (Oct: see §1b)

Top 15 pages:

| Page | Clicks | Impr | CTR | Pos |
|---|---|---|---|---|
| /zh/concerns/skin-tags-moles | 45 | 1,608 | 2.8% | 5.0 |
| /zh/treatments/microneedling | 44 | 853 | 5.2% | 4.3 |
| /zh/technology/onda-coolwaves | 29 | 691 | 4.2% | 3.6 |
| /zh/treatments/double-eyelid | 26 | 1,180 | 2.2% | 5.1 |
| /zh/technology/m22-ipl | 24 | 694 | 3.5% | 5.4 |
| /zh/technology/plinest | 21 | 475 | 4.4% | 3.4 |
| /zh/blog/skin-booster-vs-microneedling | 20 | 1,043 | 1.9% | 4.7 |
| /zh/technology/potenza | 20 | 533 | 3.8% | 4.6 |
| /zh/technology/sylfirm-x | 20 | 599 | 3.3% | 4.1 |
| /zh/blog/after-facial-laser-aftercare | 19 | 1,026 | 1.8% | 5.7 |
| /zh/concerns/acne-scars | 19 | 923 | 2.1% | 4.0 |
| /zh/concerns/enlarged-pores | 19 | 1,173 | 1.6% | 5.3 |
| /zh/treatments/pico-laser | 18 | 1,609 | 1.1% | 6.0 |
| /zh/concerns/hair-loss | 17 | 2,603 | 0.7% | 6.7 |
| /zh/treatments/exosome-therapy | 17 | 823 | 2.1% | 5.4 |

Top 15 queries by clicks (query+page rows on /zh/ pages; query-level total = 155 clicks):

| Query | Clicks | Impr | Avg pos (impr-weighted) | Main page |
|---|---|---|---|---|
| 黄金微针 | 22 | 446 | 2.7 | /zh/treatments/microneedling |
| 水光针 | 5 | 591 | 5.6 | /zh/treatments/skin-booster |
| onda是什么 | 5 | 176 | 4.0 | /zh/technology/onda-coolwaves |
| 外泌体 | 5 | 82 | 3.1 | /zh/treatments/exosome-therapy |
| 法令纹 | 2 | 994 | 6.3 | /zh/blog/nasolabial-folds |
| 医美 | 2 | 283 | 6.8 | /zh |
| 点痣 | 2 | 185 | 4.3 | /zh/concerns/skin-tags-moles |
| 纹身 | 2 | 137 | 10.4 | /zh/concerns/tattoo-removal |
| 微针 | 2 | 117 | 4.6 | /zh/treatments/microneedling |
| kaiteki cheras | 2 | 110 | 7.2 | /zh/our-story |
| 黃金微針 | 2 | 54 | 3.5 | /zh/treatments/microneedling |
| 激光脱毛 | 2 | 49 | 4.0 | /zh/treatments/laser-hair-removal |
| 割双眼皮 | 2 | 45 | 2.4 | /zh/treatments/double-eyelid |
| profhilo是什么 | 2 | 41 | 5.7 | /zh/technology/profhilo |
| 点阵激光 | 2 | 37 | 4.4 | /zh/treatments/resurfacing-laser |

Top 15 queries by impressions on /zh/ pages:

| Query | Clicks | Impr | Avg pos | Main page |
|---|---|---|---|---|
| 法令纹 | 2 | 994 | 6.3 | /zh/blog/nasolabial-folds |
| 水光针 | 5 | 591 | 5.6 | /zh/treatments/skin-booster |
| 黄金微针 | 22 | 446 | 2.7 | /zh/treatments/microneedling |
| 下颚线 | 0 | 297 | 4.7 | /zh/concerns/face-contouring |
| 医美 | 2 | 283 | 6.8 | /zh |
| 脸颊 | 0 | 249 | 3.8 | /zh/concerns/face-contouring |
| 双眼皮 | 1 | 226 | 4.4 | /zh/treatments/double-eyelid |
| 法令纹怎么消除 | 0 | 208 | 6.6 | /zh/blog/nasolabial-folds |
| 胎记 | 0 | 202 | 7.3 | /zh/concerns/birthmark |
| 点痣 | 2 | 185 | 4.3 | /zh/concerns/skin-tags-moles |
| 头发 | 0 | 181 | 9.3 | /zh/concerns/hair-loss |
| onda是什么 | 5 | 176 | 4.0 | /zh/technology/onda-coolwaves |
| 黄褐斑 | 0 | 173 | 6.6 | /zh/concerns/melasma |
| 暗疮 | 0 | 167 | 6.0 | /zh/concerns/acne |
| pico laser是什么 | 1 | 158 | 2.3 | /zh/treatments/pico-laser |

### /ms/ — page-level: 515 clicks, 66,182 impressions, 120 URLs with impressions, 89 with ≥1 click (Oct: see §1b)

Top 15 pages:

| Page | Clicks | Impr | CTR | Pos |
|---|---|---|---|---|
| /ms/blog/after-facial-laser-aftercare | 38 | 920 | 4.1% | 5.2 |
| /ms/concerns/excessive-sweating | 33 | 5,389 | 0.6% | 7.1 |
| /ms/locations/kota-kinabalu | 31 | 1,958 | 1.6% | 6.4 |
| /ms/locations/cheras | 25 | 1,075 | 2.3% | 6.5 |
| /ms/blog/darkening-after-laser | 19 | 493 | 3.9% | 3.9 |
| /ms/concerns/birthmark | 19 | 1,477 | 1.3% | 5.8 |
| /ms/locations/bukit-jalil | 18 | 1,430 | 1.3% | 6.1 |
| /ms/concerns/skin-tags-moles | 17 | 2,080 | 0.8% | 6.3 |
| /ms/blog/melasma-vs-pigmentation | 14 | 3,355 | 0.4% | 7.4 |
| /ms/locations/kota-kemuning | 14 | 1,616 | 0.9% | 7.3 |
| /ms/blog/nasolabial-folds | 13 | 457 | 2.8% | 5.2 |
| /ms/concerns/dark-eye-circles | 12 | 1,633 | 0.7% | 6.2 |
| /ms/blog/fat-freezing-aftercare | 11 | 132 | 8.3% | 3.9 |
| /ms/concerns/enlarged-pores | 11 | 1,317 | 0.8% | 5.9 |
| /ms/locations/pelangi-johor-bahru | 10 | 2,216 | 0.4% | 7.2 |

Top 15 queries by clicks (query+page rows on /ms/ pages; query-level total = 104 clicks):

| Query | Clicks | Impr | Avg pos (impr-weighted) | Main page |
|---|---|---|---|---|
| kaiteki cheras | 17 | 899 | 5.5 | /ms/locations/cheras |
| kaiteki bukit jalil | 12 | 1,007 | 6.2 | /ms/locations/bukit-jalil |
| berpeluh | 12 | 150 | 9.5 | /ms/concerns/excessive-sweating |
| 4d | 8 | 3,036 | 10.7 | /ms/technology/fotona-sp-dynamis |
| facial kota kemuning | 5 | 65 | 2.4 | /ms/locations/kota-kemuning |
| ya | 3 | 43 | 3.7 | /ms/concerns/hair-loss |
| jenis masalah kulit muka | 3 | 29 | 3.7 | /ms/concerns |
| kaiteki pelangi | 2 | 423 | 5.1 | /ms/locations/pelangi-johor-bahru |
| kaiteki clinic pelangi | 2 | 149 | 5.9 | /ms/locations/pelangi-johor-bahru |
| skin clinic near me | 2 | 11 | 4.5 | /ms/locations/kota-kinabalu |
| apa itu sculptra | 2 | 5 | 2.8 | /ms/technology/sculptra |
| newest booster | 2 | 4 | 5.0 | /ms/technology/plinest |
| kaiteki kota kemuning | 1 | 331 | 5.8 | /ms/locations/kota-kemuning |
| klinik estetik | 1 | 223 | 13.2 | /ms |
| bukit jalil clinic | 1 | 177 | 5.5 | /ms/locations/bukit-jalil |

Top 15 queries by impressions on /ms/ pages:

| Query | Clicks | Impr | Avg pos | Main page |
|---|---|---|---|---|
| 4d | 8 | 3,036 | 10.7 | /ms/technology/fotona-sp-dynamis |
| jeragat | 0 | 1,301 | 9.8 | /ms/blog/melasma-vs-pigmentation |
| kaiteki bukit jalil | 12 | 1,007 | 6.2 | /ms/locations/bukit-jalil |
| kaiteki cheras | 17 | 899 | 5.5 | /ms/locations/cheras |
| estetik | 0 | 627 | 9.5 | /ms |
| kaiteki pelangi | 2 | 423 | 5.1 | /ms/locations/pelangi-johor-bahru |
| kaiteki kota kemuning | 1 | 331 | 5.8 | /ms/locations/kota-kemuning |
| parut jerawat | 0 | 317 | 9.0 | /ms/concerns/acne-scars |
| tanda lahir | 0 | 288 | 6.1 | /ms/concerns/birthmark |
| klinik kecantikan | 0 | 267 | 19.2 | /ms/locations/cheras |
| klinik kota kemuning | 0 | 263 | 7.8 | /ms/locations/kota-kemuning |
| pigmentasi | 0 | 244 | 8.1 | /ms/concerns/pigmentation |
| rf microneedling skin texture treatment malaysia | 0 | 238 | 37.3 | /ms/treatments/microneedling |
| klinik estetik | 1 | 223 | 13.2 | /ms |
| jerawat | 0 | 213 | 16.9 | /ms/concerns/acne |