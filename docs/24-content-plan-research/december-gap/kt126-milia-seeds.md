# kt126 · milia-seeds: competitor gap analysis

Internal. Checked 16 December 2026. Post: `/blog/milia-seeds`, with `/zh` and `/ms` editions.

## How this was checked, and what could not be seen

- Results pages: Firecrawl search, location Malaysia, one query per language. The shared Firecrawl
  allowance ran out after those three searches, so there is no second results page per language.
- Competitor pages were then read with WebFetch, which returns a structured summary of the page,
  not the raw text. "Missing" below means the summary reported it as not on the page.
- Not readable: Clinic Cleo (the server answered with a captcha page, left alone) and M Aesthetic
  (empty response). Neither is scored. Their result titles and snippets are all we have.
- The Malay search used "milia pada muka cara hilangkan bintik putih kecil". The better Malay
  keyword, "biji milia", only came out of the keyword tool afterwards, and its own results page
  has not been read. Check it before the merge.
- These tools do not show AI Overviews, People Also Ask or ChatGPT answers. The schedule row
  records an AI Overview on "milia seed" on 26 November. Its content has not been seen.

## Results pages

**English, "milia seed"**

| Rank | Site | Page type |
|---|---|---|
| 1 | thomsonmedical.com | Hospital service page (Singapore) |
| 2 | hellodoktor.com | Health publisher, in Malay |
| 3 | drshane.sg | Clinic guide (Singapore) |
| 4 | m-aesthetic.com.sg | Clinic blog (Singapore) |
| 5 | drrachelho.com | Doctor's blog (Singapore) |
| 6 | healthline.com | Health publisher |
| 7 | zenthpore.com.my | Product page (Malaysia) |
| 8 | aklinik.com.my | Clinic service page (Malaysia) |
| 9 | cliniccleo.com | Clinic blog (Malaysia) |
| 10 | thebrowbeautyboutique.com | Beauty studio blog |

Shape: short to medium guides. Three Malaysian businesses, all in the lower half.

**中文, "脂肪粒怎么去除"**

| Rank | Site | Page type |
|---|---|---|
| 1 | health.people.com.cn | News portal tips article, 2016 |
| 2 | zhuanlan.zhihu.com | Tips post |
| 3 | news.xinhuanet.com | News portal tips article, 2016 |
| 4 | beautyjourneyhk.com | Salon article (Hong Kong) |
| 5 | youtube.com | Video |
| 6 | gzpfs.com | Skin hospital article (China) |
| 7 | zenthpore.com.my/cn | Salon news post (Malaysia) |
| 8 | facebook.com | Video |
| 9 | cosmopolitan.com.hk | Magazine |
| 10 | m.dxy.com | Doctor-reviewed Q&A (China) |

One Malaysian page, and no Malaysian doctor's page.

**BM, "milia pada muka cara hilangkan bintik putih kecil"**

| Rank | Site | Page type |
|---|---|---|
| 1 | hellodoktor.com | Health publisher (Malaysia) |
| 2 | hellosehat.com | Health publisher (Indonesia) |
| 3 | tiktok.com (doctorwina) | Video |
| 4 | glowwe.my | Skincare blog (Malaysia), 2022 |
| 5 | drchongclinic.com/ms | Clinic blog (Malaysia) |
| 6 | alodokter.com | Health publisher (Indonesia) |
| 7 | hmetro.com.my | News tips article, 2022 |
| 8 | tiktok.com (dahliaclinictemerloh) | Video |
| 9 | halodoc.com | Health publisher (Indonesia) |
| 10 | tiktok.com (glowwe) | Video |

## Coverage: English pages read

C covered, T thin, M missing.

| Subtopic | Thomson | Dr Shane | Dr Rachel Ho | Healthline | Zenthpore | A Klinik | Our post |
|---|---|---|---|---|---|---|---|
| What milia are, why they form | C | C | C | T | M | C | C |
| Primary and secondary types | M | C | M | M | M | C | C |
| Compared with whiteheads | M | C (list) | M | M | M | M | C (table) |
| Compared with syringoma | M | M | M | M | M | M | C (table, short) |
| Why not to pop them | T | C | M | C | T | T | C |
| Patches, acids, facials | T | T | T | C (acids) | M | M | C |
| Babies | C | C | M | C | M | T | C |
| How a needle is used | T | C | M | T | M | T | C |
| Laser, heat, freezing compared | T | T | T | T | T (own method) | T | C (table) |
| Healing, stage by stage | M | C | T | M | M | T | C |
| Darkening on deeper skin | M | M | M | M | M | M | C |
| Who should wait | M | M | M | M | M | M | C |
| When to have a bump examined | T | C | M | T | M | M | C |
| Who should do it in Malaysia | M | M | M | M | M | M | C |
| What a consultation checks | M | T | M | M | M | T | C |
| Named author | M | M | C | C | M | M | C |
| Named reviewer | M | M | M | C | M | M | Open: no review yet |

## Coverage: 中文 and BM pages read

| Subtopic | people.com.cn | dxy | Zenthpore CN | Beauty Journey HK | HelloDoktor | Dr Chong | Glowwe |
|---|---|---|---|---|---|---|---|
| Why milia form | T (blames oil and hormones) | C | C | C | C | C | T |
| Compared with whiteheads | M | C | M | C | M | T | M |
| Compared with syringoma | M | C | M | T | M | M | M |
| Why not to pop them | M | C | M | C | T | C | T |
| Babies | M | M | M | M | T | C | C |
| Needle, laser, freezing | T (home needle) | T | T (own method) | T | C | C | T |
| Healing | M | M | T | C | M | M | M |
| Darkening | M | M | M | T | M | M | M |
| When to see a doctor | M | T | M | C | M | C | M |

No comparison table was reported on any of the seven. Our 中文 and BM posts cover every row.

## Stale or wrong in what ranks

- The top Chinese result (2016) gives steps for opening milia at home with a sewing needle, and
  suggests make-up remover massage and lemon water. The #2 snippet suggests vinegar in wash water.
- The top Malay result suggests manuka honey, rose water and supplements, under a heading that
  says to treat at home. Dr Chong and Healthline both suggest steaming.
- Pages disagree on whether adult milia clear by themselves: A Klinik and Dr Rachel Ho say no,
  HelloDoktor says often, DermNet says some clear within weeks and others last for months or more.
- "Oil seed" is used both for milia and for sebaceous hyperplasia, without saying so.
- The two Zenthpore pages call removal painless, and the English one also scar-free. We do not.

## Gaps we fill

| Gap | Section |
|---|---|
| No side-by-side table, and no ranking English page we read covers syringoma | "Milia, syringoma or whitehead" |
| Darkening on Malaysian skin is absent from the English and Malay pages read | "How does skin heal", "Darkening on Malaysian skin" |
| Nobody says who should wait, or when an eye doctor is the better choice | Note: "Who should wait" |
| Nobody explains who should do this in Malaysia | "Who should remove milia in Malaysia?" |
| "Can a patch, acid or facial do it" is searched but thinly answered | "Can I pop a milia seed myself?" and the FAQs |
| 中文 and BM results lean on home remedies | The same section in each edition, written to those remedies |

## What only Kaiteki can add

- What the doctor checks first, from the signed skin tags and moles page (history, examination,
  sometimes under magnification, and being told when nothing needs doing).
- A plain line that the Hydrafacial and Silkpeel it runs are not milia treatments.
- The difference between opening one milium and its own fractional CO2 resurfacing.
- Still needed from the client: whether milia removal is offered, by which method and where. That
  would be the strongest local fact on the page.

## Keyword map

Ubersuggest, Malaysia, 16 December 2026. Volume a month / difficulty.

| Edition | Primary | Secondary |
|---|---|---|
| EN | milia seed 1,600/12 | milia 4,400/39 · milia face 1,000/20 · milia how to remove 390/25 · milia around eye 320/14 · milia seeds removal 260/12 · dermatologist for milia removal 260/13 · newborn milia 210/35 · how to get rid of milia 170/16 · syringoma vs milia 140/12 |
| 中文 | 脂肪粒怎么去除 (no volume returned) | 脂肪粒, 粟丘疹 (no volume returned) · 汗管瘤 (not checked) |
| BM | biji milia 210/15 | milia seed 1,600/13 · milia on face 1,000/14 · bintik putih di muka 140/15 · milia vs syringoma 110/16 |

The schedule row says BM has no data. The Malay database does return "biji milia".

FAQ wording comes from the keyword tool: "how to get rid of milia", "can pimple patch remove
milia", "can skincare cause milia", "retinol for milia" (110/20) and "salicylic acid and milia",
"will hydrafacial remove milia". "Is milia removal painful" is the exception: it is a question a
ranking page answers, not a measured query. Most of the long questions show 0 to 10 searches.

## Our own pages (Search Console, 14 September to 13 December 2026)

- 18 query and page pairs contain "milia", most with a single impression. No page owns the topic.
- "milia removal near me": `/locations/kota-kinabalu` 5 impressions at 5.6, home page 2, Southkey 1.
  "milia seed removal jb" and "milia removal" brought one click each to old branch URLs. People do
  look for this service near a branch, which is a reason to settle the question above.
- `/blog/skin-bumps` shows for "skin bumps" (15 impressions, 9.7), "tiny bump" (15, 11.7) and
  "tiny bumps" (9, 10.9), with one impression each for "how about milia", "milia on body" and
  "milia keratosis".
- `/zh/concerns/skin-tags-moles` had one impression for 脂肪粒.

**Avoiding overlap.** `skin-bumps` keeps the "which bump is it" intent (rewrite planned as kt154).
This post owns milia and milia removal, and links to it. Syringoma gets one table row and one
paragraph, leaving the full comparison to kt159. `skin-tags-moles` keeps tags and moles. Branch
pages keep "near me". When kt154 is written, cut its milia section to a short answer with a link
here. That section currently recommends exfoliating acids for milia more strongly than this post.

## Prompts for the monthly AI log

1. What are the tiny hard white bumps under my eyes, and how do I get rid of them?
2. Is it milia or syringoma? How can I tell?
3. Where can I get milia seeds removed in Malaysia, and should I see a dermatologist or an aesthetic clinic?
4. 眼睛周围的脂肪粒可以自己挑吗？马来西亚要看什么医生？
5. Macam mana nak buang biji milia bawah mata dengan selamat?

## Clinical sources checked

DermNet NZ, "Milium" and "Syringoma"; Cleveland Clinic, "Milia". The StatPearls entry could not be
opened. Healing times (scabs off within one to two weeks) rest on published clinic pages, so the
reviewing doctor should confirm them.

## Addendum: BM results page for "biji milia" (16 Dec 2026)

Ubersuggest's stored Malaysia results, collected 2026-12-11, language Malay. Ranks count every block on the page, not only organic links.

- An AI Overview block sits first. The tool shows that it is there, not what it says.
- Organic, in order: HelloDoktor (home removal), a TikTok video, glowwe.my, a Facebook post, Hello Sehat (Indonesia), Harian Metro, Klinik Nur Raisha, a second Facebook post, drann.my, Dr Chong (BM page).
- Titles only; these pages were not opened for this addendum. Most promise "cara hilangkan" (how to get rid of it), so the post's plain answer on home removal matches what searchers ask. "Biji milia" is confirmed as the BM target.
