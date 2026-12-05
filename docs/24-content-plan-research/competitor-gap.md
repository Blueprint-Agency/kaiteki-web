# Competitor keyword-gap analysis — kaiteki.my (Malaysia, EN)

> Built 2026-12-05 for the Dec 2026–Mar 2027 content schedule (goal: double organic clicks by Mar 2027). Every number below comes from data pulled in this session (Ubersuggest MY/en, plus one Google Search Console export used only as a cross-check). **Ubersuggest volumes, SD and traffic are third-party estimates: treat them as directional. A volume of 0 or a missing keyword does not mean there is no demand.**

## 0. Method and limits (read first)

- **Competitor set.** `competitors` for kaiteki.my (locId 2458) returned 15 domains. Picked the 7 strongest *clinic* domains by estimated MY traffic/keyword count: cliniccleo.com (primary benchmark, also in docs/03a), drchongclinic.com (03a), clinicrx.com.my (03a), cliqueclinic.com, o2klinik.com, herclinic.my, peterchngskinspecialist.com (a skin-specialist clinic; stands in for the dermatologist tier, e.g. Ko Skin).
- **Not used:** publishers/hospitals (mayoclinic.org, healthline.com, nih.gov, clevelandclinic.org); aggregators **erufucare.com** (DA 27, 33,445 kw, 174 shared kw with Kaiteki: the most overlap of any domain) and **whatclinic.com** (DA 54); small clinics drplus.asia (DA 15, 1,875 kw) and lyvin.com.my (386 kw). 03a names A Klinik, Dr Abby, Ko Skin Specialist and Southern Pixel; Ubersuggest did not list them as competitors and their domains were not verified here (a web-search attempt failed on credits). `aklinik.com.my` did appear at #23 in the `skin tag` SERP.
- **Data pulled.** `domain_keywords` (organic, MY, en): top 200 rows each for the 7 competitors (Ubersuggest’s default sort, by traffic) and all 460 rows Ubersuggest returned for kaiteki.my (3 pages; the overview claims 1,592 keywords, so ~1,100 Kaiteki rankings are not visible through this endpoint).
- **Gap rule.** Keyword volume ≥70, at least one competitor at position ≤20, kaiteki.my not at ≤20 in its 460 rows (or absent). Because only each competitor’s top 200 rows were pulled, the effective volume floor came out at **140**: no row between 70 and 139 survived. Long-tail gaps exist that this pull cannot see.
- **Kaiteki “absent” is weaker evidence than competitor “present”.** Cross-checks: (a) GSC `sc-domain:kaiteki.my`, top 500 queries by clicks, 2026-11-07 → 2026-12-05. 12 “gap” keywords are actually at GSC position ≤20 or close to it; they moved to §4 as striking-distance wins. (b) Ubersuggest `serp_analysis` (stored SERPs, no refresh) for `rejuran` (collected 2026-09-14), `double chin`, `skin tag`, `eyebag` and `tiny bumps on face` (all collected 2026-11-24/25): **kaiteki.my is absent from the top ~25 in all five**, which confirms those gaps. A `facial` SERP call returned HTTP 503.
- **Fast-win score** = volume × (1 if SD ≤30, 0.6 if SD 31–45, 0.3 if SD >45) × 1.3 if 2+ competitors rank (≤20). Near-identical variants (same topic, same volume, same lead competitor) are collapsed into one row with “+N variants”.
- **Classification is rule-based** (regex by topic → Kaiteki slug), then reviewed by hand. The slugs come from the inventory (`research/inventory.txt`) and `content/blog/*.mdx` (171 posts). “Confirm Kaiteki offers it” means the service has **no treatment/concern page** in the inventory. Do not assume it is offered.

## 1. Domain comparison (Ubersuggest `domain_overview`, MY/en)

| Domain | Organic keywords | Est. monthly organic traffic | DA | Backlinks | Ref. domains |
|---|---:|---:|---:|---:|---:|
| **kaiteki.my** | 1,592 | 5,181 | 21 | 533 | 169 |
| cliniccleo.com | 5,230 | 32,942 | 44 | 12,041 | 1,353 |
| drchongclinic.com | 8,136 | 33,207 | 23 | 1,857 | 477 |
| cliqueclinic.com | 19,680 | 21,601 | 26 | 4,971 | 977 |
| o2klinik.com | 2,959 | 17,671 | 20 | 954 | 361 |
| herclinic.my | 1,549 | 11,092 | 39 | 31,750 | 486 |
| clinicrx.com.my | 697 | 7,915 | 15 | 1,751 | 533 |
| peterchngskinspecialist.com | 1,067 | 5,264 | 21 | 1,824 | 629 |

Kaiteki’s estimated traffic (5,181) is about 1/6 of Cleo’s or Dr Chong’s, Kaiteki’s DA (21) is half of Cleo’s (44) and about level with Dr Chong’s (23), so authority alone does not explain the traffic gap. Ubersuggest’s monthly series has Kaiteki at its highest estimate in Nov 2026 (5,181, up from 3,461 in Oct).

## 2. Gap size and where it goes

Raw gap: **838 keywords**. Classified:

- topic maps to a Kaiteki page: **344** (335 to an existing page; 9 double-chin and eye-bag rows need a new blog)
- off-niche: nutrition, BMI, supplements, GP, diet tips (dropped): **155**
- other clinics’ brand or doctor names (dropped): **147**
- skincare/OTC product content: shampoos, serums, sunscreen, tretinoin etc. (§6): **78**
- service not in inventory (confirm Kaiteki offers it): **57**
- “dermatologist / skin specialist” intent (§7): **26**
- GLP-1 / weight-loss medicines (existing blogs; regulatory care): **19**
- cities with no Kaiteki branch: Ipoh, Penang, Puchong, Bangsar… (§7): **11**
- new page needed (BM skin-type query): **1**

Clinic-relevant gap after dropping brand/off-niche/adjacent/derm/no-branch: **421 keywords** (11 are actually striking-distance per GSC). The rest collapse into **369 distinct rows**.

## 3. Gap keywords ranked by fast-win score (top 60)

Competitor key: Cleo = cliniccleo.com · DrChong = drchongclinic.com · Clique = cliqueclinic.com · O2 = o2klinik.com · Her = herclinic.my · RX = clinicrx.com.my · PeterChng = peterchngskinspecialist.com. ★ = 2+ competitors rank. “K:” = Kaiteki’s Ubersuggest position if beyond 20.

| # | Keyword (+variants) | Vol | SD | Score | Competitors (pos, URL path) | Action → Kaiteki page / page type | YMYL care |
|---|---|---:|---:|---:|---|---|---|
| 1 | facial | 8100 | 30 | 8100 | Her #19 /blogs/facial-treatment/ | **existing page, improve**: treatments/facial-treatments |  |
| 2 | skin tag | 9900 | 41 | 5940 | Clique #9 /skin-tag | **existing page, improve**: concerns/skin-tags-moles |  |
| 3 | rejuran | 5400 | 20 | 5400 | Her #6 /blogs/rejuran-treatment-malaysia-price-results/ | **existing page, improve**: technology/rejuran (+ blog/rejuran-healer, rejuran-hb-…) | injectable/product: no brand-led promotion of POM |
| 4 | facials | 8100 | 42 | 4860 | DrChong #12 /blog/best-facials-for-dry-skin-in-malaysia/ | **existing page, improve**: treatments/facial-treatments |  |
| 5 | pimples cysts (+1: cystic zit) ★ | 3600 | 26 | 4680 | Cleo #7 /cystic-acne-causes-why-it-hurts-so-much-how-to-treat-it/; DrChong #8 /blog/cystic-acne/ | **existing page, improve**: concerns/acne (+ new blog: cystic/nodular acne; skin purging) |  |
| 6 | double chin ★ | 3600 | 21 | 4680 | DrChong #7 /blog/best-treatment-for-double-chin-malaysia/; Cleo #12 /double-chin-causes-exercises-treatment-options/; Her #17 /blogs/double-chin/ | **new page**: blog (double chin causes & options) → links concerns/face-contouring, treatments/fat-freezing |  |
| 7 | iv drip | 4400 | 28 | 4400 | Cleo #9 /vitamin-iv-drip-therapy-benefits-types-and-safety/ | **confirm Kaiteki offers it**: new page: blog (IV drip explainer) | whitening/IV: high regulatory risk; check MOH position first |
| 8 | drips iv | 4400 | 7 | 4400 | Cleo #13 /vitamin-iv-drip-therapy-benefits-types-and-safety/ | **confirm Kaiteki offers it**: new page: blog (IV drip explainer) | whitening/IV: high regulatory risk; check MOH position first |
| 9 | ozempic malaysia ★ | 2900 | 10 | 3770 | Cleo #7 /aesthetic-treatments/saxenda-wegovy-ozempic-treatment-in-kuala-lumpur-malaysia/; Clique #17 /ozempic-malaysia-effective-weight-management | **existing page, improve (care)**: blog/wegovy-vs-mounjaro, blog/mounjaro | prescription medicine: no promotion/price; MAB/Poisons Act; doctor-led education only |
| 10 | skin clinics near me ★ | 2900 | 30 | 3770 | DrChong #7 /; RX #9 / | **existing page, improve**: homepage + /locations hub (mostly GBP / local pack) |  |
| 11 | cyst zits | 3600 | 14 | 3600 | Cleo #3 /cystic-acne-causes-why-it-hurts-so-much-how-to-treat-it/ | **existing page, improve**: concerns/acne (+ new blog: cystic/nodular acne; skin purging) |  |
| 12 | eyebag | 3600 | 13 | 3600 | Her #6 /blogs/cara-hilangkan-eyebag-dengan-cepat/ | **new page**: blog (eye bags vs dark circles) → links concerns/dark-eye-circles, treatments/panda-eye-treatment |  |
| 13 | mounjaro malaysia price ★ | 2400 | 11 | 3120 | Her #5 /blogs/mounjaro-price-malaysia-2025/; Cleo #7 /mounjaro-and-zepbound-in-kuala-lumpur-malaysia/ | **existing page, improve (care)**: blog/wegovy-vs-mounjaro, blog/mounjaro | prescription medicine: no promotion/price; MAB/Poisons Act; doctor-led education only; price: MAB pricing rules; prefer cost-factor framing |
| 14 | laser for hair removal ★ | 2400 | 24 | 3120 | Cleo #12 /aesthetic-treatments/laser-hair-removal-kuala-lumpur-malaysia/; O2 #13 /hair-removal/; DrChong #15 /service/permanent-laser-hair-removal/ | **existing page, improve**: treatments/laser-hair-removal (+ blog/diode-laser-hair-removal) | no permanence/cure claims |
| 15 | jerawat batu | 2900 | 14 | 2900 | Cleo #2 /jerawat-batu-punca-gejala-dan-cara-rawat-berkesan/ | **existing page, improve**: concerns/acne (+ new blog: cystic/nodular acne; skin purging) — BM query: use /ms/ version |  |
| 16 | skin clinic near me | 2900 | 23 | 2900 | RX #11 / | **existing page, improve**: homepage + /locations hub (mostly GBP / local pack) |  |
| 17 | warts removal | 2900 | 13 | 2900 | PeterChng #9 /treatment/treatment-warts-skin-tags | **confirm Kaiteki offers it**: new page: concern (warts) | no permanence/cure claims |
| 18 | botox botox ★ | 3600 | 38 | 2808 | Cleo #9 /aesthetic-treatments/wrinkle-and-fine-lines/; PeterChng #11 /treatment/filler-botox-injection | **existing page, improve**: treatments/botulinum-toxin + blog/botox | injectable/product: no brand-led promotion of POM |
| 19 | tiny bumps ★ | 1900 | 15 | 2470 | Cleo #2 /tiny-bumps-on-face-causes-treatments/; Her #2 /blogs/cara-hilangkan-tiny-bumps/ | **existing page, improve**: blog/skin-bumps (consider split: new blog on milia) |  |
| 20 | tiny bump ★ | 1900 | 22 | 2470 | Her #2 /blogs/cara-hilangkan-tiny-bumps/; Cleo #8 /tiny-bumps-on-face-causes-treatments/ | **existing page, improve**: blog/skin-bumps (consider split: new blog on milia) |  |
| 21 | kulit kusam ★ | 1900 | 11 | 2470 | Cleo #9 /kulit-kusam-punca-cara-mengatasi-rawatan-untuk-kulit-lebih-berseri/; DrChong #10 /ms/blog/kulit-kusam/ | **existing page, improve**: blog/dull-skin, blog/skin-brightening-treatment — BM query: use /ms/ version |  |
| 22 | aesthetics clinics near me (+1: near me aesthetic clinic) ★ | 1900 | 29 | 2470 | RX #8 /; Cleo #9 / | **existing page, improve**: homepage + /locations hub (mostly GBP / local pack) |  |
| 23 | small bumps on face (+3: small bumps on the face, on face small bumps, tiny bumps on face) | 2400 | 23 | 2400 | Cleo #4 /tiny-bumps-on-face-causes-treatments/ | **existing page, improve**: blog/skin-bumps (consider split: new blog on milia) |  |
| 24 | penyakit kulit | 2400 | 14 | 2400 | Cleo #5 /penyakit-kulit-jenis-jenis-simptom-dan-cara-rawatan/ | **confirm Kaiteki offers it**: new page: blog (condition explainer, refer-out framing) — BM query: use /ms/ version |  |
| 25 | little bumps on face | 2400 | 23 | 2400 | Cleo #5 /tiny-bumps-on-face-causes-treatments/ | **existing page, improve**: blog/skin-bumps (consider split: new blog on milia) |  |
| 26 | treatment hair loss | 3600 | 42 | 2160 | Cleo #11 /aesthetic-treatments/hair-loss-treatment/ | **existing page, improve**: concerns/hair-loss + blog/hair-loss-treatment-malaysia-options-how-to-choose |  |
| 27 | facial treatment ★ | 1600 | 12 | 2080 | Her #7 /blogs/facial-treatment/; Cleo #8 /11-best-facial-treatments-in-selangor-kuala-lumpur/ | **existing page, improve**: treatments/facial-treatments |  |
| 28 | jeragat in english ★ | 1600 | 13 | 2080 | DrChong #5 /ms/blog/jeragat/; Her #12 /blogs/jenis-jenis-jeragat/ | **existing page, improve**: concerns/pigmentation — BM query: use /ms/ version |  |
| 29 | fair skin | 1900 | 15 | 1900 | Cleo #3 /how-to-get-fair-skin-safely-tips-that-actually-work-in-malaysia/ | **existing page, improve**: blog/dull-skin, blog/skin-brightening-treatment | whitening/IV: high regulatory risk; check MOH position first |
| 30 | smile lines | 1900 | 10 | 1900 | Cleo #8 /smile-lines-exercises-treatment/ | **existing page, improve**: concerns/fine-lines-wrinkles; smile lines → blog/nasolabial-folds |  |
| 31 | facial spa | 1900 | 18 | 1900 | Her #10 /blogs/facial-treatment/ | **existing page, improve**: treatments/facial-treatments |  |
| 32 | hair removal by laser (+1: hair removal laser treatment) ★ | 2400 | 34 | 1872 | O2 #9 /hair-removal/; Cleo #12 /aesthetic-treatments/laser-hair-removal-kuala-lumpur-malaysia/; DrChong #15 /service/permanent-laser-hair-removal/ | **existing page, improve**: treatments/laser-hair-removal (+ blog/diode-laser-hair-removal) | no permanence/cure claims |
| 33 | laser hair removal ★ | 2400 | 45 | 1872 | Cleo #11 /aesthetic-treatments/laser-hair-removal-kuala-lumpur-malaysia/; O2 #12 /hair-removal/ | **existing page, improve**: treatments/laser-hair-removal (+ blog/diode-laser-hair-removal) | no permanence/cure claims |
| 34 | radiofrequency | 2900 | 45 | 1740 | PeterChng #12 /treatment/radio-frequency-treatment | **existing page, improve**: treatments/radiofrequency + blog/radiofrequency-skin-tightening |  |
| 35 | wart removal | 2900 | 42 | 1740 | PeterChng #18 /treatment/treatment-warts-skin-tags | **confirm Kaiteki offers it**: new page: concern (warts) | no permanence/cure claims |
| 36 | jeragat muka ★ | 1300 | 10 | 1690 | Cleo #4 /jenis-jenis-jeragat-di-muka-yang-ramai-tak-tahu/; Her #5 /blogs/punca-jeragat-muka/ | **existing page, improve**: concerns/pigmentation — BM query: use /ms/ version |  |
| 37 | ketiak ★ | 1300 | 13 | 1690 | Cleo #7 /benjolan-di-ketiak-punca-bila-perlu-risau-dan-rawatan/; DrChong #8 /ms/blog/ketiak-gatal/ | **confirm Kaiteki offers it**: new page: blog (condition explainer, refer-out framing) — BM query: use /ms/ version |  |
| 38 | skin clinic ★ | 1300 | 28 | 1690 | DrChong #11 /; RX #14 / | **existing page, improve**: homepage + /locations hub (mostly GBP / local pack) |  |
| 39 | retatrutide malaysia | 1600 | 23 | 1600 | Cleo #3 /retatrutide-malaysia-safety-clinical-trials-fda-approved-alternatives/ | **existing page, improve (care)**: blog/wegovy-vs-mounjaro, blog/mounjaro | prescription medicine: no promotion/price; MAB/Poisons Act; doctor-led education only |
| 40 | hidung mancung | 1600 | 20 | 1600 | Cleo #8 /hidung-mancung-malaysia-pilihan-pembedahan-tanpa-pembedahan-risiko/ | **existing page, improve**: treatments/nose-thread-lift — BM query: use /ms/ version |  |
| 41 | milia seed | 1600 | 12 | 1600 | Cleo #11 /milia-milk-spots-causes-types-removal/ | **existing page, improve**: blog/skin-bumps (consider split: new blog on milia) |  |
| 42 | kulit kering | 1600 | 20 | 1600 | Cleo #10 /kulit-kering-pedih-mengelupas-punca-cara-lembapkan/ | **existing page, improve**: blog/dull-skin, blog/skin-brightening-treatment — BM query: use /ms/ version |  |
| 43 | perut buncit | 1600 | 14 | 1600 | Cleo #11 /perut-buncit-punca-sebenar-dan-cara-mengatasinya-dengan-berkesan/ | **existing page, improve**: concerns/body-slimming; blog/tips-to-reduce-belly-fat-without-surgery; blog/onda-coolwave-vs-coolsculpting-fat-cellulite (cellulite) — BM query: use /ms/ version |  |
| 44 | wegovy malaysia | 1600 | 12 | 1600 | Cleo #12 /aesthetic-treatments/saxenda-wegovy-ozempic-treatment-in-kuala-lumpur-malaysia/ | **existing page, improve (care)**: blog/wegovy-vs-mounjaro, blog/mounjaro | prescription medicine: no promotion/price; MAB/Poisons Act; doctor-led education only |
| 45 | rambut gugur | 1600 | 13 | 1600 | Cleo #6 /rambut-gugur-punca-tanda-rawatan-cara-mengatasi-keguguran-rambut/ | **existing page, improve**: concerns/hair-loss + blog/hair-loss-treatment-malaysia-options-how-to-choose — BM query: use /ms/ version |  |
| 46 | skin dullness | 1600 | 17 | 1600 | DrChong #14 /blog/dull-skin/ | **existing page, improve**: blog/dull-skin, blog/skin-brightening-treatment |  |
| 47 | selulit | 1600 | 12 | 1600 | DrChong #8 /ms/blog/selulit/ | **existing page, improve**: concerns/body-slimming; blog/tips-to-reduce-belly-fat-without-surgery; blog/onda-coolwave-vs-coolsculpting-fat-cellulite (cellulite) — BM query: use /ms/ version |  |
| 48 | facial treatments near me (+1: facial treatment near me) | 1600 | 11 | 1600 | Her #6 /blogs/facial-treatment/ | **existing page, improve**: homepage + /locations hub (mostly GBP / local pack) |  |
| 49 | psoriasis treatment | 1600 | 18 | 1600 | PeterChng #9 /treatment/treatment-psoriasis | **confirm Kaiteki offers it**: new page: blog (condition explainer, refer-out framing) |  |
| 50 | aesthetic clinics near me ★ | 1900 | 37 | 1482 | RX #9 /; Her #14 / | **existing page, improve**: homepage + /locations hub (mostly GBP / local pack) |  |
| 51 | hair loss therapy ★ | 3600 | 56 | 1404 | Cleo #10 /aesthetic-treatments/hair-loss-treatment/; O2 #15 /hair-loss/ | **existing page, improve**: concerns/hair-loss + blog/hair-loss-treatment-malaysia-options-how-to-choose |  |
| 52 | dermapen treatment | 1300 | 16 | 1300 | Cleo #13 /aesthetic-treatments/microneedling-2/ | **existing page, improve**: treatments/microneedling + blog/dermapen-vs-rf-microneedling |  |
| 53 | panau di muka | 1300 | 15 | 1300 | Cleo #5 /panau-di-muka-punca-cara-hilangkan-bila-jumpa-doktor/ | **existing page, improve**: concerns/pigmentation — BM query: use /ms/ version |  |
| 54 | chemical peel peeling | 1300 | 13 | 1300 | DrChong #2 /blog/chemical-peel-in-malaysia-a-safe-and-effective-solution-for-smoother-clearer-skin/ | **confirm Kaiteki offers it**: existing blog/chemical-peel; new page: treatment if offered |  |
| 55 | kening | 1300 | 16 | 1300 | DrChong #4 /ms/blog/kening-terkulai/ | **confirm Kaiteki offers it**: new page: blog (condition explainer, refer-out framing) — BM query: use /ms/ version |  |
| 56 | crow's feet | 1300 | 22 | 1300 | DrChong #13 /blog/crows-feet/ | **existing page, improve**: concerns/fine-lines-wrinkles; smile lines → blog/nasolabial-folds |  |
| 57 | rejuran treatment ★ | 1000 | 8 | 1300 | O2 #5 /article/face-skin/rejuran-treatment/; DrChong #6 /blog/rejuran-malaysia-price/; Cleo #7 /aesthetic-treatments/rejuran/; Her #8 /blogs/rejuran-treatment-malaysia-price-results/ | **existing page, improve**: technology/rejuran (+ blog/rejuran-healer, rejuran-hb-…) | injectable/product: no brand-led promotion of POM |
| 58 | subcision ★ | 1000 | 18 | 1300 | DrChong #8 /service/subcision/; Her #10 /blogs/subcision-for-acne-scars/ | **existing page, improve**: concerns/acne-scars (subcision: confirm offered) |  |
| 59 | lasik hair removal near me ★ | 1000 | 19 | 1300 | DrChong #9 /our-treatments/laser-hair-removal/; O2 #13 /hair-removal/ | **existing page, improve**: treatments/laser-hair-removal (+ blog/diode-laser-hair-removal) | no permanence/cure claims |
| 60 | laser for hair removal near me ★ | 1000 | 15 | 1300 | O2 #9 /hair-removal/; DrChong #12 /service/permanent-laser-hair-removal/ | **existing page, improve**: treatments/laser-hair-removal (+ blog/diode-laser-hair-removal) | no permanence/cure claims |

## 4. Striking distance: Ubersuggest marks these as gaps, but GSC shows Kaiteki already ranking

| Keyword | Vol | SD | Competitors | GSC (28 d to 2026-12-05) | Page to improve |
|---|---:|---:|---|---|---|
| co2 laser | 1600 | 29 | DrChong #9 /service/fractional-co2-laser-acne-scar-treatment/; Cleo #12 /aesthetic-treatments/fractional-laser-resurfacing/ | GSC pos 15.3, 470 impr, 1 clk | treatments/resurfacing-laser + blog/co2-fractional-laser |
| aesthetic clinic near me | 1900 | 18 | Cleo #4 / | GSC pos 15.5, 504 impr, 6 clk | homepage + /locations hub (mostly GBP / local pack) |
| aesthetic clinic | 1600 | 37 | RX #5 /; Her #12 / | GSC pos 10.6, 707 impr, 6 clk | homepage + /locations hub (mostly GBP / local pack) |
| microneedling | 2900 | 62 | Cleo #13 /aesthetic-treatments/microneedling-2/; DrChong #17 /blog/microneedling-malaysia-benefits-recovery-safe-results/; Her #19 /blogs/microneedling-treatment/ | GSC pos 14.5, 121 impr, 1 clk | treatments/microneedling + blog/dermapen-vs-rf-microneedling |
| rejuran hb | 390 | 7 | Cleo #4 /aesthetic-treatments/rejuran/; Her #6 /blogs/rejuran-treatment-malaysia-price-results/ | GSC pos 5.6, 626 impr, 2 clk | technology/rejuran (+ blog/rejuran-healer, rejuran-hb-…) |
| facial clinic near me | 210 | 20 | RX #8 /; O2 #13 /ipoh-clinic/ | GSC pos 15.9, 22 impr, 1 clk | homepage + /locations hub (mostly GBP / local pack) |
| hydrafacial treatment | 260 | 23 | DrChong #2 /blog/hydrafacial/ | GSC pos 16.2, 190 impr, 1 clk | treatments/facial-treatments + blog/hydrafacial-ultimate-guide-to-clear-glowing-skin |
| buang tahi lalat | 260 | 9 | Clique #7 /ms/mole-removal | GSC pos 14.3, 96 impr, 1 clk | concerns/skin-tags-moles — BM query: use /ms/ version |
| carbon laser | 210 | 19 | DrChong #4 /service/carbon-laser/ | GSC pos 6.3, 135 impr, 1 clk | treatments/resurfacing-laser + blog/co2-fractional-laser |
| body slimming | 210 | 9 | Clique #8 /blog/body-sculpting-2 | GSC pos 7.5, 174 impr, 1 clk | concerns/body-slimming; blog/tips-to-reduce-belly-fat-without-surgery; blog/onda-coolwave-vs-coolsculpting-fat-cellulite (cellulite) |
| body slimming treatment | 140 | 26 | DrChong #5 /blog/best-non-invasive-weight-loss-treatments-in-malaysia/ | GSC pos 7.5, 228 impr, 1 clk | concerns/body-slimming; blog/tips-to-reduce-belly-fat-without-surgery; blog/onda-coolwave-vs-coolsculpting-fat-cellulite (cellulite) |

These are probably the fastest clicks: Kaiteki already has impressions, positions 5–16, and CTR is mostly <1%.

## 5. Topic clusters (sum of gap volume, clinic-relevant only)

Volumes overlap heavily across variants: read the sum as relative size, not as reachable traffic.

| Cluster | # kw | Σ vol | Best score | Competitors present | Action → page |
|---|---:|---:|---:|---|---|
| facials | 7 | 20,560 | 8100 | Cleo, DrChong, Her, O2, PeterChng | existing page, improve: treatments/facial-treatments |
| skin tags | 4 | 11,470 | 5940 | Clique, PeterChng | existing page, improve: concerns/skin-tags-moles |
| Rejuran | 6 | 8,090 | 5400 | Cleo, DrChong, Her, O2 | existing page, improve: technology/rejuran (+ blog/rejuran-healer, rejuran-hb-…) |
| acne (incl. cystic/nodular, purging) | 27 | 24,390 | 4680 | Cleo, Clique, DrChong, Her | existing page, improve: concerns/acne (+ new blog: cystic/nodular acne; skin purging) |
| double chin / chubby cheeks | 4 | 4,200 | 4680 | Cleo, Clique, DrChong, Her, RX | new page: blog (double chin causes & options) → links concerns/face-contouring, treatments/fat-freezing |
| IV / whitening drip | 4 | 10,800 | 4400 | Cleo | confirm Kaiteki offers it: new page: blog (IV drip explainer) |
| GLP-1 weight-loss medicines | 19 | 14,110 | 3770 | Cleo, Clique, Her | existing page, improve (care): blog/wegovy-vs-mounjaro, blog/mounjaro |
| "near me" / generic clinic | 38 | 29,920 | 3770 | Cleo, DrChong, Her, O2, RX | existing page, improve: homepage + /locations hub (mostly GBP / local pack) |
| eye bags | 5 | 5,410 | 3600 | Clique, Her | new page: blog (eye bags vs dark circles) → links concerns/dark-eye-circles, treatments/panda-eye-treatment |
| laser hair removal | 30 | 27,850 | 3120 | Cleo, DrChong, O2, RX | existing page, improve: treatments/laser-hair-removal (+ blog/diode-laser-hair-removal) |
| warts | 6 | 7,580 | 2900 | PeterChng | confirm Kaiteki offers it: new page: concern (warts) |
| botox | 3 | 4,580 | 2808 | Cleo, O2, PeterChng | existing page, improve: treatments/botulinum-toxin + blog/botox |
| tiny bumps / milia / strawberry skin | 18 | 23,860 | 2470 | Cleo, DrChong, Her | existing page, improve: blog/skin-bumps (consider split: new blog on milia) |
| dull/dry skin & brightening | 11 | 10,160 | 2470 | Cleo, DrChong, Her, O2 | existing page, improve: blog/dull-skin, blog/skin-brightening-treatment |
| medical dermatology | 12 | 12,240 | 2400 | Cleo, DrChong, PeterChng | confirm Kaiteki offers it: new page: blog (condition explainer, refer-out framing) |
| hair loss | 16 | 13,540 | 2160 | Cleo, Clique, DrChong, O2, RX | existing page, improve: concerns/hair-loss + blog/hair-loss-treatment-malaysia-options-how-to-choose |
| CO2/fractional laser | 3 | 2,020 | 2080 | Cleo, DrChong | existing page, improve: treatments/resurfacing-laser + blog/co2-fractional-laser |
| pigmentation | 20 | 9,320 | 2080 | Cleo, Clique, DrChong, Her, O2, PeterChng | existing page, improve: concerns/pigmentation |
| wrinkles | 3 | 4,500 | 1900 | Cleo, DrChong | existing page, improve: concerns/fine-lines-wrinkles; smile lines → blog/nasolabial-folds |
| radiofrequency | 2 | 3,220 | 1740 | PeterChng | existing page, improve: treatments/radiofrequency + blog/radiofrequency-skin-tightening |
| nose thread/filler | 4 | 2,600 | 1600 | Cleo, DrChong, RX | existing page, improve: treatments/nose-thread-lift |
| body slimming | 8 | 6,290 | 1600 | Cleo, Clique, DrChong, O2, RX | existing page, improve: concerns/body-slimming; blog/tips-to-reduce-belly-fat-without-surgery; blog/onda-coolwave-vs-coolsculpting-fat-cellulite (cellulite) |
| microneedling | 2 | 4,200 | 1300 | Cleo, DrChong, Her | existing page, improve: treatments/microneedling + blog/dermapen-vs-rf-microneedling |
| chemical peel | 7 | 6,640 | 1300 | Cleo, DrChong, O2 | confirm Kaiteki offers it: existing blog/chemical-peel; new page: treatment if offered |
| acne scars | 9 | 3,730 | 1300 | Clique, DrChong, Her, O2, RX | existing page, improve: concerns/acne-scars (subcision: confirm offered) |
| PRP | 6 | 4,500 | 870 | Her, PeterChng | confirm Kaiteki offers it: blog/prp-injection, blog/hair-prp-boost-hair-health |
| birthmark | 1 | 1,300 | 780 | PeterChng | existing page, improve: concerns/birthmark |
| hair transplant | 6 | 5,560 | 720 | Cleo, Clique | confirm Kaiteki offers it: blog/hair-transplant-everything-you-should-know |
| SkinVive | 1 | 720 | 720 | Her | confirm Kaiteki offers it: blog/skinvive-vs-rejuran |
| NCTF | 3 | 1,790 | 720 | Her | existing page, improve: technology/nctf |
| jaw/masseter botox | 5 | 1,660 | 720 | Cleo, Clique, PeterChng, RX | existing page, improve: treatments/botulinum-toxin |
| eczema | 3 | 1,300 | 720 | Clique, PeterChng | existing page, improve: blog/eczema-treatment-daily-skincare-to-clinic-care |
| skin booster | 4 | 1,520 | 624 | Cleo, Her | existing page, improve: treatments/skin-booster |
| laser (generic) | 9 | 2,160 | 624 | Clique, DrChong, Her, O2, PeterChng | existing page, improve: treatments/pico-laser / resurfacing-laser |
| JB local | 5 | 2,310 | 624 | O2, RX | existing page, improve: locations/southkey-johor-bahru + pelangi-johor-bahru |
| exosome | 2 | 1,180 | 590 | Clique | existing page, improve: treatments/exosome-therapy |
| KL head terms | 13 | 4,250 | 562 | Cleo, DrChong, Her, PeterChng, RX | existing page, improve: homepage + KL location pages |
| melasma | 4 | 2,310 | 562 | Clique, DrChong, PeterChng | existing page, improve: concerns/melasma |
| face shape / volume loss | 8 | 2,870 | 480 | Cleo, Clique, DrChong, PeterChng | existing page, improve: concerns/face-contouring + treatments/dermal-fillers |
| lips (laser / filler) | 9 | 2,460 | 480 | Clique, DrChong, PeterChng, RX | existing page, improve: blog/lip-filler-malaysia-types-cost-what-to-expect; new blog: lip laser |
| pores | 4 | 1,510 | 432 | Cleo, DrChong, O2 | existing page, improve: concerns/enlarged-pores |
| fillers | 2 | 930 | 432 | DrChong, PeterChng | existing page, improve: treatments/dermal-fillers |
| tattoo removal | 5 | 1,600 | 416 | Cleo, O2, PeterChng | existing page, improve: concerns/tattoo-removal |
| salmon DNA (PDRN) | 3 | 960 | 416 | DrChong, Her | existing page, improve: technology/rejuran / technology/plinest |
| face thread lift | 7 | 1,850 | 416 | Clique, Her, RX | confirm Kaiteki offers it: blog/face-thread-lift (only nose-thread-lift treatment page exists) |
| face lifting | 3 | 820 | 390 | Cleo, Clique, PeterChng | existing page, improve: concerns/face-lifting |
| yellow laser | 1 | 390 | 390 | DrChong | existing page, improve: technology/pro-yellow |
| skin rejuvenation | 4 | 1,720 | 354 | O2 | existing page, improve: treatments/skin-booster / facial-treatments |
| HydraFacial | 2 | 580 | 320 | DrChong | existing page, improve: treatments/facial-treatments + blog/hydrafacial-ultimate-guide-to-clear-glowing-skin |
| PJ local | 2 | 640 | 320 | O2 | existing page, improve: locations/petaling-jaya |
| Shah Alam local | 2 | 530 | 320 | DrChong, O2 | existing page, improve: locations/kota-kemuning |
| scars (general) | 18 | 3,890 | 273 | Clique, DrChong, O2, PeterChng | existing page, improve: concerns/acne-scars (no general scar page) |
| skin type (BM) | 1 | 260 | 260 | Cleo | new page: blog (BM) |
| pico laser | 1 | 260 | 260 | DrChong | existing page, improve: treatments/pico-laser |
| HIFU | 3 | 730 | 260 | Her, O2 | existing page, improve: treatments/hifu |
| under-eye | 8 | 1,600 | 210 | Clique, Her, PeterChng | existing page, improve: concerns/dark-eye-circles |
| Emsella | 1 | 210 | 210 | Clique | confirm Kaiteki offers it: new page: treatment |
| stretch marks | 6 | 1,330 | 210 | PeterChng | confirm Kaiteki offers it: blog/stretch-mark |
| keloids | 1 | 320 | 192 | O2 | confirm Kaiteki offers it: blog/keloid-scar-treatment-malaysia |

## 6. Skincare / OTC product content (adjacent; not scored into §3)

Competitors (mostly Cleo and Clique) rank for consumer product roundups. These can bring clicks but have weak links to clinic services. Product “best of” lists also run into the MAB superlative rules, and medicines (tretinoin, ketoconazole, minoxidil) cannot be promoted. If you take any on, use them as doctor-reviewed explainers only.

| Keyword | Vol | SD | Score | Competitors |
|---|---:|---:|---:|---|
| ketoconazole | 4400 | 26 | 5720 | Cleo #11 /ketoconazole-shampoo-uses-benefits-side-effects/; Clique #17 /blog/ketoconazole-shampoo-nizoral |
| ketoconazole shampoo | 5400 | 22 | 5400 | Clique #13 /blog/ketoconazole-shampoo-nizoral |
| tretinoin | 8100 | 42 | 4860 | Clique #11 /blog/tretinoin-benefits-uses-acne-anti-aging |
| anti dandruff shampoo | 4400 | 12 | 4400 | Cleo #8 /best-dandruff-shampoo-9-dermatologist-tested/ |
| acnes patch | 4400 | 10 | 4400 | Cleo #13 /acne-patches-do-they-actually-work-a-dermatologists-take/ |
| shampoo anti dandruff | 3600 | 11 | 3600 | Cleo #8 /best-dandruff-shampoo-9-dermatologist-tested/ |
| pimple patch | 3600 | 13 | 3600 | Cleo #13 /acne-patches-do-they-actually-work-a-dermatologists-take/ |
| patch pimple | 3600 | 15 | 3600 | Cleo #15 /acne-patches-do-they-actually-work-a-dermatologists-take/ |
| sunblock with tint | 3600 | 18 | 3600 | Cleo #19 /tinted-sunscreen-benefits-best-picks-and-how-to-choose/ |
| ninazol shampoo | 3600 | 19 | 3600 | Clique #14 /blog/ketoconazole-shampoo-nizoral |
| nizoral shampoo | 3600 | 24 | 3600 | Clique #16 /blog/ketoconazole-shampoo-nizoral |
| pencuci muka lelaki | 2400 | 11 | 2400 | Cleo #2 /pencuci-muka-lelaki-terbaik-ikut-jenis-kulit/ |
| minoxidil malaysia | 2400 | 13 | 2400 | Cleo #13 /aesthetic-treatments/finasteride-minoxidil-hair-loss-treatment-kl/ |
| anti dandruff shampoo nizoral | 2400 | 26 | 2400 | Clique #15 /blog/ketoconazole-shampoo-nizoral |
| shampoo untuk rambut gugur | 1900 | 15 | 1900 | Cleo #2 /shampoo-untuk-rambut-gugur-10-pilihan-terbaik/ |
| hair growth serum | 1900 | 18 | 1900 | Cleo #6 /10-best-hair-growth-serum-in-malaysia-top-picks/ |
| hair serums | 1900 | 15 | 1900 | Cleo #10 /10-best-hair-growth-serum-in-malaysia-top-picks/ |
| hair serums for hair growth | 1900 | 18 | 1900 | Cleo #6 /10-best-hair-growth-serum-in-malaysia-top-picks/ |
| shampoo for dandruff | 1900 | 17 | 1900 | Cleo #8 /best-dandruff-shampoo-9-dermatologist-tested/ |
| hair serum for growth | 1900 | 17 | 1900 | Cleo #5 /10-best-hair-growth-serum-in-malaysia-top-picks/ |
| hair serum for hair growth | 1600 | 19 | 1600 | Cleo #7 /10-best-hair-growth-serum-in-malaysia-top-picks/ |
| serums for hair growth | 1600 | 20 | 1600 | Cleo #4 /10-best-hair-growth-serum-in-malaysia-top-picks/ |
| skincare product | 1600 | 18 | 1600 | Cleo #12 /best-skincare-products-brands-in-malaysia/ |
| dandruff shampoo | 1600 | 11 | 1600 | Cleo #13 /best-dandruff-shampoo-9-dermatologist-tested/ |
| pore clogger checker | 1600 | 22 | 1600 | Cleo #4 /pore-clogging-checker-how-to-check-if-your-skincare-clogs-pores/ |
| serum for hair growth | 1600 | 18 | 1600 | Cleo #6 /10-best-hair-growth-serum-in-malaysia-top-picks/ |
| ghk cu | 2400 | 34 | 1440 | Cleo #5 /ghk-cu-copper-peptide-benefits-safety-and-clinical-evidence/ |
| hand creams | 1300 | 13 | 1300 | Cleo #14 /best-hand-creams-for-dry-skin-in-malaysia/ |
| tranexamic acid skin | 1300 | 24 | 1300 | Clique #7 /blog/tranexamic-acid-in-skin-care |
| centella asiatica skincare | 1300 | 27 | 1300 | Clique #13 /blog/centella-asiatica |

## 7. Intents Kaiteki should not chase as written

**“Dermatologist / skin specialist” queries.** Don’t target these unless a Kaiteki doctor is on the National Specialist Register. Implying specialist status breaks MMC rules.

| Keyword | Vol | SD | Competitors |
|---|---:|---:|---|
| skin tag removal dermatologist | 1900 | 13 | PeterChng #4 /article/patient-mailbox-can-i-remove-skin-tags-my-own |
| skin tag removal by dermatologist | 1900 | 19 | PeterChng #2 /article/patient-mailbox-can-i-remove-skin-tags-my-own |
| dermatologist and hair loss | 1000 | 13 | PeterChng #14 /treatment/hair-loss-treatment |
| dermatologist for hair loss | 1000 | 11 | PeterChng #9 /treatment/hair-loss-treatment |
| dermatologist in jb | 880 | 11 | RX #6 / |
| skin specialist ipoh | 480 | 11 | O2 #9 /ipoh-clinic/ |
| skin specialist in ipoh perak | 480 | 11 | O2 #10 /ipoh-clinic/ |
| ipoh skin specialist | 480 | 10 | O2 #10 /ipoh-clinic/ |
| skin specialist at puchong | 390 | 15 | O2 #8 /puchong-clinic/ |
| puchong skin specialist | 390 | 10 | O2 #10 /puchong-clinic/ |
| best dermatologist in kuala lumpur | 390 | 23 | PeterChng #12 / |
| skin doctor in kuala lumpur | 390 | 26 | PeterChng #13 / |
| skin doctor kuala lumpur | 390 | 27 | PeterChng #12 / |
| skin specialist at kl | 390 | 24 | PeterChng #15 / |
| skin doctor kl | 390 | 24 | PeterChng #14 / |

**Cities with no Kaiteki branch.** Don’t build location pages for these.

| Keyword | Vol | SD | Competitors |
|---|---:|---:|---|
| klinik dr ko puchong | 480 | 12 | O2 #15 /ms/puchong-clinic/?o2k_setlang=ms |
| klinik kulit ipoh | 390 | 10 | O2 #5 /ms/ipoh-clinic/ |
| aesthetic clinic penang | 390 | 16 | O2 #5 /o2-aesthetic-clinics/; RX #9 / |
| facial ipoh | 390 | 17 | O2 #8 /ms/ipoh-clinic/ |
| clinics in ipoh | 320 | 20 | O2 #8 /ipoh-clinic/ |
| ipoh skin clinic | 260 | 9 | O2 #4 /ipoh-clinic/ |
| skin clinic ipoh | 260 | 7 | O2 #4 /ms/ipoh-clinic/ |
| skin clinic in ipoh | 260 | 8 | O2 #4 /ipoh-clinic/ |
| aesthetic clinic puchong | 210 | 13 | O2 #4 /puchong-clinic/; DrChong #5 /location/puchong/; RX #10 / |
| facial in bangsar | 210 | 13 | O2 #11 /bangsar-clinic/ |
| skin clinic puchong | 170 | 13 | O2 #6 /puchong-clinic/ |

**Dropped as other-clinic brand terms (147):** e.g. dr ting kl (9900), doctor ting skin (9900), ting skin specialist clinic (9900), ting skin clinic (9900), dr ting skin specialist (9900), dr chong clinic (6600), o2 klinik (6600), rx (3600), o2 klinik jelutong (2900), myclinic aesthetic skin & laser specialist damansara utama uptown (2900), cleo clinic aesthetic & skin center (2400), o2 (2400), dr chong (1600), klinik chong (1600), dr chong clinic cheras skin laser aesthetic (1300)…

**Dropped as off-niche (155):** e.g. bmi kira (27100), cara kira bmi (12100), hip in malay (8100), hips in malay (8100), vitamin b complex (8100), b complex (3600), q10 benefits (3600), benefit of coq10 (3600), supplement with collagen (2900), keto s (2900), collagen supplements (2900), astaxanthin benefit (2900), food supplement collagen (2900), senaman kegel (2900), blood test (2900)…

## 8. YMYL / Malaysian medical-advertising care (see docs/02 §8, ADR-0001)

- **Superlatives** (“best treatment for double chin”, “best aesthetic clinic kl”, “best dermatologist”): competitors use “Best” in titles (e.g. Dr Chong’s `/blog/best-treatment-for-double-chin-malaysia/`). Kaiteki cannot: use neutral titles (“Double chin: causes and treatment options”).
- **Removal / “hilangkan” / “cure” / “permanent”** (wart removal, permanent hair removal, cara hilangkan eyebag, dark eye circles cure): no permanence, cure or guaranteed-outcome claims. Say “may reduce the appearance of” and “results vary”.
- **Before/after** (`hifu before and after`, 260/SD 7; `chin filler before and after` already exists as a Kaiteki blog): images only under ADR-0001 conditions. No testimonials.
- **GLP-1 medicines** (ozempic/mounjaro/wegovy/retatrutide, incl. price queries): these are prescription medicines. Content must be doctor-led education, with no promotion, no prices and no “where to buy”. `retatrutide malaysia` (Cleo #3) is about an unapproved investigational drug: cover it only as safety education, if at all. Needs compliance sign-off.
- **IV / whitening drip, “fair skin”, “kulit putih”**: whitening and IV-drip claims carry high regulatory risk. Confirm the service and Kaiteki’s compliance position before writing anything.
- **Injectables named by brand** (Rejuran, NCTF, SkinVive, Botox, fillers): these are prescription products. Write educational, procedure-led pages, not product promotion.
- **Prices** (`hair transplant price`, `mounjaro price`): docs/02 §8.3 recommends keeping prices off indexed pages. Use cost-factor framing (`pnpm check:cost`).

## 9. Patterns

1. **Competitors win with symptom explainers, not service pages.** For about 60% of the 421 clinic-relevant gap keywords, the best-ranked competitor URL is a blog or article, not a treatment page (count based on URL pattern). Cleo dominates: `cyst zits` #3, `tiny bumps` #2, `fair skin` #3, `jerawat batu` #2, `smile lines` #8, `milia seed` #11. These are low-SD (10–25) "what is this on my skin" queries. Kaiteki's ranking corpus is weighted toward devices and brands (exosome, Sylfirm X, Oligio, Plinest), so this is the main hole.
2. **Malay is a real gap.** 62 clinic-relevant gap keywords are BM (summed volume about 38.7k): jerawat batu, kulit kusam, jeragat, panau, rambut gugur, hidung mancung, perut buncit, selulit, parut jerawat. Cleo, Her and Dr Chong (`/ms/blog/…`) win them. Kaiteki already ships `/ms` concern, treatment, technology and location pages, but no BM blog.
3. **Generic "near me / skin clinic / aesthetic clinic" is the largest cluster by volume** (38 keywords, about 30k summed). Competitors rank there with their **homepages** (41 gap rows have a homepage URL), and the local pack owns positions 1–3 (docs/03a §2). It is mostly a Google Business Profile job. GSC already shows `aesthetic clinic` at position 10.6 and `aesthetic clinic near me` at 15.5.
4. **Laser hair removal is the biggest service-page gap.** 30 keywords, about 27.9k summed. Cleo, O2, Dr Chong and RX rank with dedicated service pages. Kaiteki's `/treatments/laser-hair-removal` shows up only at #49–50 for two "near me" variants.
5. **Price and comparison pages are *not* where competitors beat Kaiteki here.** No clinic-relevant "vs" keyword showed up as a gap: Kaiteki already covers comparisons. The only price/cost gaps are GLP-1 drugs (mounjaro price, 2,400) and hair transplant cost (4 keywords, 260–480). Both are high-risk or unconfirmed services. Competitors do put "price" in the URL slugs of pages that rank for non-price terms (e.g. Dr Chong `/blog/rejuran-malaysia-price/`, Her `/blogs/rejuran-treatment-malaysia-price-results/`).
6. **Location gaps for Kaiteki's own cities are small.** JB (5 keywords, about 2.3k), PJ (2), Shah Alam/Kota Kemuning (2). The rest of the location volume is in cities with no branch (Ipoh, Penang, Puchong, Bangsar), so skip it. Dr Chong's 24-branch footprint (docs/03a) shows up as dozens of branded location keywords; those are dropped as brand terms.
7. **Some SERPs are not clinic SERPs.** `rejuran` is dominated by the cosmetics brand, Watsons and Shopee (stored SERP). `skin tag` and `double chin` are led by Cleveland Clinic, Healthline, NHS and similar. A clinic page will need a strong informational angle to break into those, so their headline volume overstates what a clinic can win.
8. **Most of the gap maps to pages Kaiteki already has.** Of 421 clinic-relevant gap keywords: 335 map to an existing concern, treatment, technology, location or blog page; 19 are GLP-1 keywords that map to existing blogs but need regulatory care; 10 need a new topic page (double chin, eye bags, one BM skin-type query); and 57 are for services with no page in the inventory. Those 57 cover IV drip, warts, chemical peel as a treatment, PRP, hair transplant, face thread lift, SkinVive, psoriasis and other medical dermatology, stretch marks, keloids and Emsella. Confirm Kaiteki offers each before writing.

## Appendix A: full clinic-relevant gap list

| Keyword | Vol | SD | Score | # comp | Competitors | Kaiteki (Ubersuggest / GSC) | Cluster | Action → page |
|---|---:|---:|---:|---:|---|---|---|---|
| facial | 8100 | 30 | 8100 | 1 | Her #19 /blogs/facial-treatment/ |   | facials | existing page, improve: treatments/facial-treatments |
| skin tag | 9900 | 41 | 5940 | 1 | Clique #9 /skin-tag |   | skin tags | existing page, improve: concerns/skin-tags-moles |
| rejuran | 5400 | 20 | 5400 | 1 | Her #6 /blogs/rejuran-treatment-malaysia-price-results/ |   | Rejuran | existing page, improve: technology/rejuran (+ blog/rejuran-healer, rejuran-hb-…) |
| facials | 8100 | 42 | 4860 | 1 | DrChong #12 /blog/best-facials-for-dry-skin-in-malaysia/ |   | facials | existing page, improve: treatments/facial-treatments |
| pimples cysts | 3600 | 26 | 4680 | 2 | Cleo #7 /cystic-acne-causes-why-it-hurts-so-much-how-to-treat-it/; DrChong #8 /blog/cystic-acne/ |   | acne (incl. cystic/nodular, purging) | existing page, improve: concerns/acne (+ new blog: cystic/nodular acne; skin purging) |
| double chin | 3600 | 21 | 4680 | 3 | DrChong #7 /blog/best-treatment-for-double-chin-malaysia/; Cleo #12 /double-chin-causes-exercises-treatment-options/; Her #17 /blogs/double-chin/ |   | double chin / chubby cheeks | new page: blog (double chin causes & options) → links concerns/face-contouring, treatments/fat-freezing |
| iv drip | 4400 | 28 | 4400 | 1 | Cleo #9 /vitamin-iv-drip-therapy-benefits-types-and-safety/ |   | IV / whitening drip | confirm Kaiteki offers it: new page: blog (IV drip explainer) |
| drips iv | 4400 | 7 | 4400 | 1 | Cleo #13 /vitamin-iv-drip-therapy-benefits-types-and-safety/ |   | IV / whitening drip | confirm Kaiteki offers it: new page: blog (IV drip explainer) |
| ozempic malaysia | 2900 | 10 | 3770 | 2 | Cleo #7 /aesthetic-treatments/saxenda-wegovy-ozempic-treatment-in-kuala-lumpur-malaysia/; Clique #17 /ozempic-malaysia-effective-weight-management |   | GLP-1 weight-loss medicines | existing page, improve (care): blog/wegovy-vs-mounjaro, blog/mounjaro |
| skin clinics near me | 2900 | 30 | 3770 | 2 | DrChong #7 /; RX #9 / |   | "near me" / generic clinic | existing page, improve: homepage + /locations hub (mostly GBP / local pack) |
| cyst zits | 3600 | 14 | 3600 | 1 | Cleo #3 /cystic-acne-causes-why-it-hurts-so-much-how-to-treat-it/ |   | acne (incl. cystic/nodular, purging) | existing page, improve: concerns/acne (+ new blog: cystic/nodular acne; skin purging) |
| cystic zit | 3600 | 28 | 3600 | 1 | Cleo #7 /cystic-acne-causes-why-it-hurts-so-much-how-to-treat-it/ |   | acne (incl. cystic/nodular, purging) | existing page, improve: concerns/acne (+ new blog: cystic/nodular acne; skin purging) |
| eyebag | 3600 | 13 | 3600 | 1 | Her #6 /blogs/cara-hilangkan-eyebag-dengan-cepat/ |   | eye bags | new page: blog (eye bags vs dark circles) → links concerns/dark-eye-circles, treatments/panda-eye-treatment |
| mounjaro malaysia price | 2400 | 11 | 3120 | 2 | Her #5 /blogs/mounjaro-price-malaysia-2025/; Cleo #7 /mounjaro-and-zepbound-in-kuala-lumpur-malaysia/ |   | GLP-1 weight-loss medicines | existing page, improve (care): blog/wegovy-vs-mounjaro, blog/mounjaro |
| laser for hair removal | 2400 | 24 | 3120 | 3 | Cleo #12 /aesthetic-treatments/laser-hair-removal-kuala-lumpur-malaysia/; O2 #13 /hair-removal/; DrChong #15 /service/permanent-laser-hair-removal/ |   | laser hair removal | existing page, improve: treatments/laser-hair-removal (+ blog/diode-laser-hair-removal) |
| jerawat batu | 2900 | 14 | 2900 | 1 | Cleo #2 /jerawat-batu-punca-gejala-dan-cara-rawat-berkesan/ |   | acne (incl. cystic/nodular, purging) | existing page, improve: concerns/acne (+ new blog: cystic/nodular acne; skin purging) — BM query: use /ms/ version |
| skin clinic near me | 2900 | 23 | 2900 | 1 | RX #11 / |   | "near me" / generic clinic | existing page, improve: homepage + /locations hub (mostly GBP / local pack) |
| warts removal | 2900 | 13 | 2900 | 1 | PeterChng #9 /treatment/treatment-warts-skin-tags |   | warts | confirm Kaiteki offers it: new page: concern (warts) |
| botox botox | 3600 | 38 | 2808 | 2 | Cleo #9 /aesthetic-treatments/wrinkle-and-fine-lines/; PeterChng #11 /treatment/filler-botox-injection |   | botox | existing page, improve: treatments/botulinum-toxin + blog/botox |
| tiny bumps | 1900 | 15 | 2470 | 2 | Cleo #2 /tiny-bumps-on-face-causes-treatments/; Her #2 /blogs/cara-hilangkan-tiny-bumps/ |   | tiny bumps / milia / strawberry skin | existing page, improve: blog/skin-bumps (consider split: new blog on milia) |
| tiny bump | 1900 | 22 | 2470 | 2 | Her #2 /blogs/cara-hilangkan-tiny-bumps/; Cleo #8 /tiny-bumps-on-face-causes-treatments/ |   | tiny bumps / milia / strawberry skin | existing page, improve: blog/skin-bumps (consider split: new blog on milia) |
| kulit kusam | 1900 | 11 | 2470 | 2 | Cleo #9 /kulit-kusam-punca-cara-mengatasi-rawatan-untuk-kulit-lebih-berseri/; DrChong #10 /ms/blog/kulit-kusam/ |   | dull/dry skin & brightening | existing page, improve: blog/dull-skin, blog/skin-brightening-treatment — BM query: use /ms/ version |
| aesthetics clinics near me | 1900 | 29 | 2470 | 2 | RX #8 /; Cleo #9 / |   | "near me" / generic clinic | existing page, improve: homepage + /locations hub (mostly GBP / local pack) |
| small bumps on face | 2400 | 23 | 2400 | 1 | Cleo #4 /tiny-bumps-on-face-causes-treatments/ |   | tiny bumps / milia / strawberry skin | existing page, improve: blog/skin-bumps (consider split: new blog on milia) |
| small bumps on the face | 2400 | 28 | 2400 | 1 | Cleo #4 /tiny-bumps-on-face-causes-treatments/ |   | tiny bumps / milia / strawberry skin | existing page, improve: blog/skin-bumps (consider split: new blog on milia) |
| on face small bumps | 2400 | 22 | 2400 | 1 | Cleo #4 /tiny-bumps-on-face-causes-treatments/ |   | tiny bumps / milia / strawberry skin | existing page, improve: blog/skin-bumps (consider split: new blog on milia) |
| tiny bumps on face | 2400 | 22 | 2400 | 1 | Cleo #4 /tiny-bumps-on-face-causes-treatments/ |   | tiny bumps / milia / strawberry skin | existing page, improve: blog/skin-bumps (consider split: new blog on milia) |
| penyakit kulit | 2400 | 14 | 2400 | 1 | Cleo #5 /penyakit-kulit-jenis-jenis-simptom-dan-cara-rawatan/ |   | medical dermatology | confirm Kaiteki offers it: new page: blog (condition explainer, refer-out framing) — BM query: use /ms/ version |
| little bumps on face | 2400 | 23 | 2400 | 1 | Cleo #5 /tiny-bumps-on-face-causes-treatments/ |   | tiny bumps / milia / strawberry skin | existing page, improve: blog/skin-bumps (consider split: new blog on milia) |
| treatment hair loss | 3600 | 42 | 2160 | 1 | Cleo #11 /aesthetic-treatments/hair-loss-treatment/ |   | hair loss | existing page, improve: concerns/hair-loss + blog/hair-loss-treatment-malaysia-options-how-to-choose |
| co2 laser | 1600 | 29 | 2080 | 2 | DrChong #9 /service/fractional-co2-laser-acne-scar-treatment/; Cleo #12 /aesthetic-treatments/fractional-laser-resurfacing/ | #34 /technology/fractional-co2 GSC pos 15.3, 470 impr, 1 clk | CO2/fractional laser | existing page, improve: treatments/resurfacing-laser + blog/co2-fractional-laser |
| facial treatment | 1600 | 12 | 2080 | 2 | Her #7 /blogs/facial-treatment/; Cleo #8 /11-best-facial-treatments-in-selangor-kuala-lumpur/ |   | facials | existing page, improve: treatments/facial-treatments |
| jeragat in english | 1600 | 13 | 2080 | 2 | DrChong #5 /ms/blog/jeragat/; Her #12 /blogs/jenis-jenis-jeragat/ |   | pigmentation | existing page, improve: concerns/pigmentation — BM query: use /ms/ version |
| aesthetic clinic near me | 1900 | 18 | 1900 | 1 | Cleo #4 / |  GSC pos 15.5, 504 impr, 6 clk | "near me" / generic clinic | existing page, improve: homepage + /locations hub (mostly GBP / local pack) |
| fair skin | 1900 | 15 | 1900 | 1 | Cleo #3 /how-to-get-fair-skin-safely-tips-that-actually-work-in-malaysia/ |   | dull/dry skin & brightening | existing page, improve: blog/dull-skin, blog/skin-brightening-treatment |
| smile lines | 1900 | 10 | 1900 | 1 | Cleo #8 /smile-lines-exercises-treatment/ |   | wrinkles | existing page, improve: concerns/fine-lines-wrinkles; smile lines → blog/nasolabial-folds |
| facial spa | 1900 | 18 | 1900 | 1 | Her #10 /blogs/facial-treatment/ |   | facials | existing page, improve: treatments/facial-treatments |
| hair removal by laser | 2400 | 34 | 1872 | 3 | O2 #9 /hair-removal/; Cleo #12 /aesthetic-treatments/laser-hair-removal-kuala-lumpur-malaysia/; DrChong #15 /service/permanent-laser-hair-removal/ |   | laser hair removal | existing page, improve: treatments/laser-hair-removal (+ blog/diode-laser-hair-removal) |
| laser hair removal | 2400 | 45 | 1872 | 2 | Cleo #11 /aesthetic-treatments/laser-hair-removal-kuala-lumpur-malaysia/; O2 #12 /hair-removal/ |   | laser hair removal | existing page, improve: treatments/laser-hair-removal (+ blog/diode-laser-hair-removal) |
| hair removal laser treatment | 2400 | 33 | 1872 | 2 | O2 #9 /hair-removal/; DrChong #12 /service/permanent-laser-hair-removal/ |   | laser hair removal | existing page, improve: treatments/laser-hair-removal (+ blog/diode-laser-hair-removal) |
| radiofrequency | 2900 | 45 | 1740 | 1 | PeterChng #12 /treatment/radio-frequency-treatment |   | radiofrequency | existing page, improve: treatments/radiofrequency + blog/radiofrequency-skin-tightening |
| wart removal | 2900 | 42 | 1740 | 1 | PeterChng #18 /treatment/treatment-warts-skin-tags |   | warts | confirm Kaiteki offers it: new page: concern (warts) |
| jeragat muka | 1300 | 10 | 1690 | 2 | Cleo #4 /jenis-jenis-jeragat-di-muka-yang-ramai-tak-tahu/; Her #5 /blogs/punca-jeragat-muka/ |   | pigmentation | existing page, improve: concerns/pigmentation — BM query: use /ms/ version |
| ketiak | 1300 | 13 | 1690 | 2 | Cleo #7 /benjolan-di-ketiak-punca-bila-perlu-risau-dan-rawatan/; DrChong #8 /ms/blog/ketiak-gatal/ |   | medical dermatology | confirm Kaiteki offers it: new page: blog (condition explainer, refer-out framing) — BM query: use /ms/ version |
| skin clinic | 1300 | 28 | 1690 | 2 | DrChong #11 /; RX #14 / |   | "near me" / generic clinic | existing page, improve: homepage + /locations hub (mostly GBP / local pack) |
| retatrutide malaysia | 1600 | 23 | 1600 | 1 | Cleo #3 /retatrutide-malaysia-safety-clinical-trials-fda-approved-alternatives/ |   | GLP-1 weight-loss medicines | existing page, improve (care): blog/wegovy-vs-mounjaro, blog/mounjaro |
| hidung mancung | 1600 | 20 | 1600 | 1 | Cleo #8 /hidung-mancung-malaysia-pilihan-pembedahan-tanpa-pembedahan-risiko/ |   | nose thread/filler | existing page, improve: treatments/nose-thread-lift — BM query: use /ms/ version |
| milia seed | 1600 | 12 | 1600 | 1 | Cleo #11 /milia-milk-spots-causes-types-removal/ |   | tiny bumps / milia / strawberry skin | existing page, improve: blog/skin-bumps (consider split: new blog on milia) |
| kulit kering | 1600 | 20 | 1600 | 1 | Cleo #10 /kulit-kering-pedih-mengelupas-punca-cara-lembapkan/ |   | dull/dry skin & brightening | existing page, improve: blog/dull-skin, blog/skin-brightening-treatment — BM query: use /ms/ version |
| perut buncit | 1600 | 14 | 1600 | 1 | Cleo #11 /perut-buncit-punca-sebenar-dan-cara-mengatasinya-dengan-berkesan/ |   | body slimming | existing page, improve: concerns/body-slimming; blog/tips-to-reduce-belly-fat-without-surgery; blog/onda-coolwave-vs-coolsculpting-fat-cellulite (cellulite) — BM query: use /ms/ version |
| wegovy malaysia | 1600 | 12 | 1600 | 1 | Cleo #12 /aesthetic-treatments/saxenda-wegovy-ozempic-treatment-in-kuala-lumpur-malaysia/ |   | GLP-1 weight-loss medicines | existing page, improve (care): blog/wegovy-vs-mounjaro, blog/mounjaro |
| rambut gugur | 1600 | 13 | 1600 | 1 | Cleo #6 /rambut-gugur-punca-tanda-rawatan-cara-mengatasi-keguguran-rambut/ |   | hair loss | existing page, improve: concerns/hair-loss + blog/hair-loss-treatment-malaysia-options-how-to-choose — BM query: use /ms/ version |
| skin dullness | 1600 | 17 | 1600 | 1 | DrChong #14 /blog/dull-skin/ |   | dull/dry skin & brightening | existing page, improve: blog/dull-skin, blog/skin-brightening-treatment |
| selulit | 1600 | 12 | 1600 | 1 | DrChong #8 /ms/blog/selulit/ |   | body slimming | existing page, improve: concerns/body-slimming; blog/tips-to-reduce-belly-fat-without-surgery; blog/onda-coolwave-vs-coolsculpting-fat-cellulite (cellulite) — BM query: use /ms/ version |
| facial treatments near me | 1600 | 11 | 1600 | 1 | Her #6 /blogs/facial-treatment/ |   | "near me" / generic clinic | existing page, improve: homepage + /locations hub (mostly GBP / local pack) |
| facial treatment near me | 1600 | 8 | 1600 | 1 | Her #6 /blogs/facial-treatment/ |   | "near me" / generic clinic | existing page, improve: homepage + /locations hub (mostly GBP / local pack) |
| psoriasis treatment | 1600 | 18 | 1600 | 1 | PeterChng #9 /treatment/treatment-psoriasis |   | medical dermatology | confirm Kaiteki offers it: new page: blog (condition explainer, refer-out framing) |
| aesthetic clinics near me | 1900 | 37 | 1482 | 2 | RX #9 /; Her #14 / |   | "near me" / generic clinic | existing page, improve: homepage + /locations hub (mostly GBP / local pack) |
| near me aesthetic clinic | 1900 | 33 | 1482 | 2 | RX #8 /; Her #15 / |   | "near me" / generic clinic | existing page, improve: homepage + /locations hub (mostly GBP / local pack) |
| hair loss therapy | 3600 | 56 | 1404 | 2 | Cleo #10 /aesthetic-treatments/hair-loss-treatment/; O2 #15 /hair-loss/ |   | hair loss | existing page, improve: concerns/hair-loss + blog/hair-loss-treatment-malaysia-options-how-to-choose |
| dermapen treatment | 1300 | 16 | 1300 | 1 | Cleo #13 /aesthetic-treatments/microneedling-2/ |   | microneedling | existing page, improve: treatments/microneedling + blog/dermapen-vs-rf-microneedling |
| panau di muka | 1300 | 15 | 1300 | 1 | Cleo #5 /panau-di-muka-punca-cara-hilangkan-bila-jumpa-doktor/ |   | pigmentation | existing page, improve: concerns/pigmentation — BM query: use /ms/ version |
| chemical peel peeling | 1300 | 13 | 1300 | 1 | DrChong #2 /blog/chemical-peel-in-malaysia-a-safe-and-effective-solution-for-smoother-clearer-skin/ |   | chemical peel | confirm Kaiteki offers it: existing blog/chemical-peel; new page: treatment if offered |
| kening | 1300 | 16 | 1300 | 1 | DrChong #4 /ms/blog/kening-terkulai/ |   | medical dermatology | confirm Kaiteki offers it: new page: blog (condition explainer, refer-out framing) — BM query: use /ms/ version |
| crow's feet | 1300 | 22 | 1300 | 1 | DrChong #13 /blog/crows-feet/ |   | wrinkles | existing page, improve: concerns/fine-lines-wrinkles; smile lines → blog/nasolabial-folds |
| rejuran treatment | 1000 | 8 | 1300 | 4 | O2 #5 /article/face-skin/rejuran-treatment/; DrChong #6 /blog/rejuran-malaysia-price/; Cleo #7 /aesthetic-treatments/rejuran/; Her #8 /blogs/rejuran-treatment-malaysia-price-results/ |   | Rejuran | existing page, improve: technology/rejuran (+ blog/rejuran-healer, rejuran-hb-…) |
| subcision | 1000 | 18 | 1300 | 2 | DrChong #8 /service/subcision/; Her #10 /blogs/subcision-for-acne-scars/ |   | acne scars | existing page, improve: concerns/acne-scars (subcision: confirm offered) |
| lasik hair removal near me | 1000 | 19 | 1300 | 2 | DrChong #9 /our-treatments/laser-hair-removal/; O2 #13 /hair-removal/ |   | laser hair removal | existing page, improve: treatments/laser-hair-removal (+ blog/diode-laser-hair-removal) |
| laser for hair removal near me | 1000 | 15 | 1300 | 2 | O2 #9 /hair-removal/; DrChong #12 /service/permanent-laser-hair-removal/ |   | laser hair removal | existing page, improve: treatments/laser-hair-removal (+ blog/diode-laser-hair-removal) |
| aesthetic clinic | 1600 | 37 | 1248 | 2 | RX #5 /; Her #12 / |  GSC pos 10.6, 707 impr, 6 clk | "near me" / generic clinic | existing page, improve: homepage + /locations hub (mostly GBP / local pack) |
| skin care clinic near me | 880 | 27 | 1144 | 2 | DrChong #9 /; RX #11 / |   | "near me" / generic clinic | existing page, improve: homepage + /locations hub (mostly GBP / local pack) |
| parut jerawat | 880 | 9 | 1144 | 2 | Clique #8 /ms/acne; Her #9 /blogs/cara-hilangkan-parut-jerawat-cepat-berkesan/ |   | acne (incl. cystic/nodular, purging) | existing page, improve: concerns/acne (+ new blog: cystic/nodular acne; skin purging) — BM query: use /ms/ version |
| love handles | 1900 | 32 | 1140 | 1 | Clique #10 /blog/love-handles-causes-how-to-reduce |   | body slimming | existing page, improve: concerns/body-slimming; blog/tips-to-reduce-belly-fat-without-surgery; blog/onda-coolwave-vs-coolsculpting-fat-cellulite (cellulite) |
| microneedling | 2900 | 62 | 1131 | 3 | Cleo #13 /aesthetic-treatments/microneedling-2/; DrChong #17 /blog/microneedling-malaysia-benefits-recovery-safe-results/; Her #19 /blogs/microneedling-treatment/ |  GSC pos 14.5, 121 impr, 1 clk | microneedling | existing page, improve: treatments/microneedling + blog/dermapen-vs-rf-microneedling |
| chemical peels peeling | 1300 | 38 | 1014 | 2 | Cleo #5 /aesthetic-treatments/chemical-skin-peels/; O2 #8 /chemical-peel/ |   | chemical peel | confirm Kaiteki offers it: existing blog/chemical-peel; new page: treatment if offered |
| whitening drip | 1000 | 10 | 1000 | 1 | Cleo #2 /whitening-drip-treatment-and-side-effects/ |   | IV / whitening drip | confirm Kaiteki offers it: new page: blog (IV drip explainer) |
| drip whitening | 1000 | 11 | 1000 | 1 | Cleo #3 /whitening-drip-treatment-and-side-effects/ |   | IV / whitening drip | confirm Kaiteki offers it: new page: blog (IV drip explainer) |
| bibir kering | 1000 | 20 | 1000 | 1 | Cleo #9 /bibir-kering-dan-merekah-punca-bila-ia-cheilitis-dan-cara-rawat/ |   | dull/dry skin & brightening | existing page, improve: blog/dull-skin, blog/skin-brightening-treatment — BM query: use /ms/ version |
| milia face | 1000 | 20 | 1000 | 1 | DrChong #11 /blog/milia-on-face/ |   | tiny bumps / milia / strawberry skin | existing page, improve: blog/skin-bumps (consider split: new blog on milia) |
| milia on face | 1000 | 17 | 1000 | 1 | DrChong #6 /blog/milia-on-face/ |   | tiny bumps / milia / strawberry skin | existing page, improve: blog/skin-bumps (consider split: new blog on milia) |
| hair removal by laser near me | 1000 | 26 | 1000 | 1 | DrChong #11 /our-treatments/laser-hair-removal/ | #49 /treatments  | laser hair removal | existing page, improve: treatments/laser-hair-removal (+ blog/diode-laser-hair-removal) |
| near me laser hair removal | 1000 | 23 | 1000 | 1 | DrChong #8 /our-treatments/laser-hair-removal/ | #50 /treatments  | laser hair removal | existing page, improve: treatments/laser-hair-removal (+ blog/diode-laser-hair-removal) |
| suntikan mounjaro | 1000 | 13 | 1000 | 1 | Clique #9 /ms/blog/mounjaro-vs-saxenda |   | GLP-1 weight-loss medicines | existing page, improve (care): blog/wegovy-vs-mounjaro, blog/mounjaro — BM query: use /ms/ version |
| purging of skin | 1000 | 12 | 1000 | 1 | Her #11 /blogs/skin-purging/ |   | acne (incl. cystic/nodular, purging) | existing page, improve: concerns/acne (+ new blog: cystic/nodular acne; skin purging) |
| skin purge | 1000 | 18 | 1000 | 1 | Her #18 /blogs/skin-purging/ |   | acne (incl. cystic/nodular, purging) | existing page, improve: concerns/acne (+ new blog: cystic/nodular acne; skin purging) |
| psoriasis treatments | 1600 | 44 | 960 | 1 | PeterChng #16 /treatment/treatment-psoriasis |   | medical dermatology | confirm Kaiteki offers it: new page: blog (condition explainer, refer-out framing) |
| laser treatment for hair removal | 2400 | 54 | 936 | 2 | O2 #11 /hair-removal/; Cleo #13 /aesthetic-treatments/laser-hair-removal-kuala-lumpur-malaysia/ |   | laser hair removal | existing page, improve: treatments/laser-hair-removal (+ blog/diode-laser-hair-removal) |
| hair removal treatment laser | 2400 | 54 | 936 | 3 | Cleo #9 /aesthetic-treatments/laser-hair-removal-kuala-lumpur-malaysia/; O2 #13 /hair-removal/; DrChong #18 /blog/laser-hair-therapy-in-malaysia-what-you-need-to-know/ |   | laser hair removal | existing page, improve: treatments/laser-hair-removal (+ blog/diode-laser-hair-removal) |
| laser therapy hair removal | 2400 | 51 | 936 | 2 | DrChong #16 /blog/laser-hair-therapy-in-malaysia-what-you-need-to-know/; O2 #17 /hair-removal/ |   | laser hair removal | existing page, improve: treatments/laser-hair-removal (+ blog/diode-laser-hair-removal) |
| subcision treatment | 720 | 21 | 936 | 3 | DrChong #2 /service/subcision/; Her #10 /blogs/subcision-for-acne-scars/; RX #11 /services/skin-center/subcision/ |   | acne scars | existing page, improve: concerns/acne-scars (subcision: confirm offered) |
| strawberry skin | 880 | 11 | 880 | 1 | Cleo #5 /how-to-get-rid-of-strawberry-skin-that-actually-works/ |   | tiny bumps / milia / strawberry skin | existing page, improve: blog/skin-bumps (consider split: new blog on milia) |
| strawberries skin | 880 | 14 | 880 | 1 | DrChong #10 /blog/strawberry-skin/ |   | tiny bumps / milia / strawberry skin | existing page, improve: blog/skin-bumps (consider split: new blog on milia) |
| glass skin | 880 | 26 | 880 | 1 | Her #10 /blogs/glass-skin-and-how-to-achieve/ |   | dull/dry skin & brightening | existing page, improve: blog/dull-skin, blog/skin-brightening-treatment |
| purging skin | 880 | 23 | 880 | 1 | Her #15 /blogs/skin-purging/ |   | acne (incl. cystic/nodular, purging) | existing page, improve: concerns/acne (+ new blog: cystic/nodular acne; skin purging) |
| skin treatment clinic near me | 880 | 30 | 880 | 1 | RX #6 / |   | "near me" / generic clinic | existing page, improve: homepage + /locations hub (mostly GBP / local pack) |
| ring worm infection treatment | 880 | 16 | 880 | 1 | PeterChng #8 /treatment/treatment-ringworm |   | medical dermatology | confirm Kaiteki offers it: new page: blog (condition explainer, refer-out framing) |
| treatment prp | 2900 | 46 | 870 | 1 | PeterChng #19 /treatment/platelet-rich-plasma-prp |   | PRP | confirm Kaiteki offers it: blog/prp-injection, blog/hair-prp-boost-hair-health |
| crows feet | 1300 | 36 | 780 | 1 | DrChong #11 /blog/crows-feet/ |   | wrinkles | existing page, improve: concerns/fine-lines-wrinkles; smile lines → blog/nasolabial-folds |
| birthmark | 1300 | 32 | 780 | 1 | PeterChng #9 /article/5-interesting-myths-about-birthmarks-you-didnt-know |   | birthmark | existing page, improve: concerns/birthmark |
| rejuran skin booster | 590 | 9 | 767 | 2 | O2 #5 /article/face-skin/rejuran-treatment/; Her #9 /blogs/skin-booster-vs-rejuran/ | #37 /technology/rejuran  | Rejuran | existing page, improve: technology/rejuran (+ blog/rejuran-healer, rejuran-hb-…) |
| hair laser surgery | 2400 | 57 | 720 | 1 | Cleo #12 /aesthetic-treatments/laser-hair-removal-kuala-lumpur-malaysia/ |   | hair transplant | confirm Kaiteki offers it: blog/hair-transplant-everything-you-should-know |
| botak tengah | 720 | 15 | 720 | 1 | Cleo #6 /botak-tengah-punca-jenis-rawatan-terbaik/ |   | hair loss | existing page, improve: concerns/hair-loss + blog/hair-loss-treatment-malaysia-options-how-to-choose — BM query: use /ms/ version |
| jerawat badan | 720 | 13 | 720 | 1 | DrChong #8 /ms/blog/jerawat-belakang-badan-punca-rawatan-dan-pencegahan/ |   | acne (incl. cystic/nodular, purging) | existing page, improve: concerns/acne (+ new blog: cystic/nodular acne; skin purging) — BM query: use /ms/ version |
| mounjaro price | 720 | 10 | 720 | 1 | Her #6 /blogs/mounjaro-price-malaysia-2025/ |   | GLP-1 weight-loss medicines | existing page, improve (care): blog/wegovy-vs-mounjaro, blog/mounjaro |
| skinvive | 720 | 26 | 720 | 1 | Her #8 /blogs/skinvive-by-juvederm/ |   | SkinVive | confirm Kaiteki offers it: blog/skinvive-vs-rejuran |
| nctf | 720 | 9 | 720 | 1 | Her #9 /blogs/nctf-135ha/ |   | NCTF | existing page, improve: technology/nctf |
| clinic for skin care | 720 | 30 | 720 | 1 | RX #7 / |   | "near me" / generic clinic | existing page, improve: homepage + /locations hub (mostly GBP / local pack) |
| masseter botox | 720 | 17 | 720 | 1 | PeterChng #19 /article/patient-mailbox-botox-jawline-reshaping |   | jaw/masseter botox | existing page, improve: treatments/botulinum-toxin |
| reason for skin tags | 720 | 26 | 720 | 1 | PeterChng #15 /article/5-facts-about-your-skin-tags-you-should-know |   | skin tags | existing page, improve: concerns/skin-tags-moles |
| eczema in malaysia | 720 | 10 | 720 | 1 | PeterChng #11 /treatment/treatment-eczema |   | eczema | existing page, improve: blog/eczema-treatment-daily-skincare-to-clinic-care |
| hair clinic near me | 480 | 21 | 624 | 2 | Cleo #5 /aesthetic-treatments/hair-loss-treatment/; RX #12 / |   | "near me" / generic clinic | existing page, improve: homepage + /locations hub (mostly GBP / local pack) |
| skin booster injector | 480 | 10 | 624 | 2 | Cleo #2 /aesthetic-treatments/skin-booster-treatment-in-malaysia/; Her #6 /blogs/skin-booster-injection/ |   | skin booster | existing page, improve: treatments/skin-booster |
| laser treatment | 480 | 25 | 624 | 2 | DrChong #6 /our-treatments/acne-treatment/pico-laser/; O2 #8 /article/face-skin/pico-laser-price-malaysia/ | #25 /treatments  | laser (generic) | existing page, improve: treatments/pico-laser / resurfacing-laser |
| thread lifting nose | 480 | 21 | 624 | 2 | RX #5 /nosefillerorthreadlift/; DrChong #9 /blog/everything-you-need-to-know-about-nose-thread-lifts/ |   | nose thread/filler | existing page, improve: treatments/nose-thread-lift |
| hair removal laser | 480 | 24 | 624 | 2 | O2 #8 /hair-removal/; DrChong #10 /service/permanent-laser-hair-removal/ |   | laser hair removal | existing page, improve: treatments/laser-hair-removal (+ blog/diode-laser-hair-removal) |
| jb clinic | 480 | 20 | 624 | 2 | O2 #4 /johor-bahru-clinic/; RX #10 / | #31 /locations/southkey-johor-bahru  | JB local | existing page, improve: locations/southkey-johor-bahru + pelangi-johor-bahru |
| johor bahru clinic | 480 | 10 | 624 | 2 | O2 #6 /johor-bahru-clinic/; RX #19 / |   | JB local | existing page, improve: locations/southkey-johor-bahru + pelangi-johor-bahru |
| miliaria | 1000 | 34 | 600 | 1 | DrChong #4 /blog/heat-rash/ |   | tiny bumps / milia / strawberry skin | existing page, improve: blog/skin-bumps (consider split: new blog on milia) |
| muka breakout | 590 | 13 | 590 | 1 | Cleo #5 /muka-breakout-teruk-7-punca-cara-hilangkan-pantas/ |   | acne (incl. cystic/nodular, purging) | existing page, improve: concerns/acne (+ new blog: cystic/nodular acne; skin purging) — BM query: use /ms/ version |
| blind pimple | 590 | 22 | 590 | 1 | DrChong #5 /blog/blind-pimples/ |   | acne (incl. cystic/nodular, purging) | existing page, improve: concerns/acne (+ new blog: cystic/nodular acne; skin purging) |
| chemical peel treatment | 590 | 12 | 590 | 1 | DrChong #8 /service/chemical-peeling/ | #22 /blog/chemical-peel  | chemical peel | confirm Kaiteki offers it: existing blog/chemical-peel; new page: treatment if offered |
| exosomes injection | 590 | 10 | 590 | 1 | Clique #9 /blog/exosome-treatment-benefits | #33 /treatments/exosome-therapy  | exosome | existing page, improve: treatments/exosome-therapy |
| exosome injection | 590 | 8 | 590 | 1 | Clique #10 /blog/exosome-treatment-benefits | #24 /treatments/exosome-therapy  | exosome | existing page, improve: treatments/exosome-therapy |
| atrophic scar | 590 | 23 | 590 | 1 | Clique #7 /blog/atrophic-scars |   | acne scars | existing page, improve: concerns/acne-scars (subcision: confirm offered) |
| hair removal near me | 590 | 16 | 590 | 1 | O2 #8 /hair-removal/ |   | laser hair removal | existing page, improve: treatments/laser-hair-removal (+ blog/diode-laser-hair-removal) |
| cara hilangkan parut jerawat | 590 | 13 | 590 | 1 | Her #3 /blogs/cara-hilangkan-parut-jerawat-cepat-berkesan/ |   | acne (incl. cystic/nodular, purging) | existing page, improve: concerns/acne (+ new blog: cystic/nodular acne; skin purging) — BM query: use /ms/ version |
| nctf skin booster | 590 | 8 | 590 | 1 | Her #6 /blogs/nctf-135ha/ |   | NCTF | existing page, improve: technology/nctf |
| cara hilangkan jerawat | 590 | 14 | 590 | 1 | Her #5 /blogs/cara-hilangkan-parut-jerawat-cepat-berkesan/ |   | acne (incl. cystic/nodular, purging) | existing page, improve: concerns/acne (+ new blog: cystic/nodular acne; skin purging) — BM query: use /ms/ version |
| mounjaro price in malaysia | 590 | 9 | 590 | 1 | Her #5 /blogs/mounjaro-price-malaysia-2025/ |   | GLP-1 weight-loss medicines | existing page, improve (care): blog/wegovy-vs-mounjaro, blog/mounjaro |
| hairline transplants | 1900 | 53 | 570 | 1 | Clique #8 /blog/hair-transplant-malaysia |   | hair transplant | confirm Kaiteki offers it: blog/hair-transplant-everything-you-should-know |
| aesthetic clinic kuala lumpur | 720 | 36 | 562 | 2 | Cleo #4 /; RX #10 / |   | KL head terms | existing page, improve: homepage + KL location pages |
| melasma treatments | 720 | 43 | 562 | 3 | Clique #8 /melasma-treatment; DrChong #13 /blog/melasma-treatment-in-malaysia/; PeterChng #18 /article/melasma-vs-hyperpigmentation |   | melasma | existing page, improve: concerns/melasma |
| cream for wart removal | 880 | 37 | 528 | 1 | PeterChng #11 /treatment/treatment-warts-skin-tags |   | warts | confirm Kaiteki offers it: new page: concern (warts) |
| chemical peel | 1300 | 56 | 507 | 3 | Cleo #7 /aesthetic-treatments/chemical-skin-peels/; O2 #14 /chemical-peel/; DrChong #15 /service/chemical-peeling/ | #21 /blog/chemical-peel  | chemical peel | confirm Kaiteki offers it: existing blog/chemical-peel; new page: treatment if offered |
| chemical peeling | 1300 | 56 | 507 | 3 | O2 #5 /chemical-peel/; Cleo #12 /aesthetic-treatments/chemical-skin-peels/; DrChong #13 /service/chemical-peeling/ |   | chemical peel | confirm Kaiteki offers it: existing blog/chemical-peel; new page: treatment if offered |
| hair removal | 1300 | 46 | 507 | 2 | O2 #9 /hair-removal/; Cleo #14 /aesthetic-treatments/laser-hair-removal-kuala-lumpur-malaysia/ |   | laser hair removal | existing page, improve: treatments/laser-hair-removal (+ blog/diode-laser-hair-removal) |
| rejuran hb | 390 | 7 | 507 | 2 | Cleo #4 /aesthetic-treatments/rejuran/; Her #6 /blogs/rejuran-treatment-malaysia-price-results/ |  GSC pos 5.6, 626 impr, 2 clk | Rejuran | existing page, improve: technology/rejuran (+ blog/rejuran-healer, rejuran-hb-…) |
| rejuran injection | 390 | 24 | 507 | 3 | O2 #5 /article/face-skin/rejuran-treatment/; DrChong #6 /blog/rejuran-malaysia-price/; Her #9 /blogs/rejuran-treatment-malaysia-price-results/ |   | Rejuran | existing page, improve: technology/rejuran (+ blog/rejuran-healer, rejuran-hb-…) |
| pigmentation in malay | 390 | 17 | 507 | 2 | Clique #8 /ms/blog/melasma-vs-hyperpigmentation; O2 #10 /ms/pigmentation-treatment/ |   | pigmentation | existing page, improve: concerns/pigmentation |
| hollow cheeks | 480 | 17 | 480 | 1 | Cleo #6 /hollow-cheeks-causes-treatment-the-buccal-fat-warning/ |   | face shape / volume loss | existing page, improve: concerns/face-contouring + treatments/dermal-fillers |
| v shaped face | 480 | 12 | 480 | 1 | DrChong #4 /blog/v-shape-face-treatments/ |   | face shape / volume loss | existing page, improve: concerns/face-contouring + treatments/dermal-fillers |
| oil seed on face | 480 | 12 | 480 | 1 | DrChong #8 /blog/milia-on-face/ |   | tiny bumps / milia / strawberry skin | existing page, improve: blog/skin-bumps (consider split: new blog on milia) |
| types of lips | 480 | 23 | 480 | 1 | Clique #6 /blog/types-of-lip-shapes |   | lips (laser / filler) | existing page, improve: blog/lip-filler-malaysia-types-cost-what-to-expect; new blog: lip laser |
| hair transplant price | 480 | 28 | 480 | 1 | Clique #9 /blog/hair-transplant-malaysia |   | hair transplant | confirm Kaiteki offers it: blog/hair-transplant-everything-you-should-know |
| clinic johor bahru | 480 | 15 | 480 | 1 | O2 #7 /ms/johor-bahru-clinic/ |   | JB local | existing page, improve: locations/southkey-johor-bahru + pelangi-johor-bahru |
| clinics in johor bahru | 480 | 30 | 480 | 1 | O2 #8 /johor-bahru-clinic/ |   | JB local | existing page, improve: locations/southkey-johor-bahru + pelangi-johor-bahru |
| mounjaro injection price | 480 | 11 | 480 | 1 | Her #2 /blogs/mounjaro-price-malaysia-2025/ |   | GLP-1 weight-loss medicines | existing page, improve (care): blog/wegovy-vs-mounjaro, blog/mounjaro |
| cara hilangkan eye bag | 480 | 12 | 480 | 1 | Her #4 /blogs/cara-hilangkan-eyebag-dengan-cepat/ |   | eye bags | new page: blog (eye bags vs dark circles) → links concerns/dark-eye-circles, treatments/panda-eye-treatment — BM query: use /ms/ version |
| cara hilangkan eyebag | 480 | 11 | 480 | 1 | Her #5 /blogs/cara-hilangkan-eyebag-dengan-cepat/ |   | eye bags | new page: blog (eye bags vs dark circles) → links concerns/dark-eye-circles, treatments/panda-eye-treatment — BM query: use /ms/ version |
| skin boosters injections | 480 | 9 | 480 | 1 | Her #9 /blogs/skin-booster-injection/ | #31 /treatments/skin-booster  | skin booster | existing page, improve: treatments/skin-booster |
| nctf 135 ha | 480 | 9 | 480 | 1 | Her #12 /blogs/nctf-135ha/ | #46 /technology/nctf  | NCTF | existing page, improve: technology/nctf |
| harga mounjaro malaysia | 480 | 9 | 480 | 1 | Her #5 /blogs/mounjaro-price-malaysia-2025/ |   | GLP-1 weight-loss medicines | existing page, improve (care): blog/wegovy-vs-mounjaro, blog/mounjaro — BM query: use /ms/ version |
| cara hilangkan jeragat di muka | 480 | 14 | 480 | 1 | Her #8 /blogs/jeragat/ |   | pigmentation | existing page, improve: concerns/pigmentation — BM query: use /ms/ version |
| produk hilangkan jeragat di watson | 480 | 20 | 480 | 1 | Her #13 /blogs/jeragat/ |   | pigmentation | existing page, improve: concerns/pigmentation — BM query: use /ms/ version |
| hair doctor near me | 480 | 22 | 480 | 1 | RX #18 / |   | "near me" / generic clinic | existing page, improve: homepage + /locations hub (mostly GBP / local pack) |
| wart treatment | 480 | 29 | 480 | 1 | PeterChng #5 /treatment/treatment-warts-skin-tags |   | warts | confirm Kaiteki offers it: new page: concern (warts) |
| psoriasis in malaysia | 480 | 12 | 480 | 1 | PeterChng #9 /treatment/treatment-psoriasis |   | medical dermatology | confirm Kaiteki offers it: new page: blog (condition explainer, refer-out framing) |
| aesthetics near me | 590 | 34 | 460 | 3 | Cleo #6 /; RX #8 /; Her #13 / |   | "near me" / generic clinic | existing page, improve: homepage + /locations hub (mostly GBP / local pack) |
| face pores | 720 | 37 | 432 | 1 | O2 #11 /article/face-skin/how-to-minimize-pores-on-face/ |   | pores | existing page, improve: concerns/enlarged-pores |
| skin care clinic | 720 | 34 | 432 | 1 | RX #7 / |   | "near me" / generic clinic | existing page, improve: homepage + /locations hub (mostly GBP / local pack) |
| inject filler | 720 | 41 | 432 | 1 | PeterChng #7 /treatment/filler-botox-injection |   | fillers | existing page, improve: treatments/dermal-fillers |
| melasma treatment | 720 | 31 | 432 | 1 | PeterChng #10 /article/melasma-vs-hyperpigmentation |   | melasma | existing page, improve: concerns/melasma |
| antifungal cream for ringworm | 720 | 34 | 432 | 1 | PeterChng #17 /treatment/treatment-ringworm |   | medical dermatology | confirm Kaiteki offers it: new page: blog (condition explainer, refer-out framing) |
| laser treatment tattoo removal | 320 | 27 | 416 | 3 | Cleo #6 /aesthetic-treatments/laser-tattoo-removal/; O2 #9 /tattoo-removal/; PeterChng #10 /article/5-things-you-must-know-removing-your-tattoo | #80 /blog/tattoo-removal-laser-can-laser-fully-remove-it  | tattoo removal | existing page, improve: concerns/tattoo-removal |
| hair clinics | 320 | 22 | 416 | 2 | Cleo #4 /aesthetic-treatments/hair-loss-treatment/; RX #18 / |   | hair loss | existing page, improve: concerns/hair-loss + blog/hair-loss-treatment-malaysia-options-how-to-choose |
| remove tattoo laser | 320 | 28 | 416 | 3 | Cleo #4 /aesthetic-treatments/laser-tattoo-removal/; O2 #10 /tattoo-removal/; PeterChng #14 /article/5-things-you-must-know-removing-your-tattoo | #55 /concerns/tattoo-removal  | tattoo removal | existing page, improve: concerns/tattoo-removal |
| salmon dna injection | 320 | 9 | 416 | 2 | DrChong #4 /blog/salmon-dna-injection/; Her #5 /blogs/salmon-dna-injection/ |   | salmon DNA (PDRN) | existing page, improve: technology/rejuran / technology/plinest |
| laser treatment for hyperpigmentation | 320 | 14 | 416 | 2 | DrChong #6 /blog/laser-treatment-for-hyperpigmentation-in-malaysia/; PeterChng #14 /article/melasma-vs-hyperpigmentation |   | pigmentation | existing page, improve: concerns/pigmentation |
| dna salmon | 320 | 13 | 416 | 2 | DrChong #2 /blog/salmon-dna-injection/; Her #11 /blogs/salmon-dna-injection/ |   | salmon DNA (PDRN) | existing page, improve: technology/rejuran / technology/plinest |
| salmon dna | 320 | 11 | 416 | 2 | DrChong #2 /blog/salmon-dna-injection/; Her #12 /blogs/salmon-dna-injection/ |   | salmon DNA (PDRN) | existing page, improve: technology/rejuran / technology/plinest |
| muka cekung | 320 | 14 | 416 | 2 | DrChong #3 /ms/blog/pipi-cekung/; Clique #5 /ms/blog/sunken-cheeks | #33 /blog  | face shape / volume loss | existing page, improve: concerns/face-contouring + treatments/dermal-fillers — BM query: use /ms/ version |
| laser treatment hyperpigmentation | 320 | 18 | 416 | 2 | DrChong #7 /blog/laser-treatment-for-hyperpigmentation-in-malaysia/; PeterChng #14 /article/melasma-vs-hyperpigmentation | #23 /concerns/pigmentation  | pigmentation | existing page, improve: concerns/pigmentation |
| muka cengkung | 320 | 17 | 416 | 2 | Clique #2 /ms/blog/sunken-cheeks; DrChong #7 /ms/blog/pipi-cekung/ |   | face shape / volume loss | existing page, improve: concerns/face-contouring + treatments/dermal-fillers — BM query: use /ms/ version |
| rejuran malaysia | 320 | 13 | 416 | 2 | Her #5 /blogs/rejuran-treatment-malaysia-price-results/; DrChong #8 /blog/rejuran-malaysia-price/ |   | Rejuran | existing page, improve: technology/rejuran (+ blog/rejuran-healer, rejuran-hb-…) |
| pigment laser treatment | 320 | 20 | 416 | 2 | PeterChng #6 /treatment/pigment-laser; O2 #7 /pigmentation-treatment/ | #24 /concerns/pigmentation  | pigmentation | existing page, improve: concerns/pigmentation |
| lift with thread | 320 | 18 | 416 | 2 | Her #11 /blogs/thread-lift/; RX #17 /services/face-center/thread-lift-web/ |   | face thread lift | confirm Kaiteki offers it: blog/face-thread-lift (only nose-thread-lift treatment page exists) |
| face lifting treatment | 390 | 21 | 390 | 1 | Cleo #1 /aesthetic-treatments/hifu-facelift/ |   | face lifting | existing page, improve: concerns/face-lifting |
| laser yellow | 390 | 8 | 390 | 1 | DrChong #4 /blog/pico-laser-vs-dual-yellow-laser/ |   | yellow laser | existing page, improve: technology/pro-yellow |
| laser diode hair removal | 390 | 9 | 390 | 1 | DrChong #6 /service/permanent-laser-hair-removal/ | #26 /blog/diode-laser-hair-removal  | laser hair removal | existing page, improve: treatments/laser-hair-removal (+ blog/diode-laser-hair-removal) |
| jerawat belakang badan | 390 | 13 | 390 | 1 | DrChong #5 /ms/blog/jerawat-belakang-badan-punca-rawatan-dan-pencegahan/ |   | acne (incl. cystic/nodular, purging) | existing page, improve: concerns/acne (+ new blog: cystic/nodular acne; skin purging) — BM query: use /ms/ version |
| skin brightening treatments | 390 | 13 | 390 | 1 | O2 #7 /whitening-treatments/ |   | dull/dry skin & brightening | existing page, improve: blog/dull-skin, blog/skin-brightening-treatment |
| skinboosters treatment | 390 | 8 | 390 | 1 | Her #9 /blogs/skin-booster-injection/ |   | skin booster | existing page, improve: treatments/skin-booster |
| cara hilangkan jeragat | 390 | 14 | 390 | 1 | Her #8 /blogs/jeragat/ |   | pigmentation | existing page, improve: concerns/pigmentation — BM query: use /ms/ version |
| skin clinic johor bahru | 390 | 7 | 390 | 1 | RX #20 / |   | JB local | existing page, improve: locations/southkey-johor-bahru + pelangi-johor-bahru |
| flattened face | 390 | 13 | 390 | 1 | PeterChng #8 /article/patient-mailbox-reshaping-flat-facial-profile-non-surgically-fillers |   | face shape / volume loss | existing page, improve: concerns/face-contouring + treatments/dermal-fillers |
| flat face | 390 | 26 | 390 | 1 | PeterChng #8 /article/patient-mailbox-reshaping-flat-facial-profile-non-surgically-fillers |   | face shape / volume loss | existing page, improve: concerns/face-contouring + treatments/dermal-fillers |
| ringworm in malay | 390 | 14 | 390 | 1 | PeterChng #12 /treatment/treatment-ringworm |   | medical dermatology | confirm Kaiteki offers it: new page: blog (condition explainer, refer-out framing) |
| skin tags face | 590 | 36 | 354 | 1 | Clique #15 /blog/skin-tags |   | skin tags | existing page, improve: concerns/skin-tags-moles |
| peeling treatment | 590 | 34 | 354 | 1 | O2 #8 /chemical-peel/ |   | chemical peel | confirm Kaiteki offers it: existing blog/chemical-peel; new page: treatment if offered |
| skin rejuvenation treatment | 590 | 37 | 354 | 1 | O2 #10 /skin-rejuvenation/ |   | skin rejuvenation | existing page, improve: treatments/skin-booster / facial-treatments |
| tattoo laser removal near me | 260 | 12 | 338 | 3 | Cleo #5 /aesthetic-treatments/laser-tattoo-removal/; O2 #8 /tattoo-removal/; RX #20 /services/skin-center/tattooremoval/ | #22 /concerns/tattoo-removal  | "near me" / generic clinic | existing page, improve: homepage + /locations hub (mostly GBP / local pack) |
| best aesthetic clinic kuala lumpur | 260 | 28 | 338 | 2 | Cleo #4 /; RX #15 / |   | KL head terms | existing page, improve: homepage + KL location pages |
| best aesthetic clinic in kl | 260 | 27 | 338 | 2 | Cleo #4 /; RX #7 / |   | KL head terms | existing page, improve: homepage + KL location pages |
| jaw botox | 260 | 11 | 338 | 4 | Cleo #2 /aesthetic-treatments/v-shape-facial-rejuvenation/; Clique #6 /blog/masseter-botox; RX #7 /vshapebotox/; PeterChng #11 /article/jawline-reshaping-botox-%E2%80%93-5-interesting-facts |   | jaw/masseter botox | existing page, improve: treatments/botulinum-toxin |
| laser treatment for lip | 260 | 8 | 338 | 2 | DrChong #4 /blog/laser-treatment-for-dark-lips/; Clique #11 /blog/lip-laser-treatment-pico-laser |   | lips (laser / filler) | existing page, improve: blog/lip-filler-malaysia-types-cost-what-to-expect; new blog: lip laser |
| hiperpigmentasi | 260 | 10 | 338 | 2 | DrChong #5 /ms/rawatan-kami/hiperpigmentasi/; Clique #8 /ms/blog/melasma-vs-hyperpigmentation |   | pigmentation | existing page, improve: concerns/pigmentation — BM query: use /ms/ version |
| laser lips treatment | 260 | 8 | 338 | 2 | DrChong #6 /blog/laser-treatment-for-dark-lips/; Clique #7 /blog/lip-laser-treatment-pico-laser |   | lips (laser / filler) | existing page, improve: blog/lip-filler-malaysia-types-cost-what-to-expect; new blog: lip laser |
| lip laser treatment | 260 | 8 | 338 | 2 | DrChong #5 /blog/laser-treatment-for-dark-lips/; Clique #6 /blog/lip-laser-treatment-pico-laser |   | lips (laser / filler) | existing page, improve: blog/lip-filler-malaysia-types-cost-what-to-expect; new blog: lip laser |
| lips laser treatment | 260 | 8 | 338 | 2 | Clique #4 /blog/lip-laser-treatment-pico-laser; DrChong #6 /blog/laser-treatment-for-dark-lips/ |   | lips (laser / filler) | existing page, improve: blog/lip-filler-malaysia-types-cost-what-to-expect; new blog: lip laser |
| punca jeragat | 260 | 9 | 338 | 2 | Her #2 /blogs/punca-jeragat-muka/; DrChong #8 /ms/blog/jeragat/ |   | pigmentation | existing page, improve: concerns/pigmentation — BM query: use /ms/ version |
| slimming | 260 | 25 | 338 | 2 | O2 #7 /slimming/; Clique #14 /blog/what-are-body-slimming-treatments |   | body slimming | existing page, improve: concerns/body-slimming; blog/tips-to-reduce-belly-fat-without-surgery; blog/onda-coolwave-vs-coolsculpting-fat-cellulite (cellulite) |
| face lifting threads | 260 | 26 | 338 | 2 | Clique #13 /blog/face-thread-lift; Her #14 /blogs/thread-lift/ |   | face thread lift | confirm Kaiteki offers it: blog/face-thread-lift (only nose-thread-lift treatment page exists) |
| laser removal tattoo | 320 | 20 | 320 | 1 | Cleo #6 /aesthetic-treatments/laser-tattoo-removal/ | #25 /concerns/tattoo-removal  | tattoo removal | existing page, improve: concerns/tattoo-removal |
| kulit gatal dan berbiji | 320 | 13 | 320 | 1 | Cleo #2 /kulit-gatal-dan-berbiji-punca-jenis-dan-bila-perlu-risau/ |   | tiny bumps / milia / strawberry skin | existing page, improve: blog/skin-bumps (consider split: new blog on milia) — BM query: use /ms/ version |
| pori muka | 320 | 14 | 320 | 1 | Cleo #3 /cara-kecilkan-pori-muka-punca-skincare-rawatan-berkesan/ |   | pores | existing page, improve: concerns/enlarged-pores — BM query: use /ms/ version |
| small bumps on forehead | 320 | 22 | 320 | 1 | DrChong #3 /blog/tiny-bumps-on-forehead/ |   | tiny bumps / milia / strawberry skin | existing page, improve: blog/skin-bumps (consider split: new blog on milia) |
| hydra facial near me | 320 | 10 | 320 | 1 | DrChong #6 /blog/hydrafacial-near-me-lcp-certified-doctors-near-you-in-malaysia/ |   | "near me" / generic clinic | existing page, improve: homepage + /locations hub (mostly GBP / local pack) |
| hydrafacials near me | 320 | 9 | 320 | 1 | DrChong #5 /blog/hydrafacial-near-me-lcp-certified-doctors-near-you-in-malaysia/ |   | "near me" / generic clinic | existing page, improve: homepage + /locations hub (mostly GBP / local pack) |
| hydrafacial near me | 320 | 10 | 320 | 1 | DrChong #5 /blog/hydrafacial-near-me-lcp-certified-doctors-near-you-in-malaysia/ |   | "near me" / generic clinic | existing page, improve: homepage + /locations hub (mostly GBP / local pack) |
| pockmarks | 320 | 19 | 320 | 1 | DrChong #7 /blog/pockmarks/ |   | acne scars | existing page, improve: concerns/acne-scars (subcision: confirm offered) |
| tiny bumps on forehead | 320 | 17 | 320 | 1 | DrChong #4 /blog/tiny-bumps-on-forehead/ |   | tiny bumps / milia / strawberry skin | existing page, improve: blog/skin-bumps (consider split: new blog on milia) |
| hydrafacial near ne | 320 | 14 | 320 | 1 | DrChong #6 /blog/hydrafacial-near-me-lcp-certified-doctors-near-you-in-malaysia/ | #37 /technology/hydrafacial  | HydraFacial | existing page, improve: treatments/facial-treatments + blog/hydrafacial-ultimate-guide-to-clear-glowing-skin |
| punca jerawat | 320 | 11 | 320 | 1 | DrChong #8 /ms/blog/jerawat/ |   | acne (incl. cystic/nodular, purging) | existing page, improve: concerns/acne (+ new blog: cystic/nodular acne; skin purging) — BM query: use /ms/ version |
| cengkung | 320 | 13 | 320 | 1 | Clique #5 /ms/blog/sunken-cheeks |   | face shape / volume loss | existing page, improve: concerns/face-contouring + treatments/dermal-fillers — BM query: use /ms/ version |
| ekzema dishidrotik | 320 | 21 | 320 | 1 | Clique #6 /blog/dyshidrotic-eczema |   | eczema | existing page, improve: blog/eczema-treatment-daily-skincare-to-clinic-care |
| love handles body | 320 | 17 | 320 | 1 | Clique #8 /blog/love-handles-causes-how-to-reduce |   | body slimming | existing page, improve: concerns/body-slimming; blog/tips-to-reduce-belly-fat-without-surgery; blog/onda-coolwave-vs-coolsculpting-fat-cellulite (cellulite) |
| permanent hair removal | 320 | 27 | 320 | 1 | O2 #1 /hair-removal/ |   | laser hair removal | existing page, improve: treatments/laser-hair-removal (+ blog/diode-laser-hair-removal) |
| klinik kecantikan terdekat | 320 | 17 | 320 | 1 | O2 #7 /ms/puchong-clinic/ |   | "near me" / generic clinic | existing page, improve: homepage + /locations hub (mostly GBP / local pack) — BM query: use /ms/ version |
| clinic in petaling jaya | 320 | 21 | 320 | 1 | O2 #9 /petaling-jaya-branch/ |   | PJ local | existing page, improve: locations/petaling-jaya |
| klinik kulit shah alam | 320 | 8 | 320 | 1 | O2 #6 /ms/shah-alam-clinic/?o2k_setlang=ms |   | Shah Alam local | existing page, improve: locations/kota-kemuning — BM query: use /ms/ version |
| clinics in petaling jaya | 320 | 21 | 320 | 1 | O2 #12 /petaling-jaya-branch/ |   | PJ local | existing page, improve: locations/petaling-jaya |
| thread lift | 320 | 11 | 320 | 1 | Her #7 /blogs/thread-lift/ |   | face thread lift | confirm Kaiteki offers it: blog/face-thread-lift (only nose-thread-lift treatment page exists) |
| best facial near me | 320 | 15 | 320 | 1 | Her #7 /blogs/facial-treatment/ |   | "near me" / generic clinic | existing page, improve: homepage + /locations hub (mostly GBP / local pack) |
| mounjaro injection price malaysia | 320 | 10 | 320 | 1 | Her #4 /blogs/mounjaro-price-malaysia-2025/ |   | GLP-1 weight-loss medicines | existing page, improve (care): blog/wegovy-vs-mounjaro, blog/mounjaro |
| threads face | 320 | 11 | 320 | 1 | Her #9 /blogs/thread-lift/ |   | face thread lift | confirm Kaiteki offers it: blog/face-thread-lift (only nose-thread-lift treatment page exists) |
| clinic rx kuching skin aesthetics hair growth hair removal slimming | 320 | 18 | 320 | 1 | RX #2 / |   | laser hair removal | existing page, improve: treatments/laser-hair-removal (+ blog/diode-laser-hair-removal) |
| aesthetic doctor | 320 | 20 | 320 | 1 | RX #8 / |   | "near me" / generic clinic | existing page, improve: homepage + /locations hub (mostly GBP / local pack) |
| klinik aesthetic near me | 320 | 26 | 320 | 1 | RX #7 / |   | "near me" / generic clinic | existing page, improve: homepage + /locations hub (mostly GBP / local pack) — BM query: use /ms/ version |
| hair clinic | 320 | 14 | 320 | 1 | RX #17 / |   | hair loss | existing page, improve: concerns/hair-loss + blog/hair-loss-treatment-malaysia-options-how-to-choose |
| radio frequency treatment | 320 | 26 | 320 | 1 | PeterChng #5 /treatment/radio-frequency-treatment |   | radiofrequency | existing page, improve: treatments/radiofrequency + blog/radiofrequency-skin-tightening |
| aesthetic clinic kl | 390 | 34 | 304 | 2 | Cleo #4 /; RX #5 / |  GSC pos 23.4, 323 impr, 1 clk | KL head terms | existing page, improve: homepage + KL location pages |
| skin clinic in kuala lumpur | 390 | 32 | 304 | 2 | PeterChng #7 /; RX #16 / |   | KL head terms | existing page, improve: homepage + KL location pages |
| face rejuvenation treatment | 480 | 35 | 288 | 1 | O2 #12 /skin-rejuvenation/ |   | skin rejuvenation | existing page, improve: treatments/skin-booster / facial-treatments |
| skin rejuvenation therapy | 480 | 31 | 288 | 1 | O2 #13 /skin-rejuvenation/ |   | skin rejuvenation | existing page, improve: treatments/skin-booster / facial-treatments |
| kuala lumpur aesthetic clinic | 480 | 39 | 288 | 1 | Her #10 / |   | KL head terms | existing page, improve: homepage + KL location pages |
| breakout skin | 480 | 34 | 288 | 1 | Her #17 /blogs/skin-purging/ |   | acne (incl. cystic/nodular, purging) | existing page, improve: concerns/acne (+ new blog: cystic/nodular acne; skin purging) |
| melasma pigmentation | 480 | 44 | 288 | 1 | PeterChng #10 /article/melasma-vs-hyperpigmentation |   | melasma | existing page, improve: concerns/melasma |
| facial warts | 480 | 36 | 288 | 1 | PeterChng #17 /article/patient-mailbox-warts-my-face-i-always-try-cover |   | facials | existing page, improve: treatments/facial-treatments |
| ringworm cream | 480 | 34 | 288 | 1 | PeterChng #17 /treatment/treatment-ringworm |   | medical dermatology | confirm Kaiteki offers it: new page: blog (condition explainer, refer-out framing) |
| clinic aesthetic | 210 | 22 | 273 | 2 | Cleo #6 /; RX #7 / |   | "near me" / generic clinic | existing page, improve: homepage + /locations hub (mostly GBP / local pack) |
| hair loss treatment near me | 210 | 16 | 273 | 2 | Cleo #5 /aesthetic-treatments/hair-loss-treatment/; O2 #7 /hair-loss/ |   | "near me" / generic clinic | existing page, improve: homepage + /locations hub (mostly GBP / local pack) |
| aesthetic clinic in shah alam | 210 | 15 | 273 | 2 | O2 #4 /shah-alam-clinic/; DrChong #5 /location/shah-alam/ |   | Shah Alam local | existing page, improve: locations/kota-kemuning |
| laser remove scar | 210 | 29 | 273 | 2 | Clique #4 /scar-removal; PeterChng #15 /treatment/laser-treatment-scars-and-keloids |   | scars (general) | existing page, improve: concerns/acne-scars (no general scar page) |
| laser removal marks | 210 | 29 | 273 | 2 | Clique #6 /scar-removal; PeterChng #19 /treatment/laser-treatment-scars-and-keloids |   | laser (generic) | existing page, improve: treatments/pico-laser / resurfacing-laser |
| klinik rambut | 210 | 10 | 273 | 2 | O2 #10 /hair-loss/; Clique #11 /ms/hair-treatment |   | hair loss | existing page, improve: concerns/hair-loss + blog/hair-loss-treatment-malaysia-options-how-to-choose — BM query: use /ms/ version |
| facial clinic near me | 210 | 20 | 273 | 2 | RX #8 /; O2 #13 /ipoh-clinic/ |  GSC pos 15.9, 22 impr, 1 clk | "near me" / generic clinic | existing page, improve: homepage + /locations hub (mostly GBP / local pack) |
| face threading lift | 210 | 17 | 273 | 2 | Her #8 /blogs/thread-lift/; RX #19 /services/face-center/thread-lift-web/ |   | face thread lift | confirm Kaiteki offers it: blog/face-thread-lift (only nose-thread-lift treatment page exists) |
| skin clinic in kl | 210 | 27 | 273 | 2 | PeterChng #18 /; RX #20 / |   | KL head terms | existing page, improve: homepage + KL location pages |
| ringworm treatment | 880 | 47 | 264 | 1 | PeterChng #13 /treatment/treatment-ringworm |   | medical dermatology | confirm Kaiteki offers it: new page: blog (condition explainer, refer-out framing) |
| dead skin cells | 260 | 14 | 260 | 1 | Cleo #2 /dead-skin-cells-causes-signs-and-how-to-remove/ |   | dull/dry skin & brightening | existing page, improve: blog/dull-skin, blog/skin-brightening-treatment |
| remove tattoo near me | 260 | 14 | 260 | 1 | Cleo #2 /aesthetic-treatments/laser-tattoo-removal/ |   | "near me" / generic clinic | existing page, improve: homepage + /locations hub (mostly GBP / local pack) |
| tattoos removed near me | 260 | 10 | 260 | 1 | Cleo #5 /aesthetic-treatments/laser-tattoo-removal/ | #33 /concerns/tattoo-removal  | "near me" / generic clinic | existing page, improve: homepage + /locations hub (mostly GBP / local pack) |
| best aesthetic clinic kl | 260 | 27 | 260 | 1 | Cleo #4 / |   | KL head terms | existing page, improve: homepage + KL location pages |
| facial in kuala lumpur | 260 | 16 | 260 | 1 | Cleo #4 /11-best-facial-treatments-in-selangor-kuala-lumpur/ |   | KL head terms | existing page, improve: homepage + KL location pages |
| jenis kulit muka | 260 | 12 | 260 | 1 | Cleo #2 /jenis-kulit-muka-kenali-5-jenis-utama-cara-check-dengan-tepat/ |   | skin type (BM) | new page: blog (BM) — BM query: use /ms/ version |
| laser treatment for lips | 260 | 8 | 260 | 1 | DrChong #4 /blog/laser-treatment-for-dark-lips/ |   | lips (laser / filler) | existing page, improve: blog/lip-filler-malaysia-types-cost-what-to-expect; new blog: lip laser |
| laser treatment on lips | 260 | 12 | 260 | 1 | DrChong #2 /blog/laser-treatment-for-dark-lips/ |   | lips (laser / filler) | existing page, improve: blog/lip-filler-malaysia-types-cost-what-to-expect; new blog: lip laser |
| hydrafacial treatment | 260 | 23 | 260 | 1 | DrChong #2 /blog/hydrafacial/ | #37 /technology/hydrafacial GSC pos 16.2, 190 impr, 1 clk | HydraFacial | existing page, improve: treatments/facial-treatments + blog/hydrafacial-ultimate-guide-to-clear-glowing-skin |
| nodules pimples | 260 | 29 | 260 | 1 | DrChong #5 /blog/nodular-acne/ |   | acne (incl. cystic/nodular, purging) | existing page, improve: concerns/acne (+ new blog: cystic/nodular acne; skin purging) |
| nodule pimple | 260 | 25 | 260 | 1 | DrChong #8 /blog/nodular-acne/ |   | acne (incl. cystic/nodular, purging) | existing page, improve: concerns/acne (+ new blog: cystic/nodular acne; skin purging) |
| muka jerawat | 260 | 12 | 260 | 1 | DrChong #7 /ms/blog/jerawat/ |   | acne (incl. cystic/nodular, purging) | existing page, improve: concerns/acne (+ new blog: cystic/nodular acne; skin purging) — BM query: use /ms/ version |
| jerawat hormon | 260 | 14 | 260 | 1 | DrChong #7 /ms/blog/jerawat-hormon/ |   | acne (incl. cystic/nodular, purging) | existing page, improve: concerns/acne (+ new blog: cystic/nodular acne; skin purging) — BM query: use /ms/ version |
| pori tersumbat | 260 | 14 | 260 | 1 | DrChong #5 /ms/blog/liang-pori-tersumbat/ |   | pores | existing page, improve: concerns/enlarged-pores — BM query: use /ms/ version |
| pico laser benefits | 260 | 27 | 260 | 1 | DrChong #7 /blog/pico-laser-in-malaysia-benefits-and-results/ |   | pico laser | existing page, improve: treatments/pico-laser |
| eyebags or eyebag | 260 | 17 | 260 | 1 | Clique #2 /blog/eye-bags |   | eye bags | new page: blog (eye bags vs dark circles) → links concerns/dark-eye-circles, treatments/panda-eye-treatment |
| saxenda malaysia | 260 | 8 | 260 | 1 | Clique #7 /blog/saxenda-in-malaysia |   | GLP-1 weight-loss medicines | existing page, improve (care): blog/wegovy-vs-mounjaro, blog/mounjaro |
| buang tahi lalat | 260 | 9 | 260 | 1 | Clique #7 /ms/mole-removal | #21 /ms/concerns/skin-tags-moles GSC pos 14.3, 96 impr, 1 clk | skin tags | existing page, improve: concerns/skin-tags-moles — BM query: use /ms/ version |
| hair transplant malaysia price | 260 | 18 | 260 | 1 | Clique #10 /blog/hair-transplant-malaysia |   | hair transplant | confirm Kaiteki offers it: blog/hair-transplant-everything-you-should-know |
| rolling scars | 260 | 25 | 260 | 1 | Clique #10 /blog/rolling-scars |   | acne scars | existing page, improve: concerns/acne-scars (subcision: confirm offered) |
| hair transplant cost in malaysia | 260 | 19 | 260 | 1 | Clique #18 /blog/hair-transplant-malaysia |   | hair transplant | confirm Kaiteki offers it: blog/hair-transplant-everything-you-should-know |
| cost of hair transplant malaysia | 260 | 12 | 260 | 1 | Clique #17 /blog/hair-transplant-malaysia |   | hair transplant | confirm Kaiteki offers it: blog/hair-transplant-everything-you-should-know |
| hifu before and after | 260 | 7 | 260 | 1 | O2 #6 /article/face-skin/hifu-treatment-before-and-after/ |   | HIFU | existing page, improve: treatments/hifu |
| laser treatment face hair removal | 260 | 30 | 260 | 1 | O2 #12 /hair-removal/ |   | laser hair removal | existing page, improve: treatments/laser-hair-removal (+ blog/diode-laser-hair-removal) |
| hifu before and afters | 260 | 7 | 260 | 1 | O2 #8 /article/face-skin/hifu-treatment-before-and-after/ |   | HIFU | existing page, improve: treatments/hifu |
| peel skin | 260 | 29 | 260 | 1 | O2 #13 /chemical-peel/ |   | chemical peel | confirm Kaiteki offers it: existing blog/chemical-peel; new page: treatment if offered |
| cara hilangkan tiny bumps | 260 | 22 | 260 | 1 | Her #2 /blogs/cara-hilangkan-tiny-bumps/ |   | tiny bumps / milia / strawberry skin | existing page, improve: blog/skin-bumps (consider split: new blog on milia) — BM query: use /ms/ version |
| hilangkan parut jerawat | 260 | 10 | 260 | 1 | Her #4 /blogs/cara-hilangkan-parut-jerawat-cepat-berkesan/ |   | acne (incl. cystic/nodular, purging) | existing page, improve: concerns/acne (+ new blog: cystic/nodular acne; skin purging) — BM query: use /ms/ version |
| cara hilangkan jerawat di muka | 260 | 13 | 260 | 1 | Her #6 /blogs/cara-hilangkan-parut-jerawat-cepat-berkesan/ |   | acne (incl. cystic/nodular, purging) | existing page, improve: concerns/acne (+ new blog: cystic/nodular acne; skin purging) — BM query: use /ms/ version |
| petua hilangkan jeragat | 260 | 15 | 260 | 1 | Her #8 /blogs/jeragat/ |   | pigmentation | existing page, improve: concerns/pigmentation — BM query: use /ms/ version |
| cara nak hilangkan jerawat | 260 | 14 | 260 | 1 | Her #6 /blogs/cara-hilangkan-jerawat-dengan-cepat/ |   | acne (incl. cystic/nodular, purging) | existing page, improve: concerns/acne (+ new blog: cystic/nodular acne; skin purging) — BM query: use /ms/ version |
| tirzepatide malaysia price | 260 | 10 | 260 | 1 | Her #10 /blogs/mounjaro-malaysia/ |   | GLP-1 weight-loss medicines | existing page, improve (care): blog/wegovy-vs-mounjaro, blog/mounjaro |
| vampire facial | 260 | 29 | 260 | 1 | Her #10 /blogs/vampire-facial-malaysia/ |   | PRP | confirm Kaiteki offers it: blog/prp-injection, blog/hair-prp-boost-hair-health |
| mounjaro malaysia pharmacy | 260 | 7 | 260 | 1 | Her #6 /blogs/mounjaro-malaysia/ |   | GLP-1 weight-loss medicines | existing page, improve (care): blog/wegovy-vs-mounjaro, blog/mounjaro |
| mounjaro mims | 260 | 20 | 260 | 1 | Her #10 /blogs/mounjaro-malaysia/ |   | GLP-1 weight-loss medicines | existing page, improve (care): blog/wegovy-vs-mounjaro, blog/mounjaro |
| mesolipo injection | 260 | 9 | 260 | 1 | RX #7 /services/body-center/meso-lipoloss-therapy/ |   | body slimming | existing page, improve: concerns/body-slimming; blog/tips-to-reduce-belly-fat-without-surgery; blog/onda-coolwave-vs-coolsculpting-fat-cellulite (cellulite) |
| filler nose | 260 | 9 | 260 | 1 | RX #8 /nosefillerorthreadlift/ |   | nose thread/filler | existing page, improve: treatments/nose-thread-lift |
| fillers nose | 260 | 11 | 260 | 1 | RX #10 /nosefillerorthreadlift/ |   | nose thread/filler | existing page, improve: treatments/nose-thread-lift |
| removal tattoo near me | 260 | 11 | 260 | 1 | RX #17 /services/skin-center/tattooremoval/ | #21 /concerns/tattoo-removal  | "near me" / generic clinic | existing page, improve: homepage + /locations hub (mostly GBP / local pack) |
| chubby cheeks check | 260 | 25 | 260 | 1 | RX #18 /conditions/chubby-cheeks |   | double chin / chubby cheeks | new page: blog (double chin causes & options) → links concerns/face-contouring, treatments/fat-freezing |
| laser for hyperpigmentation | 260 | 21 | 260 | 1 | PeterChng #12 /article/melasma-vs-hyperpigmentation | #24 /concerns/pigmentation  | pigmentation | existing page, improve: concerns/pigmentation |
| hyper pigmentation laser treatment | 260 | 16 | 260 | 1 | PeterChng #10 /article/melasma-vs-hyperpigmentation | #23 /concerns/pigmentation  | pigmentation | existing page, improve: concerns/pigmentation |
| saggy face | 260 | 23 | 260 | 1 | PeterChng #11 /article/patient-mailbox-i%E2%80%99m-29-my-face-already-sagging |   | face lifting | existing page, improve: concerns/face-lifting |
| botox jaw | 260 | 16 | 260 | 1 | PeterChng #9 /article/jawline-reshaping-botox-%E2%80%93-5-interesting-facts |   | jaw/masseter botox | existing page, improve: treatments/botulinum-toxin |
| tattoo removal by laser | 320 | 44 | 250 | 3 | Cleo #7 /aesthetic-treatments/laser-tattoo-removal/; O2 #11 /tattoo-removal/; PeterChng #17 /article/5-things-you-must-know-removing-your-tattoo | #24 /concerns/tattoo-removal  | tattoo removal | existing page, improve: concerns/tattoo-removal |
| laser for tattoo removal | 320 | 38 | 250 | 2 | Cleo #2 /aesthetic-treatments/laser-tattoo-removal/; PeterChng #14 /article/5-things-you-must-know-removing-your-tattoo | #26 /concerns/tattoo-removal  | tattoo removal | existing page, improve: concerns/tattoo-removal |
| beauty clinics | 320 | 35 | 250 | 3 | Cleo #4 /; RX #5 /; O2 #9 /bangsar-clinic/ |   | "near me" / generic clinic | existing page, improve: homepage + /locations hub (mostly GBP / local pack) |
| facial hair removal | 390 | 34 | 234 | 1 | O2 #2 /hair-removal/ |   | laser hair removal | existing page, improve: treatments/laser-hair-removal (+ blog/diode-laser-hair-removal) |
| prp treatment for face | 390 | 34 | 234 | 1 | Her #10 /blogs/prp-face-treatment-malaysia/ |   | PRP | confirm Kaiteki offers it: blog/prp-injection, blog/hair-prp-boost-hair-health |
| aesthetic clinics in kl | 390 | 39 | 234 | 1 | Her #10 / |   | KL head terms | existing page, improve: homepage + KL location pages |
| prp treatment on face | 390 | 41 | 234 | 1 | Her #11 /blogs/prp-face-treatment-malaysia/ |   | PRP | confirm Kaiteki offers it: blog/prp-injection, blog/hair-prp-boost-hair-health |
| prp therapy for face | 390 | 36 | 234 | 1 | Her #16 /blogs/prp-face-treatment-malaysia/ |   | PRP | confirm Kaiteki offers it: blog/prp-injection, blog/hair-prp-boost-hair-health |
| skin care near me | 390 | 35 | 234 | 1 | RX #12 / |   | "near me" / generic clinic | existing page, improve: homepage + /locations hub (mostly GBP / local pack) |
| hair thinning causes | 720 | 58 | 216 | 1 | O2 #4 /article/hair-loss/why-is-my-hair-thinning/ |   | hair loss | existing page, improve: concerns/hair-loss + blog/hair-loss-treatment-malaysia-options-how-to-choose |
| botox injections | 720 | 53 | 216 | 1 | PeterChng #11 /treatment/filler-botox-injection |   | botox | existing page, improve: treatments/botulinum-toxin + blog/botox |
| hair loss clinic near me | 210 | 25 | 210 | 1 | Cleo #5 /aesthetic-treatments/hair-loss-treatment/ |   | "near me" / generic clinic | existing page, improve: homepage + /locations hub (mostly GBP / local pack) |
| fractional laser | 210 | 28 | 210 | 1 | Cleo #6 /aesthetic-treatments/fractional-laser-resurfacing/ | #47 /technology/fractional-co2  | CO2/fractional laser | existing page, improve: treatments/resurfacing-laser + blog/co2-fractional-laser |
| treatment for hair loss near me | 210 | 10 | 210 | 1 | Cleo #5 /aesthetic-treatments/hair-loss-treatment/ |   | "near me" / generic clinic | existing page, improve: homepage + /locations hub (mostly GBP / local pack) |
| hairfall treatment near me | 210 | 22 | 210 | 1 | Cleo #5 /aesthetic-treatments/hair-loss-treatment/ |   | "near me" / generic clinic | existing page, improve: homepage + /locations hub (mostly GBP / local pack) |
| carbon laser | 210 | 19 | 210 | 1 | DrChong #4 /service/carbon-laser/ |  GSC pos 6.3, 135 impr, 1 clk | CO2/fractional laser | existing page, improve: treatments/resurfacing-laser + blog/co2-fractional-laser |
| laser to remove scars | 210 | 21 | 210 | 1 | DrChong #2 /our-treatments/scar-pores/ |   | scars (general) | existing page, improve: concerns/acne-scars (no general scar page) |
| jerawat nodules | 210 | 15 | 210 | 1 | DrChong #5 /ms/blog/jerawat-nodular/ |   | acne (incl. cystic/nodular, purging) | existing page, improve: concerns/acne (+ new blog: cystic/nodular acne; skin purging) — BM query: use /ms/ version |
| jerawat nodul | 210 | 14 | 210 | 1 | DrChong #6 /ms/blog/jerawat-nodular/ |   | acne (incl. cystic/nodular, purging) | existing page, improve: concerns/acne (+ new blog: cystic/nodular acne; skin purging) — BM query: use /ms/ version |
| fillers radiesse | 210 | 20 | 210 | 1 | DrChong #10 /blog/radiesse-filler/ |   | fillers | existing page, improve: treatments/dermal-fillers |
| ruam panas gatal | 210 | 12 | 210 | 1 | DrChong #9 /ms/blog/ruam-panas/ |   | medical dermatology | confirm Kaiteki offers it: new page: blog (condition explainer, refer-out framing) — BM query: use /ms/ version |
| body slimming | 210 | 9 | 210 | 1 | Clique #8 /blog/body-sculpting-2 |  GSC pos 7.5, 174 impr, 1 clk | body slimming | existing page, improve: concerns/body-slimming; blog/tips-to-reduce-belly-fat-without-surgery; blog/onda-coolwave-vs-coolsculpting-fat-cellulite (cellulite) |
| wrinkles under eyes | 210 | 10 | 210 | 1 | Clique #5 /fine-lines-under-eyes |   | under-eye | existing page, improve: concerns/dark-eye-circles |
| scar treatment by laser | 210 | 27 | 210 | 1 | Clique #3 /scar-removal |   | scars (general) | existing page, improve: concerns/acne-scars (no general scar page) |
| laser for scar removal | 210 | 26 | 210 | 1 | Clique #4 /scar-removal |   | scars (general) | existing page, improve: concerns/acne-scars (no general scar page) |
| tona kulit tidak sekata | 210 | 9 | 210 | 1 | Clique #6 /ms/uneven-skin-tone |   | pigmentation | existing page, improve: concerns/pigmentation — BM query: use /ms/ version |
| tona kulit tak sekata | 210 | 8 | 210 | 1 | Clique #7 /ms/uneven-skin-tone |   | pigmentation | existing page, improve: concerns/pigmentation — BM query: use /ms/ version |
| scar removal with laser | 210 | 23 | 210 | 1 | Clique #9 /scar-removal |   | scars (general) | existing page, improve: concerns/acne-scars (no general scar page) |
| laser treatment scar removal | 210 | 20 | 210 | 1 | Clique #9 /scar-removal |   | scars (general) | existing page, improve: concerns/acne-scars (no general scar page) |
| gelap mata | 210 | 13 | 210 | 1 | Clique #9 /ms/blog/dark-eye-circles |   | under-eye | existing page, improve: concerns/dark-eye-circles — BM query: use /ms/ version |
| emsella | 210 | 15 | 210 | 1 | Clique #13 /blog/emsella-benefits-differences-from-other-treatments |   | Emsella | confirm Kaiteki offers it: new page: treatment |
| skin wrinkles under eyes | 210 | 11 | 210 | 1 | Clique #10 /fine-lines-under-eyes |   | under-eye | existing page, improve: concerns/dark-eye-circles |
| rawatan rambut gugur | 210 | 15 | 210 | 1 | Clique #10 /ms/hair-treatment |   | hair loss | existing page, improve: concerns/hair-loss + blog/hair-loss-treatment-malaysia-options-how-to-choose — BM query: use /ms/ version |
| box scars | 210 | 26 | 210 | 1 | O2 #5 /acne-scar-treatment/ |   | acne scars | existing page, improve: concerns/acne-scars (subcision: confirm offered) |
| skin brightening treatment | 210 | 15 | 210 | 1 | O2 #8 /whitening-treatments/ | #116 /concerns/pigmentation  | dull/dry skin & brightening | existing page, improve: blog/dull-skin, blog/skin-brightening-treatment |
| hair laser removal | 210 | 25 | 210 | 1 | O2 #9 /hair-removal/ |   | laser hair removal | existing page, improve: treatments/laser-hair-removal (+ blog/diode-laser-hair-removal) |
| box scar | 210 | 27 | 210 | 1 | O2 #8 /acne-scar-treatment/ |   | acne scars | existing page, improve: concerns/acne-scars (subcision: confirm offered) |
| pores skin | 210 | 23 | 210 | 1 | O2 #11 /article/face-skin/how-to-minimize-pores-on-face/ |   | pores | existing page, improve: concerns/enlarged-pores |
| cara hilangkan parut hitam dengan cepat | 210 | 8 | 210 | 1 | Her #4 /blogs/cara-hilangkan-parut-jerawat-cepat-berkesan/ |   | acne scars | existing page, improve: concerns/acne-scars (subcision: confirm offered) — BM query: use /ms/ version |
| mounjaro face | 210 | 15 | 210 | 1 | Her #6 /blogs/mounjaro-face-causes-prevention-treatment/ |   | GLP-1 weight-loss medicines | existing page, improve (care): blog/wegovy-vs-mounjaro, blog/mounjaro |
| muka jeragat | 210 | 12 | 210 | 1 | Her #6 /blogs/punca-jeragat-muka/ |   | pigmentation | existing page, improve: concerns/pigmentation — BM query: use /ms/ version |
| muka berlubang | 210 | 7 | 210 | 1 | Her #6 /blogs/cara-hilangkan-parut-jerawat-cepat-berkesan/ | #40 /blog  | acne scars | existing page, improve: concerns/acne-scars (subcision: confirm offered) — BM query: use /ms/ version |
| cara hilangkan hitam bawah mata | 210 | 10 | 210 | 1 | Her #10 /blogs/cara-hilangkan-eyebag-dengan-cepat/ |   | under-eye | existing page, improve: concerns/dark-eye-circles — BM query: use /ms/ version |
| semaglutide malaysia | 210 | 12 | 210 | 1 | Her #7 /blogs/ozempic-malaysia/ |   | GLP-1 weight-loss medicines | existing page, improve (care): blog/wegovy-vs-mounjaro, blog/mounjaro |
| laser skin treatment | 210 | 22 | 210 | 1 | Her #10 /aesthetic-treatments/laser-skin-treatment/ |   | laser (generic) | existing page, improve: treatments/pico-laser / resurfacing-laser |
| skin treatments laser | 210 | 30 | 210 | 1 | Her #10 /aesthetic-treatments/laser-skin-treatment/ | #44 /treatments  | laser (generic) | existing page, improve: treatments/pico-laser / resurfacing-laser |
| kulit putih | 210 | 14 | 210 | 1 | Her #10 /blogs/cara-putihkan-kulit-muka/ |   | dull/dry skin & brightening | existing page, improve: blog/dull-skin, blog/skin-brightening-treatment — BM query: use /ms/ version |
| face lift using threads | 210 | 26 | 210 | 1 | Her #13 /blogs/thread-lift/ |   | face thread lift | confirm Kaiteki offers it: blog/face-thread-lift (only nose-thread-lift treatment page exists) |
| cara kecutkan jerawat | 210 | 12 | 210 | 1 | Her #8 /blogs/cara-hilangkan-parut-jerawat-cepat-berkesan/ |   | acne (incl. cystic/nodular, purging) | existing page, improve: concerns/acne (+ new blog: cystic/nodular acne; skin purging) — BM query: use /ms/ version |
| parut jerawat hitam | 210 | 9 | 210 | 1 | Her #6 /blogs/cara-hilangkan-parut-jerawat-cepat-berkesan/ |   | acne (incl. cystic/nodular, purging) | existing page, improve: concerns/acne (+ new blog: cystic/nodular acne; skin purging) — BM query: use /ms/ version |
| hifu treatment face | 210 | 23 | 210 | 1 | Her #15 /blogs/hifu-treatment-malaysia/ |   | HIFU | existing page, improve: treatments/hifu |
| mounjaro 5mg price malaysia | 210 | 13 | 210 | 1 | Her #5 /blogs/mounjaro-price-malaysia-2025/ |   | GLP-1 weight-loss medicines | existing page, improve (care): blog/wegovy-vs-mounjaro, blog/mounjaro |
| facial care | 210 | 17 | 210 | 1 | Her #13 /blogs/facial-treatment/ |   | facials | existing page, improve: treatments/facial-treatments |
| korean glass skin | 210 | 28 | 210 | 1 | Her #10 /blogs/glass-skin-and-how-to-achieve/ |   | dull/dry skin & brightening | existing page, improve: blog/dull-skin, blog/skin-brightening-treatment |
| mounjaro malaysia where to buy | 210 | 7 | 210 | 1 | Her #7 /blogs/mounjaro-price-malaysia-2025/ |   | GLP-1 weight-loss medicines | existing page, improve (care): blog/wegovy-vs-mounjaro, blog/mounjaro |
| thin lips | 210 | 20 | 210 | 1 | RX #4 /conditions/thin-lips |   | lips (laser / filler) | existing page, improve: blog/lip-filler-malaysia-types-cost-what-to-expect; new blog: lip laser |
| klinik rambut near me | 210 | 23 | 210 | 1 | RX #17 / |   | "near me" / generic clinic | existing page, improve: homepage + /locations hub (mostly GBP / local pack) — BM query: use /ms/ version |
| for stretch marks treatment | 210 | 27 | 210 | 1 | PeterChng #2 /treatment/laser-treatment-stretch-marks |   | stretch marks | confirm Kaiteki offers it: blog/stretch-mark |
| botox jawline | 210 | 17 | 210 | 1 | PeterChng #4 /article/jawline-reshaping-botox-%E2%80%93-5-interesting-facts |   | jaw/masseter botox | existing page, improve: treatments/botulinum-toxin |
| jawline botox | 210 | 10 | 210 | 1 | PeterChng #2 /article/jawline-reshaping-botox-%E2%80%93-5-interesting-facts |   | jaw/masseter botox | existing page, improve: treatments/botulinum-toxin |
| scar removal laser | 210 | 26 | 210 | 1 | PeterChng #7 /treatment/laser-treatment-scars-and-keloids |   | scars (general) | existing page, improve: concerns/acne-scars (no general scar page) |
| scar laser treatment | 210 | 20 | 210 | 1 | PeterChng #6 /treatment/laser-treatment-scars-and-keloids |   | scars (general) | existing page, improve: concerns/acne-scars (no general scar page) |
| laser marks removal | 210 | 20 | 210 | 1 | PeterChng #11 /treatment/laser-treatment-scars-and-keloids |   | laser (generic) | existing page, improve: treatments/pico-laser / resurfacing-laser |
| laser scar removal | 210 | 20 | 210 | 1 | PeterChng #10 /treatment/laser-treatment-scars-and-keloids |   | scars (general) | existing page, improve: concerns/acne-scars (no general scar page) |
| dermal fillers for under eyes | 210 | 17 | 210 | 1 | PeterChng #14 /article/patient-mailbox-dermal-fillers-dark-under-eye-circles |   | under-eye | existing page, improve: concerns/dark-eye-circles |
| warts cream | 210 | 29 | 210 | 1 | PeterChng #16 /treatment/treatment-warts-skin-tags |   | warts | confirm Kaiteki offers it: new page: concern (warts) |
| laser hair removal face | 260 | 37 | 203 | 2 | DrChong #4 /service/permanent-laser-hair-removal/; O2 #16 /hair-removal/ |   | laser hair removal | existing page, improve: treatments/laser-hair-removal (+ blog/diode-laser-hair-removal) |
| hair treatment growth | 320 | 33 | 192 | 1 | DrChong #3 /our-treatments/hair-growth/ |   | hair loss | existing page, improve: concerns/hair-loss + blog/hair-loss-treatment-malaysia-options-how-to-choose |
| treatment hair growth | 320 | 40 | 192 | 1 | DrChong #5 /our-treatments/hair-growth/ |   | hair loss | existing page, improve: concerns/hair-loss + blog/hair-loss-treatment-malaysia-options-how-to-choose |
| hair treatment for growth | 320 | 45 | 192 | 1 | DrChong #9 /our-treatments/hair-growth/ |   | hair loss | existing page, improve: concerns/hair-loss + blog/hair-loss-treatment-malaysia-options-how-to-choose |
| face hair removal laser | 320 | 38 | 192 | 1 | DrChong #11 /service/permanent-laser-hair-removal/ |   | laser hair removal | existing page, improve: treatments/laser-hair-removal (+ blog/diode-laser-hair-removal) |
| facial laser hair removal | 320 | 34 | 192 | 1 | DrChong #9 /our-treatments/laser-hair-removal/ |   | laser hair removal | existing page, improve: treatments/laser-hair-removal (+ blog/diode-laser-hair-removal) |
| keloids removal | 320 | 35 | 192 | 1 | O2 #5 /keloid-scar-removal/ |   | keloids | confirm Kaiteki offers it: blog/keloid-scar-treatment-malaysia |
| perm hair removal | 320 | 31 | 192 | 1 | O2 #9 /hair-removal/ |   | laser hair removal | existing page, improve: treatments/laser-hair-removal (+ blog/diode-laser-hair-removal) |
| eyebag cure | 590 | 52 | 177 | 1 | Clique #8 /blog/eye-bags |   | eye bags | new page: blog (eye bags vs dark circles) → links concerns/dark-eye-circles, treatments/panda-eye-treatment |
| newest skin booster | 170 | 9 | 170 | 1 | Cleo #2 /aesthetic-treatments/plinest-newest-treatment/ | #28 /technology/plinest  | skin booster | existing page, improve: treatments/skin-booster |
| sunken cheeks | 170 | 10 | 170 | 1 | Clique #5 /blog/sunken-cheeks |   | face shape / volume loss | existing page, improve: concerns/face-contouring + treatments/dermal-fillers |
| treatment double chin | 170 | 14 | 170 | 1 | Clique #5 /double-chin |   | double chin / chubby cheeks | new page: blog (double chin causes & options) → links concerns/face-contouring, treatments/fat-freezing |
| wrinkles under eye | 170 | 14 | 170 | 1 | Clique #8 /fine-lines-under-eyes |   | under-eye | existing page, improve: concerns/dark-eye-circles |
| treatment of double chin | 170 | 27 | 170 | 1 | Clique #10 /double-chin |   | double chin / chubby cheeks | new page: blog (double chin causes & options) → links concerns/face-contouring, treatments/fat-freezing |
| wrinkle under eye | 170 | 9 | 170 | 1 | Clique #11 /fine-lines-under-eyes |   | under-eye | existing page, improve: concerns/dark-eye-circles |
| muka stim | 170 | 19 | 170 | 1 | Clique #9 /ms/jovena-face-stim |   | face lifting | existing page, improve: concerns/face-lifting — BM query: use /ms/ version |
| rawatan muka | 170 | 9 | 170 | 1 | O2 #11 /ms/face-skin/ | #23 /ms/treatments/facial-treatments  | facials | existing page, improve: treatments/facial-treatments — BM query: use /ms/ version |
| skin rejuvenation | 170 | 26 | 170 | 1 | O2 #12 /skin-rejuvenation/ |   | skin rejuvenation | existing page, improve: treatments/skin-booster / facial-treatments |
| ubat jeragat | 170 | 13 | 170 | 1 | Her #6 /blogs/skincare-untuk-jeragat/ |   | pigmentation | existing page, improve: concerns/pigmentation — BM query: use /ms/ version |
| stretch marks removal | 170 | 30 | 170 | 1 | PeterChng #1 /treatment/laser-treatment-stretch-marks |   | stretch marks | confirm Kaiteki offers it: blog/stretch-mark |
| stretch mark removal | 170 | 15 | 170 | 1 | PeterChng #3 /treatment/laser-treatment-stretch-marks |   | stretch marks | confirm Kaiteki offers it: blog/stretch-mark |
| kuala lumpur skin clinic | 210 | 34 | 164 | 3 | Cleo #4 /; DrChong #12 /; RX #19 / |   | KL head terms | existing page, improve: homepage + KL location pages |
| best aesthetic clinic in kuala lumpur | 210 | 44 | 164 | 2 | Cleo #5 /; RX #10 / |   | KL head terms | existing page, improve: homepage + KL location pages |
| clinic aesthetic near me | 210 | 32 | 164 | 3 | Cleo #4 /; DrChong #7 /; RX #15 / |   | "near me" / generic clinic | existing page, improve: homepage + /locations hub (mostly GBP / local pack) |
| laser for facial hair removal | 260 | 32 | 156 | 1 | DrChong #4 /service/permanent-laser-hair-removal/ |   | laser hair removal | existing page, improve: treatments/laser-hair-removal (+ blog/diode-laser-hair-removal) |
| laser facial hair removal treatment | 260 | 39 | 156 | 1 | DrChong #9 /our-treatments/laser-hair-removal/ |   | laser hair removal | existing page, improve: treatments/laser-hair-removal (+ blog/diode-laser-hair-removal) |
| laser treatment face hair | 260 | 44 | 156 | 1 | O2 #15 /hair-removal/ |   | laser hair removal | existing page, improve: treatments/laser-hair-removal (+ blog/diode-laser-hair-removal) |
| laser hair for face | 260 | 44 | 156 | 1 | O2 #14 /hair-removal/ |   | laser hair removal | existing page, improve: treatments/laser-hair-removal (+ blog/diode-laser-hair-removal) |
| treatment for stretchmark | 260 | 32 | 156 | 1 | PeterChng #7 /treatment/laser-treatment-stretch-marks |   | stretch marks | confirm Kaiteki offers it: blog/stretch-mark |
| treatment for stretch marks | 260 | 39 | 156 | 1 | PeterChng #8 /treatment/laser-treatment-stretch-marks |   | stretch marks | confirm Kaiteki offers it: blog/stretch-mark |
| body slimming treatment | 140 | 26 | 140 | 1 | DrChong #5 /blog/best-non-invasive-weight-loss-treatments-in-malaysia/ |  GSC pos 7.5, 228 impr, 1 clk | body slimming | existing page, improve: concerns/body-slimming; blog/tips-to-reduce-belly-fat-without-surgery; blog/onda-coolwave-vs-coolsculpting-fat-cellulite (cellulite) |
| mounjaro johor bahru | 140 | 30 | 140 | 1 | Her #3 /blogs/mounjaro-price-malaysia-2025/ |   | GLP-1 weight-loss medicines | existing page, improve (care): blog/wegovy-vs-mounjaro, blog/mounjaro |
| skin clinic kl | 210 | 40 | 126 | 1 | Cleo #4 / |   | KL head terms | existing page, improve: homepage + KL location pages |
| laser treatment for skin | 210 | 43 | 126 | 1 | DrChong #14 /blog/laser-treatment-for-hyperpigmentation-in-malaysia/ |   | laser (generic) | existing page, improve: treatments/pico-laser / resurfacing-laser |
| laser treatment skin | 210 | 31 | 126 | 1 | DrChong #14 /blog/skin-laser-treatment-resurfacing/ |   | laser (generic) | existing page, improve: treatments/pico-laser / resurfacing-laser |
| skin laser treatment | 210 | 32 | 126 | 1 | DrChong #14 /blog/skin-laser-treatment-resurfacing/ | #44 /treatments  | laser (generic) | existing page, improve: treatments/pico-laser / resurfacing-laser |
| threads for face lift | 210 | 33 | 126 | 1 | Her #12 /blogs/thread-lift/ |   | face thread lift | confirm Kaiteki offers it: blog/face-thread-lift (only nose-thread-lift treatment page exists) |
| scars laser treatment | 210 | 32 | 126 | 1 | PeterChng #5 /treatment/laser-treatment-scars-and-keloids |   | scars (general) | existing page, improve: concerns/acne-scars (no general scar page) |
| scar removal laser treatment | 210 | 33 | 126 | 1 | PeterChng #9 /treatment/laser-treatment-scars-and-keloids |   | scars (general) | existing page, improve: concerns/acne-scars (no general scar page) |
| laser treatment for scar | 210 | 33 | 126 | 1 | PeterChng #9 /treatment/laser-treatment-scars-and-keloids |   | scars (general) | existing page, improve: concerns/acne-scars (no general scar page) |
| warts medicine | 210 | 39 | 126 | 1 | PeterChng #13 /treatment/treatment-warts-skin-tags |   | warts | confirm Kaiteki offers it: new page: concern (warts) |
| scar removal | 210 | 42 | 126 | 1 | PeterChng #17 /article/patient-mailbox-how-get-rid-my-surgical-scar |   | scars (general) | existing page, improve: concerns/acne-scars (no general scar page) |
| lip augmentation | 210 | 33 | 126 | 1 | PeterChng #20 /article/patient-mailbox-fuller-lips-lip-filler-enhancement |   | lips (laser / filler) | existing page, improve: blog/lip-filler-malaysia-types-cost-what-to-expect; new blog: lip laser |
| remove scar laser | 210 | 32 | 126 | 1 | PeterChng #12 /treatment/laser-treatment-scars-and-keloids |   | scars (general) | existing page, improve: concerns/acne-scars (no general scar page) |
| dark eye circles cure | 210 | 33 | 126 | 1 | PeterChng #19 /article/patient-mailbox-how-can-i-get-rid-dark-eye-circles |   | under-eye | existing page, improve: concerns/dark-eye-circles |
| melasma skin | 390 | 52 | 117 | 1 | PeterChng #12 /article/melasma-vs-hyperpigmentation |   | melasma | existing page, improve: concerns/melasma |
| prp face | 170 | 34 | 102 | 1 | Her #10 /blogs/prp-face-treatment-malaysia/ |   | PRP | confirm Kaiteki offers it: blog/prp-injection, blog/hair-prp-boost-hair-health |
| hair treatment and growth | 320 | 50 | 96 | 1 | DrChong #2 /our-treatments/hair-growth/ |   | hair loss | existing page, improve: concerns/hair-loss + blog/hair-loss-treatment-malaysia-options-how-to-choose |
| hair growth treatment | 320 | 53 | 96 | 1 | DrChong #6 /our-treatments/hair-growth/ |   | hair loss | existing page, improve: concerns/hair-loss + blog/hair-loss-treatment-malaysia-options-how-to-choose |
| hyperpigmentation treatment | 320 | 54 | 96 | 1 | DrChong #9 /our-treatments/hyperpigmentation/ | #28 /concerns/pigmentation  | pigmentation | existing page, improve: concerns/pigmentation |
| hair removal permanent | 320 | 52 | 96 | 1 | O2 #8 /hair-removal/ |   | laser hair removal | existing page, improve: treatments/laser-hair-removal (+ blog/diode-laser-hair-removal) |
| scars treatment | 320 | 50 | 96 | 1 | O2 #9 /acne-scar-treatment/ |   | scars (general) | existing page, improve: concerns/acne-scars (no general scar page) |
| hair therapy for hair growth | 320 | 54 | 96 | 1 | O2 #6 /hair-loss/ |   | hair loss | existing page, improve: concerns/hair-loss + blog/hair-loss-treatment-malaysia-options-how-to-choose |
| hair fall therapy | 320 | 56 | 96 | 1 | O2 #11 /hair-loss/ |   | hair loss | existing page, improve: concerns/hair-loss + blog/hair-loss-treatment-malaysia-options-how-to-choose |
| scars removal | 210 | 55 | 82 | 2 | Clique #6 /scar-removal; O2 #14 /acne-scar-treatment/ |   | scars (general) | existing page, improve: concerns/acne-scars (no general scar page) |
| wrinkle botox | 260 | 56 | 78 | 1 | O2 #6 /wrinkle-treatments/ |   | botox | existing page, improve: treatments/botulinum-toxin + blog/botox |
| treatments for stretch marks | 260 | 49 | 78 | 1 | PeterChng #8 /treatment/laser-treatment-stretch-marks |   | stretch marks | confirm Kaiteki offers it: blog/stretch-mark |
| atopic eczema treatments | 260 | 54 | 78 | 1 | PeterChng #16 /treatment/treatment-eczema |   | eczema | existing page, improve: blog/eczema-treatment-daily-skincare-to-clinic-care |
| laser hair removal treatment | 210 | 48 | 63 | 1 | O2 #11 /hair-removal/ | #37 /treatments/laser-hair-removal  | laser hair removal | existing page, improve: treatments/laser-hair-removal (+ blog/diode-laser-hair-removal) |
| skin treatment with laser | 210 | 46 | 63 | 1 | Her #14 /aesthetic-treatments/laser-skin-treatment/ |   | laser (generic) | existing page, improve: treatments/pico-laser / resurfacing-laser |
| remove scar | 210 | 55 | 63 | 1 | PeterChng #14 /article/patient-mailbox-how-get-rid-my-surgical-scar |   | scars (general) | existing page, improve: concerns/acne-scars (no general scar page) |
| removes scar | 210 | 55 | 63 | 1 | PeterChng #18 /article/5-types-scars-you-have-can-actually-be-removed |   | scars (general) | existing page, improve: concerns/acne-scars (no general scar page) |

---

**Provenance.** Tool: Ubersuggest MCP (`competitors`, `domain_overview`, `domain_keywords` organic, `serp_analysis` stored SERPs), all with locId **2458** (Malaysia), language **en**. No `refresh` option was used, and no monthly keyword-metric update credits were spent (0/500 used per `user_limits`). Pulled **2026-12-05**. **Ubersuggest calls used: 25 of the 60 budget.** That is 1 `competitors`, 8 `domain_overview`, 10 `domain_keywords` (kaiteki.my ×3 pages; 7 competitors ×1) and 6 `serp_analysis` (one returned HTTP 503). Plus 1 free `user_limits`. Cross-check: Google Search Console `sc-domain:kaiteki.my`, query dimension, top 500 rows, 2026-11-07 → 2026-12-05. All volumes, SD, traffic and DA figures are **third-party estimates**: they are directional, and a 0 or missing volume does not mean zero demand. Raw pulls are in `research/kw/*.tsv`, the GSC export is `research/gsc_28d.json`, and the scripts are in `research/scripts/`.