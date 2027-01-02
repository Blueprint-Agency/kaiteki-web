import type { Post, PostCategory } from "@/lib/types";
// Explicit extension: scripts/check-blog.mts loads this file in plain Node.
import { legacyPosts } from "./blog-legacy.ts";

/**
 * /blog index. Metadata only — each post's body is `content/blog/<slug>.mdx`.
 *
 * Order here is authoring order and is NOT the display order: every consumer
 * sorts by `publishedAt` via `postsNewestFirst()`, so adding a post is a matter
 * of appending an entry + dropping in the .mdx file.
 *
 * Compliance: descriptions and lead answers are advertising copy under the MAB
 * rules, so they stay factual — no outcome guarantees, no superlatives, no
 * before/after or testimonial framing (docs/02 §8). That applies to posts
 * written here; the archive moved verbatim from blog.kaiteki.my is
 * `legacyPosts` (content/data/blog-legacy.ts), appended below.
 */
const authored: Post[] = [
  {
    // kt129 · Pre-CNY glow plan. EN "glowing skin" (880/mo, SD 23; Malaysian SERP
    // held by Healthline, Medical News Today and skincare brands, so the realistic
    // target is the CNY long tail). 中文 过年前医美 (SERP: clinic promos only, no
    // volume data) · BM kulit glowing (170/mo, SD 9).
    // Recovery windows: content/data/treatments.ts (pico-laser, skin-booster,
    // vascular-pigment-laser, microneedling, resurfacing-laser, facial-treatments).
    // CNY 2027 = Saturday 6 February. Update the dates every year (CNY 2028 = 26 Jan).
    slug: "glowing-skin-before-chinese-new-year",
    title: "Glowing skin before Chinese New Year: a six-week clinic and home plan",
    seoTitle: "Glowing Skin Before Chinese New Year: 6-Week Plan | Kaiteki",
    description:
      "A six-week plan for glowing skin before Chinese New Year 2027: simple home care, and the last week to book each clinic treatment so its downtime clears in time.",
    category: "Skincare",
    image:
      "https://cdn.kaiteki.my/blog/glowing-skin-before-chinese-new-year/glowing-skin-before-chinese-new-year-cover.png",
    imageAlt:
      "Line illustration of a woman pressing moisturiser into her cheek, with the cheeks and forehead shaded",
    author: "dr-jade",
    reviewedBy: "dr-lucas-chew",
    publishedAt: "2026-12-06",
    readingMinutes: 5,
    leadAnswer:
      "Start about six weeks before Chinese New Year, which falls on 6 February 2027. At home, keep to daily sunscreen, a gentle cleanser and moisturiser, and add nothing new in the final two weeks. In the clinic, book by downtime: lasers and skin booster courses first, a facial last, about a week before. Results vary between individuals.",
    concerns: ["pigmentation"],
    treatments: ["skin-booster", "pico-laser", "facial-treatments", "vascular-pigment-laser"],
    technology: ["rejuran", "profhilo", "hydrafacial", "silkpeel"],
    related: [
      "the-secret-behind-glowing-even-skin",
      "after-facial-laser-aftercare",
      "how-to-prolong-results-after-skin-booster",
      "skin-booster-vs-microneedling",
    ],
    faqs: [
      {
        q: "How can I get glowing skin a week before Chinese New Year?",
        a: "Keep to what your skin already knows: sunscreen, a gentle cleanser and moisturiser, sleep and water. A no-downtime facial about a week before can clear the surface. It is too late to start lasers or injections.",
      },
      {
        q: "How long before Chinese New Year should I do laser?",
        a: "For Pico Laser, have the last session about three weeks before, so any flaking has cleared. Stronger resurfacing lasers are better booked after the holidays.",
      },
      {
        q: "Can I have skin booster injections before Chinese New Year?",
        a: "Yes, if the timing allows. Bumps usually settle within a day or two, but bruising can take longer, so have the last session about two weeks before. Skin boosters work as a course, so start early.",
      },
      {
        q: "Should I start a new serum before Chinese New Year?",
        a: "Only if there are at least four weeks to go. Add one product at a time and patch-test it. Introduce nothing new in the last two weeks.",
      },
      {
        q: "Is it safe to get a facial the day before Chinese New Year?",
        a: "It is better to have it about a week before. Extraction can leave some redness or a breakout, and a week gives that time to settle.",
      },
    ],
  },
  {
    slug: "ultherapy-vs-hifu-difference-which-suits-you",
    title: "Ultherapy vs HIFU: what’s the difference and which suits you?",
    seoTitle: "Ultherapy vs HIFU: What’s the Difference? | Kaiteki",
    description:
      "Ultherapy and HIFU both use focused ultrasound. How they differ in imaging and delivery, what each costs in Malaysia, and how to check the device is genuine.",
    category: "Treatments Explained",
    image:
      "https://cdn.kaiteki.my/blog/ultherapy-vs-hifu-difference-which-suits-you/ultherapy-vs-hifu-difference-which-suits-you.png",
    imageAlt:
      "A woman lying back as a clinician passes an ultrasound handpiece along her jawline, for a Kaiteki guide comparing Ultherapy and HIFU",
    author: "dr-jamie-gan",
    reviewedBy: "dr-chew-yuhhui",
    publishedAt: "2026-08-13",
    readingMinutes: 10,
    leadAnswer:
      "Both use focused ultrasound to reach the deeper support layer of the face without surgery, and Kaiteki offers both. The substantive difference is imaging: the Ultherapy platform lets the doctor view tissue layers on screen before delivering energy, while HIFU devices treat at depths set by the cartridge and clinical assessment.",
    concerns: ["face-lifting", "aging"],
    treatments: ["ultherapy", "hifu"],
    technology: ["ultherapy-system", "ultracel-q", "lifthera"],
    related: ["alma-titanium-lifting"],
  },
  {
    slug: "how-to-reduce-facial-redness-causes-treatment",
    title: "How to reduce facial redness: what causes it and what actually helps",
    seoTitle: "How to Reduce Facial Redness: Causes & Treatment | Kaiteki",
    description:
      "What causes facial redness, which ingredients calm it, how ageing skin makes it worse, and when vascular laser or IPL is the right next step.",
    category: "Skin Concerns",
    image:
      "https://cdn.kaiteki.my/blog/how-to-reduce-facial-redness-causes-treatment/how-to-reduce-facial-redness-causes-treatment.png",
    imageAlt:
      "Illustration of a woman with a flushed face wearing a soothing mask and hair towel, for a Kaiteki guide to facial redness",
    author: "dr-jeremy-low",
    publishedAt: "2026-08-13",
    readingMinutes: 8,
    leadAnswer:
      "Facial redness comes from dilated blood vessels near the skin's surface or from inflammation that has damaged the skin barrier. Rosacea, sun damage and over-exfoliation are the usual causes. A gentle barrier-repair routine with daily SPF 50+ settles most cases; persistent vessels are addressed with vascular laser or IPL.",
    concerns: ["vascular-lesions", "aging"],
    treatments: ["vascular-pigment-laser"],
    technology: ["pro-yellow", "dermav", "m22-ipl"],
    related: ["melasma-treatment-malaysia-causes-skincare"],
  },
  {
    slug: "melasma-treatment-malaysia-causes-skincare",
    title: "Melasma treatment in Malaysia: causes, skincare and when to see a doctor",
    seoTitle: "Melasma Treatment Malaysia: Causes & Skincare | Kaiteki",
    description:
      "What causes melasma in Malaysia's tropical climate, how to manage it with daily skincare and sun protection, and when professional treatment is the next step.",
    category: "Skin Concerns",
    image:
      "https://cdn.kaiteki.my/blog/melasma-treatment-malaysia-causes-skincare/melasma-treatment-malaysia-causes-skincare.png",
    imageAlt:
      "Illustration of a woman touching her cheek where a melasma patch sits, for a Kaiteki guide to melasma treatment in Malaysia",
    author: "dr-joaan-kong",
    publishedAt: "2026-08-13",
    readingMinutes: 8,
    leadAnswer:
      "Melasma is a chronic pigmentation disorder causing symmetrical brown or grey patches on the face, driven by UV exposure, hormones and genetics. Daily broad-spectrum SPF 50+ is the foundation of every plan. Where that is not enough, doctors add topical brighteners, oral tranexamic acid or low-energy Pico Laser.",
    concerns: ["melasma", "pigmentation"],
    treatments: ["pico-laser", "vascular-pigment-laser"],
    related: ["how-to-reduce-facial-redness-causes-treatment", "picocare-vs-picosure"],
  },
  {
    slug: "eczema-treatment-daily-skincare-to-clinic-care",
    title: "Eczema treatment: from daily skincare to in-clinic care",
    seoTitle: "Eczema Treatment: Daily Skincare to Clinic Care | Kaiteki",
    description:
      "How to manage eczema with the right daily routine, what triggers flares in Malaysia, and when to see a doctor. Causes, ingredients and clinic options.",
    category: "Skin Concerns",
    image:
      "https://cdn.kaiteki.my/blog/eczema-treatment-daily-skincare-to-clinic-care/eczema-treatment-daily-skincare-to-clinic-care.png",
    imageAlt:
      "Illustration of a woman with eczema patches on her arms, for a Kaiteki guide to daily skincare and in-clinic eczema care",
    author: "dr-yvonne-chuah",
    publishedAt: "2026-08-05",
    readingMinutes: 8,
    leadAnswer:
      "Effective eczema treatment starts with a consistent daily skincare routine built around gentle cleansing, barrier repair moisturisers and targeted topical treatments. When home care is not enough, professional options range from prescription corticosteroids and calcineurin inhibitors to phototherapy and biologic medications like dupilumab.",
    featured: true,
  },
  {
    slug: "excessive-sweating-hyperhidrosis-causes-treatment",
    title: "Excessive sweating (hyperhidrosis): causes and how it’s treated",
    seoTitle: "Excessive Sweating (Hyperhidrosis): Causes & Care | Kaiteki",
    description:
      "Struggling with excessive sweating? What causes hyperhidrosis, how it is diagnosed, and the options from antiperspirants to botulinum toxin.",
    category: "Skin Concerns",
    image:
      "https://cdn.kaiteki.my/blog/excessive-sweating-hyperhidrosis-causes-treatment/excessive-sweating-hyperhidrosis-causes-treatment.png",
    imageAlt:
      "Illustration of a woman blotting sweat from her face, for a Kaiteki guide to hyperhidrosis causes and treatment",
    author: "dr-joaan-kong",
    publishedAt: "2026-08-05",
    readingMinutes: 8,
    leadAnswer:
      "Excessive sweating without a clear trigger is a medical condition called hyperhidrosis, and it is more common than many people think. Treatment ranges from clinical strength antiperspirants to Botox injections and longer lasting options like miraDry. Which suits you depends on the type, the areas affected and how severe it is.",
    concerns: ["excessive-sweating"],
    treatments: ["botulinum-toxin"],
  },
  {
    slug: "best-moisturiser-keratosis-pilaris-when-creams-not-enough",
    title: "Best moisturisers for keratosis pilaris, and when creams aren’t enough",
    seoTitle: "Best Moisturisers for Keratosis Pilaris | Kaiteki Malaysia",
    description:
      "Struggling with rough, bumpy skin? Which ingredients help keratosis pilaris, how to apply them, and when it is worth seeing a doctor.",
    category: "Skincare",
    image:
      "https://cdn.kaiteki.my/blog/best-moisturiser-keratosis-pilaris-when-creams-not-enough/best-moisturiser-keratosis-pilaris-when-creams-not-enough.png",
    imageAlt:
      "Illustration of a woman applying moisturiser beside an open cream jar, for a Kaiteki guide to keratosis pilaris moisturisers",
    author: "dr-chin-wei-horng",
    publishedAt: "2026-08-05",
    readingMinutes: 7,
    leadAnswer:
      "Moisturisers that help most with keratosis pilaris contain a chemical exfoliant: lactic acid, salicylic acid or urea. These loosen the keratin plugs, and ceramides alongside them support the skin barrier. Allow four to six weeks of daily use. Where creams are not enough, a doctor can discuss prescription retinoids, clinic peels or laser.",
    concerns: ["excessive-sweating", "acne"],
    treatments: ["resurfacing-laser", "vascular-pigment-laser", "facial-treatments"],
  },
  {
    // kt127 · double chin. EN "double chin" (3,600/mo MY, SD 21; "double chin removal"
    // 390, "how to remove double chin" 720, Ubersuggest 2026-12-06). 中文 written on
    // 双下巴怎么消除 / 消除双下巴 (Ubersuggest returns no zh data for MY; kaiteki.my/zh/
    // treatments/fat-freezing already ranks #1 for 冷冻溶脂 双下巴 马来西亚, so the post
    // stays informational and links there). BM written on "cara hilangkan double chin"
    // (390–480/mo) with "dagu berlapis" (50/mo).
    // GSC (Sep–Dec 2026): double-chin injection queries land on the legacy
    // /blog/fat-melting-injection (pos 2–9), which promotes deoxycholic acid. This post
    // does not link to it; flag for the integrator whether that legacy post should be
    // retired or redirected here, since Kaiteki no longer lists fat-dissolving injections.
    // Every treatment fact is taken from the signed /treatments/fat-freezing, /hifu,
    // /microwave-contouring, /technology/onda-face, cooltech, coolsculpting and
    // /concerns/face-contouring pages. Sources checked, not cited on the page:
    // Healthline "How can I get rid of my double chin?"; Johns Hopkins Medicine,
    // "Double chin surgery: what you need to know"; Acibadem "The exercise myth vs real
    // options" (red flags for a lump under the jaw); FDA label for deoxycholic acid
    // (Kybella), a prescription medicine.
    // Author dr-lim-xiao-chien, reviewer dr-william-yap (both proposed).
    slug: "double-chin",
    title: "Double chin: what reduces it without surgery",
    seoTitle: "Double Chin: What Reduces It Without Surgery | Kaiteki",
    description:
      "What causes a double chin and the non-surgical options that may reduce it, from fat freezing to HIFU and filler, matched to fat, loose skin or chin shape.",
    category: "Skin Concerns",
    image:
      "https://cdn.kaiteki.my/blog/double-chin/double-chin-cover.png",
    imageAlt:
      "Line illustration of a woman in side profile with the area under the chin shaded",
    author: "dr-lim-xiao-chien",
    reviewedBy: "dr-william-yap",
    publishedAt: "2026-12-06",
    readingMinutes: 6,
    leadAnswer:
      "Without surgery, what may reduce a double chin depends on its cause. A pocket of fat may respond to weight loss, fat freezing or microwave contouring; loose skin to HIFU or radiofrequency; a set-back chin to filler that adds projection. Chin exercises do not target the fat. A doctor checks which applies first, and results vary.",
    concerns: ["face-contouring", "face-lifting"],
    treatments: ["fat-freezing", "microwave-contouring", "hifu", "radiofrequency", "dermal-fillers"],
    technology: ["coolsculpting", "cooltech", "onda-face", "ultracel-q", "lifthera"],
    related: ["masseter-toxin", "fat-freezing-aftercare", "chin-filler-before-and-after"],
    faqs: [
      {
        q: "Can a double chin go away on its own?",
        a: "If it is mainly fat that grew with your weight, it may reduce as you lose weight. Fullness from loose skin or the shape of your chin does not change with weight.",
      },
      {
        q: "Why do I have a double chin when I am slim?",
        a: "Your genes influence where fat is stored, and a small or set-back chin or loose skin can make the area look full at any weight. A doctor can tell which applies to you.",
      },
      {
        q: "Do double chin exercises work?",
        a: "They may help posture and muscle tone, but exercising the area does not burn the fat under the chin in particular.",
      },
      {
        q: "Is fat freezing or HIFU better for a double chin?",
        a: "They treat different things. Fat freezing is for a pinchable pocket of fat, and HIFU is for loose skin. Many double chins involve both, and a doctor decides which to treat first.",
      },
      {
        q: "Can a double chin come back after treatment?",
        a: "It can. Fat freezing reduces the treated fat cells, but the ones that remain can still enlarge if you gain weight, and skin keeps ageing, so tightening usually needs maintenance over time. Results vary between individuals, and a doctor will go through what to expect for you.",
      },
    ],
  },
  {
    slug: "picocare-vs-picosure",
    title: "Picocare vs PicoSure: which laser delivers better results?",
    seoTitle: "Picocare vs PicoSure: An Honest Comparison | Kaiteki",
    description:
      "Picocare and PicoSure compared on wavelengths, melasma cautions and safety for Asian and Malaysian skin, so you can ask your doctor the right questions.",
    category: "Device & Injectables",
    image: "https://cdn.kaiteki.my/blog/picocare-vs-picosure/picocare-vs-picosure.png",
    imageAlt:
      "Picocare and PicoSure picosecond lasers compared for pigmentation and tattoo treatment at Kaiteki",
    author: "dr-joaan-kong",
    publishedAt: "2026-05-28",
    updatedAt: "2026-09-07",
    readingMinutes: 6,
    leadAnswer:
      "Neither device is universally better. Picocare is a 1064nm/532nm platform whose 1064nm output is generally the lower-risk setting on deeper skin tones, with 595nm and 660nm handpieces for stubborn tattoo colours. PicoSure's 755nm and Focus lens suit green and blue ink and skin revitalisation. The right choice depends on your concern and your doctor's assessment.",
    concerns: ["pigmentation", "tattoo-removal"],
    treatments: ["pico-laser"],
    technology: ["picosure"],
    legacyPath: "/discovery-pico-vs-picosure/",
  },
  {
    slug: "wegovy-vs-mounjaro",
    title: "Wegovy vs Mounjaro: which is better for you?",
    seoTitle: "Wegovy vs Mounjaro: How They Differ | Kaiteki",
    description:
      "Wegovy and Mounjaro compared on how they work, dosing, side effects, switching and availability in Malaysia, and how a doctor helps you choose between them.",
    category: "Weight & Wellness",
    image: "https://cdn.kaiteki.my/blog/wegovy-vs-mounjaro/wegovy-vs-mounjaro.png",
    imageAlt:
      "Wegovy and Mounjaro weekly injection pens compared for medical weight management at Kaiteki",
    author: "dr-tim-chua",
    publishedAt: "2026-05-26",
    readingMinutes: 7,
    leadAnswer:
      "Both are once-weekly prescription injections for weight management. Wegovy (semaglutide) acts on one gut-hormone pathway, GLP-1, while Mounjaro (tirzepatide) acts on two, GLP-1 and GIP, which may mean more weight loss for some people. Results vary, so suitability depends on your medical history, tolerance and a doctor's assessment.",
    concerns: ["body-slimming"],
    legacyPath: "/wegovy-vs-mounjaro-which-is-better-for-you/",
  },
  {
    slug: "hair-loss-treatment-malaysia-options-how-to-choose",
    title: "Hair loss treatment in Malaysia: the options, and how to choose",
    seoTitle: "Hair Loss Treatment Malaysia: How to Choose | Kaiteki",
    description:
      "Compare hair loss treatment options in Malaysia, from topical minoxidil and PRP to exosome therapy and transplant surgery, and how to choose the right one.",
    category: "Skin Concerns",
    image:
      "https://cdn.kaiteki.my/blog/hair-loss-treatment-malaysia-options-how-to-choose/hair-loss-treatment-malaysia-options-how-to-choose.png",
    imageAlt:
      "Illustration of a woman brushing her hair with loose strands caught in the brush, for a Kaiteki guide to hair loss treatment in Malaysia",
    author: "dr-tim-chua",
    reviewedBy: "dr-william-yap",
    publishedAt: "2026-09-06",
    readingMinutes: 11,
    leadAnswer:
      "Hair loss treatment in Malaysia ranges from over-the-counter topicals to prescription medical management, in-clinic regenerative treatment and transplant surgery. Which one is appropriate depends on the cause, which is why a scalp assessment comes first. Hereditary pattern loss, stress-related shedding and a scalp condition are each managed differently.",
    concerns: ["hair-loss"],
    treatments: ["exosome-therapy"],
    related: ["excessive-sweating-hyperhidrosis-causes-treatment"],
    faqs: [
      {
        q: "What is the most effective hair loss treatment?",
        a: "There is no single answer, because effectiveness depends on the cause. Hereditary pattern loss is managed medically for the long term, often with in-clinic treatment alongside it. Shedding after illness, childbirth or a stressful period usually settles once the trigger passes. A scalp condition or an iron or thyroid problem needs that cause treated first, since hair rarely improves while the reason it is falling remains unaddressed.",
      },
      {
        q: "Is hair loss reversible?",
        a: "It depends on the cause. Telogen effluvium, the shedding that follows illness, surgery, childbirth or severe stress, usually recovers once the trigger has resolved. Hereditary pattern loss is managed rather than cured, and starting earlier generally leaves more to work with. Follicles that have scarred or been dormant for years cannot be brought back by any treatment, which is why timing matters here more than in most concerns.",
      },
      {
        q: "Why does Kaiteki not publish hair loss treatment prices?",
        a: "Because a price is meaningless before an assessment. What it depends on is the area involved, whether investigation such as blood testing is needed first, how many sessions are appropriate, and whether medical management forms part of the plan alongside in-clinic treatment. The doctor goes through the specifics with you at the consultation, which is free, before you commit to anything.",
      },
      {
        q: "Does minoxidil work for women?",
        a: "Topical minoxidil is well established for female pattern hair loss and is one of the usual starting points. A low-dose oral form is also prescribed for some women under medical supervision. It works only for as long as it is used, and in women it is worth pairing with investigation of iron status and thyroid function, since those are frequent contributors that no topical addresses.",
      },
      {
        q: "How long before hair loss treatment is reviewed?",
        a: "Hair changes slowly, so every option here is judged over months rather than weeks. Photographs taken at the start and compared later are far more reliable than memory or a mirror. Some people notice a brief increase in shedding early in a course, which is expected and should be explained to you in advance. Anyone offering regrowth on a fixed timetable is overstating what is known.",
      },
      {
        q: "Do I need blood tests for hair loss?",
        a: "Often, particularly where the loss is diffuse, came on suddenly, or comes with other symptoms such as fatigue or nail changes. Thyroid function and iron status are common and treatable contributors that no topical or in-clinic treatment addresses, and finding one changes the plan entirely. A clinic proposing a course of treatment for diffuse hair loss without investigating anything is worth questioning.",
      },
      {
        q: "Does Kaiteki perform hair transplant surgery?",
        a: "No. Kaiteki assesses hair loss, investigates the cause, and offers in-clinic treatment alongside medical management where that is appropriate. Transplant surgery is not performed here. If your assessment points that way, the doctor will tell you directly rather than recommend a course of something else.",
      },
    ],
  },
  {
    slug: "onda-coolwave-vs-coolsculpting-fat-cellulite",
    title: "Onda Coolwaves vs CoolSculpting: how they differ and which suits you",
    seoTitle: "Onda Coolwave vs CoolSculpting: Which Suits You | Kaiteki",
    description:
      "Onda Coolwaves and CoolSculpting reduce localised fat by opposite mechanisms. How microwave energy and cryolipolysis differ, and which one suits your goals.",
    category: "Device & Injectables",
    image:
      "https://cdn.kaiteki.my/blog/onda-coolwave-vs-coolsculpting-fat-cellulite/onda-coolwave-vs-coolsculpting-fat-cellulite.png",
    imageAlt:
      "Illustration of a woman in activewear seated against a hibiscus motif, for a Kaiteki guide comparing Onda Coolwaves and CoolSculpting",
    author: "dr-jacqueline-tan",
    reviewedBy: "dr-tim-chua",
    publishedAt: "2026-09-06",
    readingMinutes: 7,
    leadAnswer:
      "Both are non-invasive body contouring devices for localised fat, working by opposite mechanisms. CoolSculpting cools fat cells until they are damaged, a process called cryolipolysis. Onda heats the targeted tissue with microwave energy while cooling the skin. The practical difference is scope: Onda is also used for firmness and the dimpled appearance associated with cellulite.",
    concerns: ["body-slimming"],
    treatments: ["fat-freezing", "microwave-contouring"],
    technology: ["coolsculpting", "onda-coolwaves"],
    related: ["wegovy-vs-mounjaro"],
    faqs: [
      {
        q: "Can Onda and CoolSculpting be combined?",
        a: "Sometimes. The two act on different targets, so a plan can use cryolipolysis for a defined pocket of fat and Onda across a broader zone where firmness and skin texture are also part of the picture. Whether that suits you depends on the areas involved, your skin and your medical history, and it is a decision for the treating doctor rather than a package chosen in advance.",
      },
      {
        q: "Is fat freezing a permanent solution?",
        a: "Fat cells affected by cryolipolysis are cleared by the body and are not replaced, but that is not the same as a permanent result. The fat cells remaining in the treated area can still enlarge if your weight increases, which is why neither device is a substitute for diet, exercise or medical weight management. Both are intended for people close to their target weight.",
      },
      {
        q: "Does Onda hurt, and is there downtime?",
        a: "Comfort varies between individuals. There is no suction and no cold, the built-in cooling is intended to keep the skin surface comfortable, and most people describe a warming sensation. Downtime is usually limited, though temporary warmth, redness or mild tenderness over the treated area can occur and typically settles. Your doctor explains what to expect for you.",
      },
      {
        q: "How many sessions will I need?",
        a: "It is individual with both devices, and it is set after the area has been assessed rather than before. CoolSculpting is planned by area and applicator, with each cycle running around 35 to 60 minutes. Onda is commonly a course of several sessions spaced a few weeks apart. Anyone quoting a fixed session count without assessing the area is guessing.",
      },
      {
        q: "Which one is better for belly fat?",
        a: "Both are used on the abdomen, so the answer depends on what is bothering you. If it is a defined, pinchable pocket of fat and the skin over it is still firm, cryolipolysis is built for that. If loose skin or texture over the area is part of the concern, Onda addresses fat, firmness and the dimpled appearance associated with cellulite together. A doctor decides after examining the area.",
      },
      {
        q: "Will either treatment help me lose weight?",
        a: "No. Both address specific pockets of localised fat rather than overall body weight, and neither substitutes for diet, exercise or medical weight management. They are intended for people already close to their target weight. If overall weight is the concern, that is a different conversation and a different assessment.",
      },
    ],
  },
  {
    // kt132 · masseter botox (720/mo MY, SD 17; jaw botox 260). ⚑Y: "Botox" is
    // the searched keyword only and never appears in copy; prescription-medicine
    // framing. Every clinical fact is taken from the reviewed clinic data:
    // treatments.ts botulinum-toxin (avoidIf, sessionSteps, risks, postCare,
    // durationDowntime) and concerns.ts face-contouring (Muscle tab, clench
    // test, treatment card, risks, FAQ). The "about two weeks to settle" onset
    // matches the kt129 CNY post. No brand named (technology.ts lists Botox,
    // but the row flag rules the brand out).
    // Checked for coverage, not cited: drnazeliaclinic.my masseter guide,
    // cliqueclinic.com/blog/masseter-botox, drjaneclinic.com/masseter-btx,
    // regenxclinic.com masseter price page (all December 2026).
    slug: "masseter-toxin",
    title: "Jaw-slimming toxin (masseter): who it suits and who it doesn't",
    seoTitle: "Masseter Toxin for Jaw Slimming: Who It Suits | Kaiteki",
    description:
      "How a muscle-relaxing injection into the masseter may slim a wide jaw, who it suits and who it does not, how the change develops, and the risks to know first.",
    category: "Device & Injectables",
    image:
      "https://cdn.kaiteki.my/blog/masseter-toxin/masseter-toxin-cover.png",
    imageAlt:
      "Line illustration of a woman resting her fingertips below the jaw, with the jaw muscle on each side shaded",
    author: "dr-jeremy-low",
    reviewedBy: "dr-yeong-bin",
    publishedAt: "2026-12-06",
    readingMinutes: 6,
    leadAnswer:
      "A muscle-relaxing injection into the masseter, the chewing muscle at the back of the jaw, may gradually slim the lower face when that muscle is what makes it wide. It does not help width from fat, loose skin or bone. Botulinum toxin is a prescription medicine, so a doctor examines your jaw first, and the effect is temporary.",
    concerns: ["face-contouring", "face-lifting"],
    treatments: ["botulinum-toxin", "fat-freezing", "hifu", "dermal-fillers"],
    related: ["double-chin", "chin-filler-before-and-after"],
    faqs: [
      {
        q: "Will a masseter injection change my face shape?",
        a: "It can, where the muscle is genuinely adding width at the back of the jaw. The muscle works less forcefully and gradually reduces in bulk over weeks, which may soften the outline from the front. If fat, loose skin or bone is the main cause, it will not.",
      },
      {
        q: "How long before I notice a difference?",
        a: "The muscle starts to work less within days to about two weeks. Any change in width develops gradually over the weeks after that, and how much you see varies between people. The doctor reviews you before anything further is decided.",
      },
      {
        q: "How long does it last?",
        a: "The effect is temporary. Over the following months nerve signalling gradually returns and the muscle resumes its usual activity, so treatment is a repeating cycle. How often depends on the dose and how you respond, and it is decided at review rather than on a fixed schedule.",
      },
      {
        q: "Will it make my face sag?",
        a: "The injection does not loosen skin. Where loose skin is already part of the picture, though, reducing the bulk of the muscle underneath may make that laxity more noticeable, which is one reason the doctor checks the skin along the jaw first.",
      },
      {
        q: "Will it affect eating?",
        a: "Some people find chewing tough or chewy food more tiring for a while, or feel a mild ache. This is usually temporary. Difficulty swallowing, speaking or breathing is rare but needs urgent medical attention: contact the clinic or seek care at once.",
      },
      {
        q: "Can it help with teeth grinding?",
        a: "It may reduce how forcefully the jaw muscle clenches while the effect lasts, which some people find eases a tight or aching jaw. It does not stop the habit or protect teeth on its own, so any dental cause is assessed alongside it, usually with your dentist. Mention a sore jaw on waking, headaches or worn teeth at the consultation.",
      },
    ],
  },
  {
    slug: "lip-filler-malaysia-types-cost-what-to-expect",
    title: "Lip fillers in Malaysia: types, what the cost depends on, and what to expect",
    seoTitle: "Lip Fillers Malaysia: Types, Cost & What to Expect | Kaiteki",
    description:
      "What lip fillers are, how hyaluronic acid gels differ, the styles people ask for, what the cost depends on, and the risks to understand before you book.",
    category: "Device & Injectables",
    image:
      "https://cdn.kaiteki.my/blog/lip-filler-malaysia-types-cost-what-to-expect/lip-filler-malaysia-types-cost-what-to-expect.png",
    imageAlt:
      "Close-up of a woman's lower face as a fine needle is positioned at her lip, for a Kaiteki guide to lip fillers in Malaysia",
    author: "dr-say-wei-xian",
    reviewedBy: "dr-jessie-lim",
    publishedAt: "2026-09-06",
    readingMinutes: 9,
    leadAnswer:
      "Lip fillers are cross-linked hyaluronic acid gels injected by a doctor to add volume, shape or definition. The injection takes 15 to 30 minutes and downtime is generally limited, but lips swell more than most areas, so the shape settles over the following weeks. Which gel and how much is assessed individually.",
    concerns: ["face-contouring"],
    treatments: ["dermal-fillers"],
    technology: ["juvederm", "restylane"],
    related: ["ultherapy-vs-hifu-difference-which-suits-you"],
    faqs: [
      {
        q: "Do lip fillers hurt?",
        a: "Most people describe filler injection as briefly uncomfortable rather than painful. A topical anaesthetic is commonly applied beforehand, and several gels are supplied with lidocaine included to support comfort during injection. Lips are more sensitive than cheeks, so comfort options are worth discussing before the doctor starts.",
      },
      {
        q: "How long do lip fillers last?",
        a: "It varies between individuals and depends on the gel used, how much was placed and how your body processes it. Lips tend not to hold filler as long as less mobile areas such as the cheeks, because they are in constant motion through eating, speaking and expression. Your doctor can tell you what is realistic for the specific product being considered.",
      },
      {
        q: "Can lip fillers be reversed?",
        a: "Hyaluronic acid fillers can, in certain circumstances, be managed with a dissolving agent, and your doctor can discuss whether that applies to you. It is a genuine advantage over permanent alternatives, but it is not guaranteed in every situation, the agent carries its own risks including allergic reaction, and it is assessed individually rather than treated as an undo button.",
      },
      {
        q: "How much filler will I need?",
        a: "That is assessed rather than chosen in advance, and it depends on your lip anatomy and what you want to change. Starting conservatively and building over more than one session is common for lips, because it is easier to add than to correct. A doctor should tell you plainly if what you are asking for is more than your anatomy will carry well.",
      },
      {
        q: "Why does Kaiteki not publish lip filler prices?",
        a: "Because the plan determines the product and the product determines the cost. Which gel your anatomy calls for, how much of it, whether the area around the lips is involved and whether more than one session is sensible are all decided after assessment. Cost is confirmed at consultation once a plan has been discussed, and the consultation itself is free.",
      },
      {
        q: "What are the serious risks of lip filler?",
        a: "The significant one with any facial filler is a vascular complication, where product enters or compresses a blood vessel and interrupts blood supply to the tissue. It is uncommon, but the lips are well supplied with blood vessels, which is why anatomy and injection technique matter and why this is a doctor's procedure. Severe or increasing pain, blanching, or dusky discolouration in the hours after treatment should be reported to the clinic immediately.",
      },
      {
        q: "How do I choose a doctor for lip filler?",
        a: "Check that they are registered with the Malaysian Medical Council and LCP certified, both of which are verifiable. Beyond that, expect to be examined before anything is recommended, to be told which specific branded product is being used, and to have the risks explained before you consent. A doctor willing to advise against treatment or to suggest starting with less is showing judgement.",
      },
    ],
  },
  {
    // kt126 · milia seed (1,600/mo, SD 12 on 16 Dec 2026; also milia 4,400/39, milia face
    // 1,000/20, milia seeds removal 260/12, syringoma vs milia 140/12).
    // Gap analysis: docs/24-content-plan-research/december-gap/kt126-milia-seeds.md.
    // Sources checked: DermNet NZ, "Milium" (keratin cyst, primary/secondary types,
    // look-alikes, de-roofing, diathermy, cryotherapy, laser, retinoids, course) and
    // "Syringoma" (site, depth, course, recurrence); Cleveland Clinic, "Milia" (newborns,
    // do not squeeze, when to see a provider). Darkening, dermatoscope and consultation
    // copy kept to the signed /concerns/skin-tags-moles page.
    // For the reviewer to confirm: healing timings (pinpoint scab, one to two weeks) come
    // from general practice and published clinic pages, not from a Kaiteki protocol.
    // Not confirmed by the client: whether Kaiteki offers milia removal. The copy says so
    // neutrally and the resurfacing laser is named only to separate it from milia removal,
    // so `treatments` is left out on purpose.
    // Author Dr Teresa Tan and reviewer Dr Chang Chee Seong are both proposed; reviewedBy
    // is set only after a real review.
    slug: "milia-seeds",
    image: "https://cdn.kaiteki.my/blog/milia-seeds/milia-seeds-cover.png",
    imageAlt:
      "Line illustration of a woman with small round white bumps under both eyes, the area shaded pink",
    title: "Milia seeds: why the tiny white bumps form and how a doctor removes them",
    seoTitle: "Milia Seeds: Causes and How Doctors Remove Them | Kaiteki",
    description:
      "What a milia seed is, why milia form around the eyes, how to tell them from syringoma and whiteheads, why not to pop them, and how a doctor removes them.",
    category: "Skin Concerns",
    author: "dr-teresa-tan",
    publishedAt: "2026-12-16",
    readingMinutes: 8,
    leadAnswer:
      "Milia seeds are tiny, firm white cysts that form when keratin, a skin protein, gets trapped under the surface. They are harmless and have no opening, so squeezing does not work. Once the diagnosis is clear, a doctor usually opens the skin over each one with a sterile needle and lifts the plug out.",
    concerns: ["skin-tags-moles"],
    related: ["skin-bumps", "darkening-after-laser", "after-facial-laser-aftercare"],
    faqs: [
      {
        q: "How do I get rid of milia?",
        a: "Start by having a doctor confirm that the bumps are milia. They can be left alone, as some clear over weeks to months. If they bother you, a doctor can open the skin over each one with a sterile needle and lift out the keratin. Do not squeeze or pick at them yourself.",
      },
      {
        q: "Can a pimple patch remove milia?",
        a: "No. A pimple patch draws fluid from an open or inflamed spot. A milium is a dry, solid plug under closed skin, so the patch has nothing to draw out.",
      },
      {
        q: "Can skincare or eye cream cause milia?",
        a: "Rich, heavy creams may add to milia in some people, especially around the eyes. If new bumps keep appearing where you apply one, try a lighter product. Milia also form without any product involved.",
      },
      {
        q: "Does salicylic acid or retinol work on milia?",
        a: "They may help dead skin shed more evenly, but they rarely clear a milium that has already formed. Many are too irritating for the eyelids. Retinoids are not used in pregnancy. Ask a doctor before using either near your eyes.",
      },
      {
        q: "Will a Hydrafacial remove milia?",
        a: "No. A Hydrafacial cleans the skin's surface and open pores, while a milium sits under closed skin. It may suit congested skin, but it is not a treatment for milia.",
      },
      {
        q: "Is milia removal painful?",
        a: "Most people feel a brief prick at each spot. A numbing cream may be used first, particularly if there are several or they sit near the eyes. The area can feel slightly sore for a day or so.",
      },
    ],
  },
  {
    slug: "chin-filler-before-and-after",
    title: "Chin filler before and after: what changes, and when",
    seoTitle: "Chin Filler Before and After: What to Expect | Kaiteki",
    description:
      "What chin filler changes and when: the recovery timeline, how long results last, which fillers are used, and when it is paired with tear trough filler.",
    category: "Device & Injectables",
    image:
      "https://cdn.kaiteki.my/blog/chin-filler-before-and-after/chin-filler-before-and-after.png",
    imageAlt:
      "A woman lies back with her eyes closed as a gloved doctor positions a fine needle at her lower face, on a cover titled Chin Filler Before and After",
    author: "dr-chloe-wan",
    reviewedBy: "dr-chew-yuhhui",
    publishedAt: "2026-10-11",
    readingMinutes: 7,
    leadAnswer:
      "Chin filler is an injectable gel placed by a doctor to add projection and definition to a recessed or undefined chin. Some change is visible straight after injection, but swelling hides the settled shape for around two weeks. Hyaluronic acid chin fillers commonly last around a year, sometimes longer, and this varies between individuals.",
    concerns: ["face-contouring", "dark-eye-circles"],
    treatments: ["dermal-fillers", "bio-stimulator"],
    technology: ["juvederm", "belotero"],
    related: ["lip-filler-malaysia-types-cost-what-to-expect"],
    faqs: [
      {
        q: "How noticeable is chin filler?",
        a: "The change is in proportion rather than size. Most people notice their profile first, where the chin sits relative to the lips and nose. How much changes depends on how much projection was lacking and how much filler your anatomy carries well.",
      },
      {
        q: "How long does chin filler last?",
        a: "Hyaluronic acid chin fillers commonly last around a year. It varies with the product, the amount placed and how quickly your body breaks the gel down.",
      },
      {
        q: "Does chin filler look natural?",
        a: "It can, when the amount respects your facial proportions. Overfilling is the usual reason a chin looks obviously treated, so a doctor may advise less than you asked for, or building up over two sessions.",
      },
      {
        q: "Can chin filler and tear trough filler be done together?",
        a: "Sometimes, if an assessment finds both areas need it. The under-eye is a more demanding area, and not every dark circle is a hollow, so the tear trough is assessed on its own merits rather than added to a chin plan by default.",
      },
      {
        q: "Is chin filler painful?",
        a: "Most people describe a brief pinch or pressure. Numbing cream is applied first and many chin gels contain lidocaine. Some tenderness for a day or two afterwards is normal.",
      },
    ],
  },
  {
    // kt147. EN "lifting facial treatment" (390/mo, SD 10) and "lifting facial" (590/mo, SD 25).
    // Takes the dropped kt130 angle (jowls) as a section. Results pages read 2026-12-16; gap file:
    // docs/24-content-plan-research/december-gap/kt147-lifting-facial-vs-hifu-vs-rf.md.
    // Checked against: content/data/treatments.ts and technology.ts (device, maker, sessions,
    // exclusions); Medical Device (Designated Medical Device) Order 2026, P.U.(A) 10/2026, on the
    // MDA site (HIFU is item 2, in force 1 June 2026); Cleveland Clinic on non-surgical facelifts
    // and gua sha (fluid, not lift); reviews of jowl anatomy on PubMed.
    // "Kaiteki does not offer facelift surgery" follows the signed double-chin post.
    // Proposed author: dr-jacqueline-tan. Proposed reviewer: dr-chin-wei-horng. Not yet
    // reviewed by a doctor, so reviewedBy is left out.
    slug: "lifting-facial-vs-hifu-vs-rf",
    image: "https://cdn.kaiteki.my/blog/lifting-facial-vs-hifu-vs-rf/lifting-facial-vs-hifu-vs-rf-cover.png",
    imageAlt:
      "Line illustration of a woman in side profile, with the lower cheek and jawline shaded pink",
    title: "Lifting facial vs HIFU vs RF: what each treatment can lift",
    seoTitle: "Lifting Facial Treatment vs HIFU vs RF | Kaiteki",
    description:
      "What a lifting facial treatment can and cannot do, how HIFU and RF differ, which may suit jowls or a softer jawline, and when to ask a surgeon instead.",
    category: "Treatments Explained",
    author: "dr-jacqueline-tan",
    publishedAt: "2026-12-16",
    readingMinutes: 9,
    leadAnswer:
      "A lifting facial works on the skin surface. It can cleanse, hydrate and ease puffiness briefly, but it does not lift sagging tissue. HIFU focuses ultrasound at set depths, including the deeper support layer, while RF warms the skin more broadly. Both may gradually firm early to moderate laxity. Heavy sagging needs a surgical opinion.",
    concerns: ["face-lifting", "face-contouring"],
    treatments: ["facial-treatments", "hifu", "radiofrequency", "ultherapy"],
    technology: ["hydrafacial", "silkpeel", "ultracel-q", "lifthera", "wonderface"],
    related: [
      "ultherapy-vs-hifu-difference-which-suits-you",
      "radiofrequency-skin-tightening",
      "double-chin",
    ],
    faqs: [
      {
        q: "What is a HIFU facial treatment?",
        a: "It is a name some places use for HIFU on the face. HIFU is focused ultrasound sent below the skin to support firmness. It does not cleanse, exfoliate or hydrate, so it is not a facial in the usual sense and does not replace one.",
      },
      {
        q: "Is HIFU better than RF for lifting?",
        a: "Neither is better for everyone. HIFU targets a chosen depth and is often considered for a softening jawline. RF warms a broader area and is often considered for general looseness. A doctor decides by checking skin thickness, laxity and volume.",
      },
      {
        q: "Can HIFU lift jowls?",
        a: "It may firm early to moderate jowls when loose skin or descending tissue is the cause. It does not replace lost cheek volume or remove excess skin, so heavy jowls usually need a different plan or a surgical opinion.",
      },
      {
        q: "How long does a HIFU facial treatment last?",
        a: "It is not permanent. Any change builds over weeks to months, then fades as the skin keeps ageing. How long that takes varies with your age, skin and degree of laxity, so the doctor plans a review instead of promising a date.",
      },
      {
        q: "Does facial massage lift the face?",
        a: "Not in a lasting way. Massage can move fluid and ease puffiness, so the face may look slimmer for a short time. It does not tighten loose skin or move tissue that has descended.",
      },
      {
        q: "Can I have a facial and HIFU or RF together?",
        a: "They can be part of the same plan, because they work on different layers. The doctor decides the order and the gap between them, and will wait if your skin is red, broken or irritated.",
      },
    ],
  },
  {
    slug: "radiofrequency-skin-tightening",
    title: "Radiofrequency skin tightening: how it works and what it treats",
    seoTitle: "Radiofrequency Skin Tightening: How It Works | Kaiteki",
    description:
      "How radiofrequency skin tightening works, the device types doctors use, which concerns it suits, what a session and recovery involve, and how results develop.",
    category: "Device & Injectables",
    image:
      "https://cdn.kaiteki.my/blog/radiofrequency-skin-tightening/radiofrequency-skin-tightening.png",
    imageAlt:
      "A smiling woman with her eyes closed holds her cheeks in both hands, on a cover titled Radiofrequency Skin Tightening: How It Works and What It Treats",
    author: "dr-chew-yuhhui",
    reviewedBy: "dr-chloe-wan",
    publishedAt: "2026-10-11",
    readingMinutes: 7,
    leadAnswer:
      "Radiofrequency skin tightening uses controlled electrical energy to warm the deeper layers of the skin, prompting collagen to contract and then remodel over the following months. It is non-surgical with little downtime, suited to mild to moderate laxity rather than marked sagging, and usually planned as a short course of sessions.",
    concerns: ["face-lifting", "face-contouring", "aging"],
    treatments: ["radiofrequency", "microneedling"],
    technology: ["xerf", "btl-exilis", "morpheus8"],
    related: ["ultherapy-vs-hifu-difference-which-suits-you", "alma-titanium-lifting"],
    faqs: [
      {
        q: "Is radiofrequency the same as HIFU?",
        a: "No. Both prompt a collagen response, but HIFU uses focused ultrasound delivered to set points at depth, while radiofrequency warms a broader volume of tissue. They suit different degrees of laxity, which is why clinics often offer both.",
      },
      {
        q: "How many sessions will I need?",
        a: "A course of about two to three sessions, roughly four to six weeks apart, is common, followed by maintenance. The plan is set after assessment rather than fixed in advance.",
      },
      {
        q: "Does radiofrequency hurt?",
        a: "Most people describe a deep, building warmth, like a hot stone massage, rather than pain. Surface devices use contact cooling. RF microneedling is different: numbing cream is usually applied first.",
      },
      {
        q: "How long do the results last?",
        a: "Results typically last one to two years, depending on age, skin quality, sun exposure and lifestyle. The change comes from new collagen, so it fades gradually, and maintenance sessions help it hold.",
      },
      {
        q: "Is it safe for Asian skin?",
        a: "Radiofrequency heats tissue rather than targeting pigment, so it does not depend on colour contrast and is used across a wide range of skin tones. Settings still matter: burns and pigment change trace back to energy that was wrong for the skin.",
      },
    ],
  },
  {
    // kt133 · Rewrite of the legacy blog.kaiteki.my/dull-skin/ post (Dr Jessie
    // Lim, 2023), same slug, answer-first. Its verbatim entry was removed from
    // blog-legacy.ts and "dull-skin" added to MOVED in
    // scripts/blog-redirect-rules.mjs, so a re-run of the migration cannot bring
    // it back; legacyPath keeps the blog-host 301. BM is the lead edition
    // (kulit kusam 1,900/mo, SD 13); EN "dull skin" 1,600/mo, SD 16 (meaning of
    // dull skin 210, maksud dull skin 170). GSC Sep-Dec 2026: impressions only,
    // no clicks, mostly definitional ("dull skin meaning", "what is dull skin",
    // "maksud dull skin"), so the lead answer defines first. Legacy cover dropped:
    // it carries baked-in English text. Ubersuggest locId 2458, 2026-12-06.
    // Sources checked (not cited on the page): Malaysian SERPs 2026-12-06 for
    // "dull skin" (Healthline, Eucerin MY, Kiehl's MY, CeraVe, Premier Clinic,
    // BMF MY), "kulit kusam" (DoctorOnCall, HelloDoktor, cliniccleo.com,
    // hellosehat.com [ID], drchongclinic.com, estika.com) and 皮肤暗沉 / 皮秒 暗沉
    // (Taiwan brand blogs, Zhihu, siamdermatology.com); NPRA cosmetic
    // notification check (npra.gov.my); downtimes from content/data/treatments.ts
    // (facial-treatments, skin-booster, pico-laser, vascular-pigment-laser).
    slug: "dull-skin",
    title: "Dull skin: what it means, what causes it, and what helps",
    seoTitle: "Dull Skin: Meaning, Causes and What Helps | Kaiteki",
    description:
      "What dull skin means, the common causes in Malaysia's climate, what helps at home, and which clinic treatments a doctor may suggest once the cause is clear.",
    category: "Skin Concerns",
    image:
      "https://cdn.kaiteki.my/blog/dull-skin/dull-skin-cover.png",
    imageAlt:
      "Line illustration of a man touching his temple with a tired expression, with the forehead and cheeks shaded",
    author: "dr-teresa-tan",
    reviewedBy: "dr-jacqueline-tan",
    // Full rewrite (kt133) of the 2023 post by Dr Jessie Lim, so it carries the rewrite date
    // and its own author; the legacy URL and its 301s are unchanged.
    publishedAt: "2026-12-06",
    readingMinutes: 5,
    leadAnswer:
      "Dull skin reflects light unevenly, so it looks flat, rough or tired instead of fresh. The usual causes are dead-cell build-up, dehydration, sun exposure, uneven pigment and redness, often together. Daily sunscreen and a gentle routine help most people. If dullness persists, a doctor matches any clinic treatment to the cause. Results vary between individuals.",
    concerns: ["pigmentation", "vascular-lesions", "melasma"],
    treatments: ["facial-treatments", "skin-booster", "pico-laser", "vascular-pigment-laser"],
    technology: ["hydrafacial", "silkpeel", "profhilo", "rejuran"],
    related: ["glowing-skin-before-chinese-new-year", "the-secret-behind-glowing-even-skin", "melasma-vs-pigmentation"],
    legacyPath: "/dull-skin/",
    faqs: [
      {
        q: "What is the main cause of dull skin?",
        a: "There is rarely only one. Dead-cell build-up, dehydration from air-conditioning, daily sun exposure, uneven pigment and redness are the most common, and they often overlap. That is why the first step is working out which ones apply to you.",
      },
      {
        q: "Is dull skin the same as dark skin?",
        a: "No. Dull describes how skin reflects light, not its shade. Fair and deep skin tones can both look radiant or dull, and the aim is healthier, more even-looking skin in your own tone.",
      },
      {
        q: "How long does it take to improve dull skin?",
        a: "Give a simple, consistent routine several weeks before judging it. Clinic treatments such as skin boosters or Pico Laser work as a course, so any change builds gradually. Results vary between individuals.",
      },
      {
        q: "Which clinic treatment is good for dull skin?",
        a: "It depends on the cause. Facials suit build-up and congestion, skin boosters suit dehydration, Pico Laser may suit uneven pigment, and vascular laser may suit redness. A doctor assesses first, and sometimes no treatment is needed.",
      },
      {
        q: "Can dull skin be a sign of a health problem?",
        a: "Sometimes. Paleness with unusual tiredness or breathlessness can be a sign of anaemia, and yellowing of the skin or eyes needs prompt medical attention. See a GP for these before trying skincare.",
      },
    ],
  },
  {
    slug: "best-laser-for-acne-scars",
    title: "Best laser for acne scars: how each works and what to expect",
    seoTitle: "Best Laser for Acne Scars: How Each Works | Kaiteki",
    description:
      "Which laser suits which acne scar: how pico, fractional CO2 and RF microneedling differ, the sessions and downtime involved, and what results to expect.",
    category: "Treatments Explained",
    image: "https://cdn.kaiteki.my/blog/best-laser-for-acne-scars/best-laser-for-acne-scars.png",
    imageAlt:
      "Illustration of a man in a headband applying patches to his cheeks, on a cover titled Best Laser for Acne Scars: How Each Works and What Results to Expect",
    author: "dr-hong-peiyi",
    reviewedBy: "dr-chloe-wan",
    publishedAt: "2026-10-11",
    readingMinutes: 7,
    leadAnswer:
      "There is no single best laser for acne scars. The right choice depends on the scar type: RF microneedling is often the starting point for rolling and boxcar scars, fractional CO2 for established or deeper scarring, and pico laser for the flat marks around them. Most plans combine treatments over several sessions.",
    concerns: ["acne-scars", "acne"],
    treatments: ["resurfacing-laser", "microneedling", "pico-laser"],
    technology: ["fractional-co2", "potenza", "picosure"],
    related: ["picocare-vs-picosure", "radiofrequency-skin-tightening"],
    faqs: [
      {
        q: "What is the best laser for acne scars?",
        a: "There is no universal best laser, because ice pick, boxcar, rolling and raised scars sit at different depths and respond differently. RF microneedling is often the starting point for rolling and boxcar scars, and fractional CO2 for more established scarring. A doctor examines which types you have before recommending a device or a combination.",
      },
      {
        q: "Can laser treatment completely remove acne scars?",
        a: "Depressed scarring can often be improved, though rarely erased. Ice pick scars in particular rarely resolve fully with energy devices alone. A realistic goal is a meaningful improvement in texture over a course of treatment, not a complete erasure.",
      },
      {
        q: "Is laser treatment for acne scars painful?",
        a: "Most people describe it as uncomfortable rather than painful. Numbing cream is applied beforehand where appropriate, and cooling is used during and after. Ablative CO2 resurfacing is felt more than RF microneedling, and RF microneedling more than pico laser.",
      },
      {
        q: "How soon will I see results?",
        a: "Improvement builds gradually over months as collagen remodels, not the following week. Deeper scars are often formally reassessed six to twelve months after a course. Photos taken in the same light help, because slow change is hard to see in the mirror.",
      },
      {
        q: "Is laser for acne scars safe on Asian skin?",
        a: "Yes, when the device and settings suit your skin. Medium and deeper skin tones carry a higher chance of post-inflammatory hyperpigmentation after energy-based treatment, which doctors manage with conservative settings, longer intervals between sessions and strict sun protection.",
      },
    ],
  },
  {
    // kt102 (docs/content-schedule.md). Spoke of /concerns/acne-scars. Competitor
    // gap 2026-11-03: the self-check (stretch test, side light, pores) and the
    // Malaysian-skin note are what the ranking Malaysian posts leave out.
    slug: "ice-pick-scars",
    title: "Ice pick scars: how to recognise them and which treatments reach them",
    seoTitle: "Ice Pick Scars: How to Tell & What Reaches Them | Kaiteki",
    description:
      "How to tell ice pick scars from pores and other acne scars, why lasers alone rarely reach them, and what TCA CROSS and punch excision involve on Malaysian skin.",
    category: "Skin Concerns",
    image: "https://cdn.kaiteki.my/blog/ice-pick-scars/ice-pick-scars-cover.png",
    imageAlt:
      "Line illustration of a man holding a hand mirror and touching his cheek, where a small cluster of pinpoint pits is shaded pink",
    author: "dr-jen-meng",
    reviewedBy: "dr-yeong-bin",
    publishedAt: "2026-11-03",
    readingMinutes: 6,
    leadAnswer:
      "Ice pick scars are narrow, deep acne scars, usually under 2mm wide, that run straight down into the skin. Lasers and microneedling help the skin around them but rarely resolve them alone. The treatments aimed at them work scar by scar, such as TCA CROSS or punch excision, followed by resurfacing.",
    concerns: ["acne-scars", "acne"],
    treatments: ["microneedling", "resurfacing-laser"],
    technology: ["fractional-co2", "potenza"],
    related: ["best-laser-for-acne-scars", "dermapen-vs-rf-microneedling"],
    faqs: [
      {
        q: "Can ice pick scars be removed completely?",
        a: "Rarely. They can often be improved, but not erased, and improvement builds over months as collagen remodels.",
      },
      {
        q: "Can pico laser treat ice pick scars?",
        a: "Pico laser is mainly for the flat marks around scars. It does not reach the depth of an ice pick scar on its own.",
      },
      {
        q: "Do ice pick scars get worse with age?",
        a: "They can look more noticeable as skin loses volume and firmness, even though the scar itself has not changed.",
      },
      {
        q: "How many TCA CROSS sessions are needed?",
        a: "It is usually repeated over several sessions a few weeks apart. The number is set after the doctor has examined each scar.",
      },
    ],
  },
  {
    // kt104 (docs/content-schedule.md). No Malaysian page ranks for the term
    // (2026-11-03); the US pages quote durations, which house rules do not.
    // Facts match the signed /technology/sculptra and /technology/radiesse pages.
    slug: "sculptra-vs-radiesse",
    title: "Sculptra vs Radiesse: how the two collagen stimulators differ",
    seoTitle: "Sculptra vs Radiesse: How They Differ | Kaiteki",
    description:
      "Sculptra and Radiesse are both collagen stimulators but differ in material, timing and where they are used. How each works, and why neither can be dissolved.",
    category: "Device & Injectables",
    image: "https://cdn.kaiteki.my/blog/sculptra-vs-radiesse/sculptra-vs-radiesse-cover.png",
    imageAlt:
      "Line illustration of a woman resting her fingertips on her cheekbone, with the temple, mid-cheek and jawline shaded pink",
    author: "dr-jamie-gan",
    reviewedBy: "dr-chin-wei-horng",
    publishedAt: "2026-11-03",
    readingMinutes: 5,
    leadAnswer:
      "Sculptra and Radiesse both prompt the skin's own collagen, but they behave differently. Sculptra, made of poly-L-lactic acid, works only gradually over a course of sessions. Radiesse, made of calcium hydroxylapatite in a gel, gives some support on the day, then works gradually too. Neither can be dissolved, so a doctor plans either carefully.",
    concerns: ["face-lifting", "aging"],
    treatments: ["bio-stimulator", "dermal-fillers"],
    technology: ["sculptra", "radiesse", "ellanse"],
    related: ["ellanse-vs-sculptra", "radiesse"],
    faqs: [
      {
        q: "Is Sculptra a filler?",
        a: "Not in the usual sense. It is a collagen stimulator: it adds little volume on the day and works by prompting your own collagen over time.",
      },
      {
        q: "Which lasts longer, Sculptra or Radiesse?",
        a: "Duration varies between people, because the material is cleared by the body and your tissue keeps ageing. Your doctor will explain what is realistic for you rather than quote a number.",
      },
      {
        q: "Can Sculptra and Radiesse be used together?",
        a: "Sometimes, in different areas or at different stages of a plan. Whether that makes sense for you is decided at assessment.",
      },
      {
        q: "Are Sculptra and Radiesse suitable for Asian skin?",
        a: "Both work biologically rather than with light, so skin tone is not the limiting factor it can be with lasers. Suitability depends on your anatomy, the area and your medical history.",
      },
    ],
  },
  {
    // kt105, English twin of the BM lead piece (pantang selepas laser muka) and
    // the 中文 version (激光后注意事项); both in content/data/blog-locale.ts.
    // Sources: Davis & Callender, J Clin Aesthet Dermatol 2010 (PIH in skin of
    // colour); Mayo Clinic, laser resurfacing; The Star QuickCheck, 6 Mar 2026.
    slug: "after-facial-laser-aftercare",
    image: "https://cdn.kaiteki.my/blog/after-facial-laser-aftercare/after-facial-laser-aftercare-cover.png",
    imageAlt:
      "Line illustration of a man gently patting moisturiser onto his cheek, with both cheeks shaded pink",
    title: "What to avoid after laser treatment on your face, and which rules are myths",
    seoTitle: "What to Avoid After Laser Treatment on Your Face | Kaiteki",
    description:
      "What to avoid after a facial laser treatment and why: sun, heat, active skincare and picking. Plus the food myths, and the signs that mean call your doctor.",
    category: "Treatments Explained",
    author: "dr-say-wei-xian",
    reviewedBy: "dr-hong-peiyi",
    publishedAt: "2026-11-09",
    readingMinutes: 3,
    leadAnswer:
      "After a facial laser treatment, the rules that matter are protecting your skin from sun and heat, pausing active skincare such as retinoids and acids, and leaving any fine crusts to fall off on their own. How long depends on the laser used. Avoiding soy sauce or dark foods is not necessary.",
    concerns: ["pigmentation", "melasma"],
    treatments: ["pico-laser", "resurfacing-laser"],
    faqs: [
      {
        q: "Can I eat soy sauce after a facial laser?",
        a: "Yes. Soy sauce and other dark-coloured food do not darken skin after laser.",
      },
      {
        q: "How long should I wear sunscreen after laser?",
        a: "Every day, and keep going after the skin has healed, because sun is the main reason pigment comes back.",
      },
      {
        q: "When can I wear makeup again after laser?",
        a: "Once redness settles and the skin is intact. Your doctor will tell you for your own treatment.",
      },
      {
        q: "Can I exercise after a facial laser?",
        a: "Light activity is usually fine. Avoid hard workouts and heat for the period your doctor specifies.",
      },
    ],
  },  {
    // kt125 · Cystic acne. BM lead on "jerawat batu" (2,900/mo, SD 14; cara
    // hilangkan jerawat batu 210, jerawat batu di muka 140, punca jerawat batu 110,
    // ubat jerawat batu 110; Ubersuggest MY, 2026-12-06). EN twin: "cystic acne"
    // reads 0/mo in Ubersuggest MY; the demand sits on "pimples cysts" (3,600, SD 26)
    // and "blind pimple" (590, SD 22). 中文 on 囊肿型痘痘 (170/mo, SD 59); 暗疮
    // (390/mo) is left to /concerns/acne, which already holds it (GSC, 90 days:
    // 208 impressions, position 5.8). One acne type, not the concern: the hub
    // /concerns/acne keeps "jerawat", "jenis jerawat" and 暗疮.
    // Results pages read 2026-12-06 (Firecrawl, Malaysia): BM led by Clinic Cleo
    // (cliniccleo.com/jerawat-batu-punca-gejala-dan-cara-rawat-berkesan), then
    // HelloDoktor, Alodokter, Siloam, DrPlus, HelloSehat; EN by Cleveland Clinic,
    // Healthline, Medical News Today, WebMD; 中文 by Taiwanese brands and clinics
    // (Paula's Choice TW, Dermayoung), Baidu Baike and Mayo Clinic zh-hans.
    // Sources checked: Cleveland Clinic, "Cystic acne"; WebMD, "Cystic acne";
    // Clinic Cleo and DrPlus jerawat batu pages; content/data/concerns.ts (acne:
    // 8–12 week review, marks vs scars routing, PIH paragraph); treatments.ts
    // avoidIf for facial-treatments and vascular-pigment-laser (inflamed acne,
    // recent isotretinoin). Isotretinoin, antibiotics, hormonal treatment and
    // intralesional steroid are described, not promoted (schedule flag ⚑Y); the
    // steroid injection is not claimed as a Kaiteki service.
    // Author dr-jen-meng, reviewer dr-chew-yuhhui (both proposed).
    slug: "cystic-acne",
    title: "Cystic acne: why it hurts and when to see a doctor",
    seoTitle: "Cystic Acne: Why It Hurts & When to See a Doctor | Kaiteki",
    description:
      "Cystic acne forms deep, hard lumps that hurt and scar easily. Why it happens, why not to squeeze it, what a doctor may prescribe, and when to book a visit.",
    category: "Skin Concerns",
    image:
      "https://cdn.kaiteki.my/blog/cystic-acne/cystic-acne-cover.png",
    imageAlt:
      "Line illustration of a young man with his fingertips near his jaw, with a small round area on the lower cheek shaded",
    author: "dr-jen-meng",
    // Text changed on 1 January 2027; doctor review pending, so no reviewer is shown.
    reviewPending: true,
    publishedAt: "2026-12-06",
    readingMinutes: 7,
    leadAnswer:
      "Cystic acne hurts because the inflammation sits deep in the skin. The swelling is trapped with no way to drain, so it presses on the tissue and nerves around it. These deep lumps rarely respond to pharmacy products and scar more readily than ordinary pimples. See a doctor early, especially if lumps keep returning, hurt or leave marks.",
    concerns: ["acne", "acne-scars"],
    treatments: ["vascular-pigment-laser", "pico-laser", "microneedling", "facial-treatments", "resurfacing-laser"],
    technology: ["pro-yellow"],
    related: ["ice-pick-scars", "best-laser-for-acne-scars"],
    faqs: [
      {
        q: "How do you get rid of cystic acne?",
        a: "A single lump can settle on its own, but cystic acne that keeps coming back usually needs a doctor's assessment. A doctor may consider prescription creams, oral antibiotics or other medicines, depending on your skin. Do not squeeze it, and avoid home remedies that irritate the skin. Results vary between individuals.",
      },
      {
        q: "Why does cystic acne hurt so much?",
        a: "Because the inflammation is deep in the skin with no way out. The trapped swelling presses on the tissue and nerves around it.",
      },
      {
        q: "Will cystic acne go away on its own?",
        a: "A single lump sometimes settles on its own over a few weeks, but cystic acne that keeps coming back usually needs a doctor's treatment. The longer it continues, the higher the chance of scarring.",
      },
      {
        q: "Can I pop a cystic pimple?",
        a: "No. There is usually nothing near the surface to release, and squeezing pushes the inflammation deeper and raises the chance of a scar.",
      },
      {
        q: "Does toothpaste help cystic acne?",
        a: "No. It does not reach a deep lump and can irritate the skin. If deep lumps keep coming back, see a doctor.",
      },
      {
        q: "Does cystic acne always leave a scar?",
        a: "Not always, but the chance is higher than with ordinary pimples, particularly if a lump is squeezed. Treating it early can help lower that chance.",
      },
    ],
  },
  {
    // kt106 · Melasma vs pigmentation. BM lead "jeragat vs pigmentasi" (head term jeragat
    // 5,400/mo; docs/03d §3, docs/19 melasma.md); 中文 黄褐斑 vs 色斑 / 黄褐斑和晒斑的区别 (docs/18 §5.1,
    // docs/19 melasma.md); EN "melasma vs pigmentation". EN links to
    // melasma-treatment-malaysia-causes-skincare rather than repeating its treatment plan (no
    // cannibalisation). Sources: Ogbechie-Godec & Elbuluk, "Melasma: an Up-to-Date
    // Comprehensive Review", Dermatology and Therapy 2017 (PMC5574745); Davis & Callender, J
    // Clin Aesthet Dermatol 2010 (PIH in skin of colour); AAD, Melasma overview. Author
    // dr-lim-xiao-chien, reviewer dr-jacqueline-tan (both proposed). kt153: jeragat section
    // and types table added. Published 1 January 2027; doctor review pending (clinic byline,
    // no reviewer). Once a doctor has read it, set reviewedBy and drop reviewPending. Sources
    // added: DermNet, melasma, brown spots and freckles; PMC4037954.
    slug: "melasma-vs-pigmentation",
    image: "https://cdn.kaiteki.my/blog/melasma-vs-pigmentation/melasma-vs-pigmentation-cover.png",
    imageAlt:
      "Line illustration of a woman checking her cheek in a hand mirror, with a few soft patches on her upper cheek shaded pink",
    title: "Melasma vs pigmentation: how to tell them apart, and why it matters",
    seoTitle: "Melasma vs Pigmentation: How to Tell Them Apart | Kaiteki",
    description: "Melasma, sun spots and post-inflammatory marks look alike but behave differently. How to tell melasma from other pigmentation, and why it matters before laser.",
    category: "Skin Concerns",
    author: "",
    authorName: "Kaiteki Skin Aesthetic Clinic",
    reviewPending: true,
    publishedAt: "2026-11-09",
    updatedAt: "2027-01-01",
    readingMinutes: 5,
    leadAnswer: "Melasma is one type of pigmentation. It forms soft-edged, symmetrical patches on both cheeks, the upper lip or forehead, and shifts with sun, heat and hormones. Sun spots are discrete, sharp-edged spots from years of sun, and post-inflammatory marks follow acne or irritation. Each is managed differently, so a doctor confirms the type first.",
    concerns: ["melasma", "pigmentation", "acne"],
    treatments: ["pico-laser"],
    related: ["melasma-treatment-malaysia-causes-skincare", "after-facial-laser-aftercare"],
    faqs: [
      {
        q: "What is jeragat called in English?",
        a: "Usually melasma. In everyday Malay, jeragat can also mean freckles, sun spots or marks left by acne, so the right English word depends on what the patch looks like.",
      },
      {
        q: "Is melasma the same as pigmentation?",
        a: "Melasma is one kind of pigmentation. Pigmentation also includes sun spots, freckles and the marks left after acne or irritation.",
      },
      {
        q: "How can I tell if I have melasma or sun spots?",
        a: "Melasma tends to form matching, soft-edged patches on both cheeks or above the lip. Sun spots are separate, sharp-edged spots. A doctor can confirm which you have, sometimes under magnification.",
      },
      {
        q: "Can laser make melasma worse?",
        a: "It can, if the wrong device or settings are used. This is why melasma is identified before any laser and treated conservatively.",
      },
      {
        q: "Does post-acne pigmentation go away on its own?",
        a: "It often fades over months once the acne has settled, especially with daily sun protection. Darker skin tones can take longer.",
      },
    ],
  },
  {
    // kt185 · nctf vs rejuran (docs/content-schedule.md). Keywords, results page and
    // gaps: docs/24-content-plan-research/december-gap/kt185-nctf-vs-rejuran.md.
    // EN nctf vs rejuran (10/mo); serves the "which one" side of nctf skin booster
    // (590) and rejuran skin booster (590). "What is NCTF" stays with /technology/nctf.
    // Product facts come from content/data/technology.ts (nctf, rejuran, profhilo) and
    // treatments.ts (skin-booster). Checked 2026-12-16: Fillmed's NCTF 135 HA page
    // (60 ingredients, 5 mg/ml HA, three sessions three weeks apart, contraindications).
    // Byline proposed: author Dr Lucas Chew, reviewer Dr Joaan Kong. Neither has read
    // it yet; add reviewedBy only once the review is done. For the reviewer: the
    // skin-type table, and the ingredient-source wording (Fillmed's page does not state
    // the origin of NCTF's ingredients, so the post makes no animal-free or halal claim).
    // Cover and in-body illustration still to come.
    slug: "nctf-vs-rejuran",
    image: "https://cdn.kaiteki.my/blog/nctf-vs-rejuran/nctf-vs-rejuran-cover.png",
    imageAlt:
      "Line illustration of a woman resting both hands along her jaw, with the cheeks and under-eye areas shaded pink",
    title: "NCTF 135HA vs Rejuran: which skin booster suits which skin",
    seoTitle: "NCTF vs Rejuran: Which Skin Booster Suits You? | Kaiteki",
    description:
      "NCTF vs Rejuran compared: hyaluronic acid with nutrients, or salmon polynucleotide. Which skin each suits, who should avoid them, and when neither is right.",
    category: "Device & Injectables",
    author: "dr-lucas-chew",
    publishedAt: "2026-12-16",
    readingMinutes: 6,
    leadAnswer:
      "NCTF 135HA is usually considered for dull, dehydrated skin: it is light hyaluronic acid with vitamins and amino acids. Rejuran is usually considered for sensitive, rough or easily irritated skin: it is a salmon-derived polynucleotide directed at repair. Neither adds volume, and a doctor decides whether one, both or neither fits your skin.",
    concerns: ["aging", "fine-lines-wrinkles"],
    treatments: ["skin-booster"],
    technology: ["nctf", "rejuran", "profhilo"],
    related: ["skin-booster-vs-microneedling", "dull-skin"],
    faqs: [
      {
        q: "Which is better, NCTF or Rejuran?",
        a: "Neither is better overall, because they do different jobs. NCTF 135HA is usually considered for dull or dehydrated skin, and Rejuran for sensitive skin, an irritated barrier or rough texture. A doctor examines your skin before suggesting either.",
      },
      {
        q: "Is NCTF a polynucleotide or salmon DNA?",
        a: "No. NCTF 135HA is a hyaluronic acid solution whose formula includes five nucleosides, which are single building blocks of DNA. Rejuran is the polynucleotide: long, purified DNA chains from salmon.",
      },
      {
        q: "Is NCTF or Rejuran a filler?",
        a: "Neither is used as a filler. Both are skin boosters aimed at skin quality, and neither is designed to restore volume, fill deep folds or change the shape of the face.",
      },
      {
        q: "NCTF or Rejuran for under the eyes?",
        a: "Either may be considered for fine lines around the eyes. NCTF 135HA is indicated for that area, and the Rejuran range has an eye-area version. Hollows, puffiness and pigment have other causes, so the doctor checks what you are seeing first.",
      },
      {
        q: "How many sessions of NCTF or Rejuran are needed?",
        a: "Fillmed's standard protocol for NCTF 135HA is three sessions, three weeks apart. Rejuran is also planned as several sessions a few weeks apart. Your doctor sets the number for your skin, and maintenance visits are commonly part of the plan.",
      },
      {
        q: "Are NCTF and Rejuran halal?",
        a: "A clinic cannot rule on that; it is a question for a religious authority. What we can tell you is that Rejuran's polynucleotides come from salmon. For NCTF 135HA, which has 60 ingredients, ask at your consultation for the manufacturer's ingredient information before you decide.",
      },
    ],
  },
  {
    // kt107 · darkening after laser (docs/content-schedule.md). 中文 lead on
    // 激光反黑怎么办 (also 打斑后反黑; docs/18 §6 Q4, docs/19 acne.md, pigmentation.md),
    // BM on "kulit gelap selepas laser" (laser kulit gelap), EN twin on "darkening
    // after laser treatment". Autocomplete demand only, no measured volume.
    // Distinct from kt105 (aftercare/prevention): this is what to do once darkening
    // has appeared. Links to kt105 in each language.
    // Sources: Davis & Callender, J Clin Aesthet Dermatol 2010 (PIH in skin of
    // colour); Mar et al., J Cutan Med Surg 2024;28(5):473-480 (systematic review:
    // partial, inconsistent responses; laser sometimes worsened PIH); Medscape,
    // Postinflammatory Hyperpigmentation (clearing often takes months); NPRA
    // cancellations of cosmetic notifications for mercury/hydroquinone/tretinoin.
    // Bodies: content/blog/darkening-after-laser.mdx, content/blog/zh/…, content/blog/ms/….
    slug: "darkening-after-laser",
    image: "https://cdn.kaiteki.my/blog/darkening-after-laser/darkening-after-laser-cover.png",
    imageAlt:
      "Line illustration of a woman resting her fingertips against her cheek, with one area of the cheek shaded pink",
    title: "Darkening after laser treatment: why it happens on Asian skin and what to do",
    seoTitle: "Darkening After Laser Treatment: What to Do | Kaiteki",
    description: "Skin turning darker after a laser is usually post-inflammatory hyperpigmentation. Why it happens on Asian skin, how to tell it from melasma, and what to do now.",
    category: "Skin Concerns",
    author: "dr-chloe-wan",
    reviewedBy: "dr-teresa-tan",
    publishedAt: "2026-11-09",
    readingMinutes: 3,
    leadAnswer: "Darkening after a laser is usually post-inflammatory hyperpigmentation, the skin's response to inflammation, and it is more common in Asian and deeper skin tones. Strict daily sun protection and a gentle routine come first, then doctor-guided treatment. It usually fades over months, and another strong laser too soon can make it worse.",
    concerns: ["pigmentation", "melasma"],
    treatments: ["pico-laser"],
    related: ["after-facial-laser-aftercare"],
    faqs: [
      {
        q: "Is darkening after laser permanent?",
        a: "Usually not. Post-inflammatory darkening tends to lighten over months with sun protection and care, though how long it takes varies and some marks need treatment.",
      },
      {
        q: "Should I have another laser to clear the darkening?",
        a: "Not straight away. More heat can deepen it. A doctor may consider low-energy laser later, once the skin has calmed and only if topical care is not enough.",
      },
      {
        q: "Can I use a whitening cream on laser darkening?",
        a: "Only one your doctor recommends. Unregistered lightening creams can contain mercury, hydroquinone or tretinoin, which can irritate skin and make darkening worse.",
      },
      {
        q: "How do I know if it is melasma rather than laser darkening?",
        a: "Melasma forms symmetrical patches on both cheeks, forehead or upper lip, while post-laser darkening follows the treated area. A doctor examines the skin to tell them apart.",
      },
    ],
  },
  {
    // kt108 · Nasolabial folds. 中文 lead: 法令纹怎么消除 (docs/18 §5.1, docs/19
    // fine-lines-wrinkles.md); BM: cara hilangkan garis senyuman; EN: nasolabial folds
    // treatment. Spoke of /concerns/fine-lines-wrinkles. Bodies:
    // content/blog/nasolabial-folds.mdx, content/blog/zh/…, content/blog/ms/…. Sources:
    // Rohrich & Pessa, Plast Reconstr Surg 2007;119:2219 (facial fat compartments; nasolabial
    // fat a discrete unit); Beleznay et al., Dermatol Surg 2015 (blindness from fillers:
    // nasolabial fold 13.3% of reported sites). Facts agree with the signed dermal-fillers,
    // bio-stimulator, hifu, ultherapy and radiofrequency pages and the fine-lines-wrinkles
    // concern page ("support placed above the fold"). Author dr-yvonne-chuah, reviewer
    // dr-lucas-chew, both proposed. kt139: retargeted to smile lines, with an at-home section
    // and what to do after filler. Published 1 January 2027; doctor review pending (clinic
    // byline, no reviewer). Once a doctor has read it, set reviewedBy and drop reviewPending.
    // Source added: Cleveland Clinic, nasolabial folds (smile lines).
    slug: "nasolabial-folds",
    image: "https://cdn.kaiteki.my/blog/nasolabial-folds/nasolabial-folds-cover.png",
    imageAlt:
      "Line illustration of a woman holding a hand mirror and touching her cheek, with the folds from her nose to the corners of her mouth shaded pink",
    title: "Smile lines (nasolabial folds): why they deepen and what can soften them",
    seoTitle: "Smile Lines: Causes & Treatment Options | Kaiteki",
    description: "Smile lines, or nasolabial folds, deepen when the cheek loses volume or skin loosens. What helps at home, which treatment fits each cause, and the filler risks.",
    category: "Skin Concerns",
    author: "",
    authorName: "Kaiteki Skin Aesthetic Clinic",
    reviewPending: true,
    publishedAt: "2026-11-09",
    updatedAt: "2027-01-01",
    readingMinutes: 4,
    leadAnswer: "Smile lines (nasolabial folds) are a normal crease where the cheek meets the lip, so treatment can soften a deep line but not remove it. The cause decides the plan: lost cheek volume, tissue that has dropped, or loose skin. Options include fillers, bio-stimulators and energy-based lifting. Filler here carries a known blood-vessel risk.",
    concerns: ["fine-lines-wrinkles", "face-lifting"],
    treatments: ["dermal-fillers", "bio-stimulator", "hifu", "ultherapy", "radiofrequency"],
    technology: ["sculptra", "radiesse"],
    related: ["sculptra-vs-radiesse"],
    faqs: [
      {
        q: "Can nasolabial folds be removed completely?",
        a: "No. The fold is normal anatomy where the cheek meets the lip. Treatment aims to soften a fold that has deepened, and a face with no fold at all would not look natural.",
      },
      {
        q: "Is filler injected straight into the nasolabial fold?",
        a: "Not always. When the fold has deepened because the cheek above it has lost volume, support is often placed in the cheek rather than in the line. The doctor decides after assessing the whole mid-face.",
      },
      {
        q: "Is filler in the nasolabial area safe?",
        a: "It is a recognised higher-risk area because blood vessels run close to the fold. Serious complications are rare, but it should only be done by a doctor trained in facial anatomy and in managing complications.",
      },
      {
        q: "Can HIFU or radiofrequency treat nasolabial folds?",
        a: "They are used for skin laxity, which is one cause of a deeper fold. They do not replace lost volume, so whether they suit you depends on what is behind your fold.",
      },
      {
        q: "Are smile lines and nasolabial folds the same thing?",
        a: "Yes. Smile lines and laugh lines are everyday names for nasolabial folds, the creases from nose to mouth. Lines at the outer corners of the eyes are crow’s feet, and lines from the mouth down to the chin are marionette lines.",
      },
      {
        q: "At what age do smile lines appear?",
        a: "There is no set age. Everyone has the crease from childhood. At first it shows mostly when you smile, and over the years it stays visible at rest. Sun, smoking or a large weight loss can bring that on sooner. The shape of your face, which is inherited, matters too.",
      },
    ],
  },
  {
    // kt109 · fat-freezing-aftercare. 中文 lead: 冷冻溶脂后注意事项 (autocomplete also
    // 冷冻溶脂后遗症, gl=my hl=zh-CN, 2026-11-09). EN twin: "fat freezing side effects"
    // (strong autocomplete). BM: unmapped, no Malay autocomplete for aftercare or side
    // effects; written on "rawatan fat freezing" / "bekukan lemak" (both thin autocomplete).
    // Sources: Jalian et al., JAMA Dermatology 2014 (PAH first described; sensation loss
    // up to ~8 weeks); 2025 systematic review, Aesthetic Surgery Journal Open Forum
    // (28 studies, ~13,078 patients, pooled PAH ~0.22% / 1 in 455, low certainty);
    // Keaney, Gudas & Alster, Dermatologic Surgery 2015 (delayed-onset pain).
    // Aftercare kept to the signed /treatments/fat-freezing page (loose clothing or
    // compression garment, stable weight, review ~2 months) and "your doctor's instructions".
    // Author Dr Calvin Tan, reviewer Dr Tim Chua, both proposed.
    slug: "fat-freezing-aftercare",
    image: "https://cdn.kaiteki.my/blog/fat-freezing-aftercare/fat-freezing-aftercare-cover.png",
    imageAlt:
      "Line illustration of a woman in a sports top resting one hand on her lower abdomen, which is shaded pink",
    title: "Fat freezing aftercare: what is normal, what helps and when to call your doctor",
    seoTitle: "Fat Freezing Side Effects & Aftercare | Kaiteki",
    description: "What is normal after fat freezing, from redness and numbness to delayed pain, what helps, the rare paradoxical fat growth, and when to call your doctor.",
    category: "Treatments Explained",
    author: "dr-calvin-tan",
    reviewedBy: "dr-tim-chua",
    publishedAt: "2026-11-09",
    readingMinutes: 4,
    leadAnswer: "After fat freezing, redness, firmness, swelling, tingling and numbness in the treated area are expected and usually ease over hours to a few weeks. Numbness can last longer. A rare delayed effect, paradoxical adipose hyperplasia, makes the area firmer and larger instead, and needs a doctor's assessment.",
    concerns: ["body-slimming"],
    treatments: ["fat-freezing"],
    technology: ["coolsculpting", "cooltech"],
    related: ["after-facial-laser-aftercare"],
    faqs: [
      {
        q: "How long does numbness last after fat freezing?",
        a: "Reduced sensation in the treated area is common and can take some weeks to return to normal. Tell your doctor if it is still there at your review.",
      },
      {
        q: "Is it normal for pain to start a few days after fat freezing?",
        a: "Some people notice a deeper ache or tingling a few days later, and it usually settles on its own. Let the clinic know so your doctor can advise you.",
      },
      {
        q: "Do I need to avoid any food after fat freezing?",
        a: "No. Keep to your usual diet and activity and aim for a stable weight.",
      },
      {
        q: "What is paradoxical adipose hyperplasia?",
        a: "A rare delayed effect in which the treated fat becomes firmer and larger instead of reducing. It does not go away on its own, so see your doctor if you notice it.",
      },
    ],
  },
  {
    // kt128 · eye-bags. BM leads: "eyebag" 3,600/mo, SD 11; "cara hilangkan eyebag"
    // 480/mo; "eyebag cause" 260 (Ubersuggest, MY, ms, 2026-12-06). EN twin: "eye
    // bags treatment" 590/mo, SD 25; "how to remove eye bags" 390 (MY, en). 中文:
    // 眼袋怎么消除 leads the title, 眼袋和卧蚕的区别 is the comparison table's smile-roll
    // row (Ubersuggest has no zh volume for MY). Spoke of /concerns/dark-eye-circles
    // and /treatments/panda-eye-treatment: it answers "bag, circle or hollow, and
    // which option", and does not target their dark-circle queries.
    // GSC (Sep-Dec 2026): legacy blog.kaiteki.my/cara-hilangkan-eyebag/ still holds
    // "cara hilangkan eyebag" at ~12.7, and config/blog-host-redirects.json sends it to
    // /blog; retarget it here once the BM edition is signed. "eye bag treatment
    // malaysia" lands on /concerns/dark-eye-circles at ~14, which is the mismatch this
    // post fixes.
    // Sources checked: Mayo Clinic, "Bags under eyes: diagnosis and treatment"
    // (zh-hans, updated 2026-08-20: home care, allergy, blepharoplasty through the
    // inside of the lower lid, its side effects). Treatment facts kept to the signed
    // /concerns/dark-eye-circles and the treatments.ts entries for panda-eye-treatment,
    // dermal-fillers, skin-booster, radiofrequency (Density eye tip) and double-eyelid
    // (upper lid only: Kaiteki does not perform lower-eyelid surgery).
    // No hero; the chin-and-tear-trough illustration was not reused because it
    // shades the chin. Author Dr Chin Wei Horng, reviewer Dr Jessie Lim, both proposed.
    slug: "eye-bags",
    title: "Eye bags vs dark circles: causes, and what non-surgical treatment can and cannot do",
    seoTitle: "Eye Bags Treatment: Causes & Non-Surgical Options | Kaiteki",
    description:
      "Eye bags vs dark circles: what causes puffiness and fat-pad bags, which non-surgical options a doctor may consider, and when eyelid surgery is the better route.",
    category: "Skin Concerns",
    image:
      "https://cdn.kaiteki.my/blog/eye-bags/eye-bags-cover.png",
    imageAlt:
      "Line illustration of a woman in her forties with the area under both eyes shaded",
    author: "dr-chin-wei-horng",
    reviewedBy: "dr-jessie-lim",
    publishedAt: "2026-12-06",
    readingMinutes: 6,
    leadAnswer:
      "Eye bags are a bulge under the lower lid, from fluid, the fat that cushions the eye, or both; dark circles are a colour change from pigment, vessels or shadow. Home care can ease puffiness. Filler, skin boosters or radiofrequency may improve how some bags look but do not remove fat. A large fat-pad bag needs lower-eyelid surgery.",
    concerns: ["dark-eye-circles"],
    treatments: ["panda-eye-treatment", "dermal-fillers", "skin-booster", "radiofrequency", "vascular-pigment-laser"],
    technology: ["deusaderm", "density"],
    related: ["chin-filler-before-and-after", "nasolabial-folds"],
    faqs: [
      {
        q: "Can eye bags be removed without surgery?",
        a: "Puffiness from fluid can ease with home care. Non-surgical treatment can improve the look of some bags by softening the hollow beneath them or improving the skin, but it does not remove fat. A large fat-pad bag needs lower-eyelid surgery.",
      },
      {
        q: "What is the difference between eye bags and dark circles?",
        a: "An eye bag is a bulge or swelling under the lower lid. A dark circle is a colour change from pigment, visible blood vessels or a shadow. Many people have both, and each is treated differently.",
      },
      {
        q: "Can filler make eye bags worse?",
        a: "It can. Where the area tends to hold fluid, or the bag is mainly fat, filler may make it look puffier. That is why a doctor checks what is behind your eye bags before suggesting any injectable.",
      },
      {
        q: "Do eye creams get rid of eye bags?",
        a: "No. Creams with caffeine may reduce puffiness for a few hours, and a good moisturiser helps dry lid skin, but no cream moves fat that has pushed forward.",
      },
      {
        q: "Why are my eye bags worse in the morning?",
        a: "Fluid collects under the eyes while you lie flat overnight, more so after a salty dinner, alcohol or short sleep. It usually eases as you move around. A bulge that stays all day is more likely fat.",
      },
    ],
  },
  {
    // kt110 · 水光针和微针的区别 (中文 lead, docs/18 §6 Q9; autocomplete hl=zh-CN gl=my
    // "水光针和微针" → "水光针和微针的区别", no volume). BM: "skin booster vs
    // microneedling" (autocomplete hl=ms gl=my) plus the dermapen framing from
    // "lebih bagus skin booster atau dermapen"; no measured volume. EN twin:
    // "skin booster vs microneedling".
    // Sources: Rho N-K et al., "Injectable 'Skin Boosters' in Aging Skin
    // Rejuvenation: A Current Overview", Archives of Plastic Surgery 2024;51(6):528
    // (PMID 39544509); "Radiofrequency and Radiofrequency Microneedling in Skin of
    // Color: A Review of Usage, Safety, and Efficacy", Dermatologic Surgery 2023
    // (PMID 36826381). Facts match the signed /treatments/skin-booster and
    // /treatments/microneedling pages (durationDowntime, afterSession, avoidIf).
    // Author Dr Jeremy Low, reviewer Dr Chang Chee Seong, both proposed.
    slug: "skin-booster-vs-microneedling",
    image: "https://cdn.kaiteki.my/blog/skin-booster-vs-microneedling/skin-booster-vs-microneedling-cover.png",
    imageAlt:
      "Line illustration of a man touching his jaw, with his cheeks shaded pink and finely stippled",
    title: "Skin booster vs microneedling: how they differ and which suits your skin",
    seoTitle: "Skin Booster vs Microneedling: How They Differ | Kaiteki",
    description: "Skin booster vs microneedling: one injects a hydrating or regenerative material, the other uses RF energy. How each works, recovery, and who should avoid them.",
    category: "Treatments Explained",
    author: "dr-jeremy-low",
    reviewedBy: "dr-chang-chee-seong",
    publishedAt: "2026-11-09",
    readingMinutes: 5,
    leadAnswer: "A skin booster injects a material, such as hyaluronic acid or polynucleotide, into the skin to support hydration and skin quality. RF microneedling uses fine needles to deliver radiofrequency energy that prompts the skin's own renewal, and is more often considered for scarring, texture and pores. Your concern decides which, if either, suits.",
    concerns: ["acne-scars", "enlarged-pores", "aging"],
    treatments: ["skin-booster", "microneedling"],
    technology: ["profhilo", "rejuran", "juvelook", "potenza", "sylfirm-x"],
    related: ["after-facial-laser-aftercare"],
    faqs: [
      {
        q: "Should I choose a skin booster or microneedling for acne scars?",
        a: "It depends on the scar. Depressed acne scarring is more often a reason to consider RF microneedling, while skin boosters are mainly considered for hydration and skin quality. A doctor assesses the scar type first.",
      },
      {
        q: "Can I have a skin booster and microneedling together?",
        a: "Sometimes both are part of one plan, usually on separate visits, with the order and spacing set by your doctor.",
      },
      {
        q: "Which has more downtime, a skin booster or RF microneedling?",
        a: "Our pages list 1 to 2 days for a skin booster and 2 to 3 days for RF microneedling. It varies with the product, the device settings and your skin.",
      },
      {
        q: "Is dermapen the same as RF microneedling?",
        a: "No. A dermapen is plain microneedling with needles only. RF microneedling also delivers radiofrequency energy through the needles at a set depth.",
      },
    ],
  },
  {
    // kt158 · "thermage vs ultherapy" (170/mo, SD 11; "ultherapy versus thermage"
    // 140/mo, SD 8; Ubersuggest MY, 2026-12-16). Gap file:
    // docs/24-content-plan-research/december-gap/kt158-thermage-vs-ultherapy.md.
    // Kaiteki does NOT offer Thermage (owner, 2026-12-16, correcting an earlier
    // message the same day). The post compares it and says so plainly; never
    // invite a booking for it. Proposed reviewer: dr-hong-peiyi. No reviewedBy until a
    // doctor has read it; the fat-loss FAQ needs that check most.
    // Sources checked: FDA 510(k) K170758 (Thermage FLX, Solta Medical: 6.78 MHz
    // monopolar, disposable tip, return pad, surface cooling, wrinkles incl. upper
    // and lower eyelids); thermage.com and thermage.com/hcp (pacemaker and implanted
    // device contraindication, side effects); ultherapy.com (Merz Aesthetics; brow,
    // under the chin, neck); technology.ts (ultherapy-system, oligio, density, xerf);
    // treatments.ts (ultherapy, radiofrequency, k-premium-lifting). The page itself
    // cites no studies (client rule).
    slug: "thermage-vs-ultherapy",
    image: "https://cdn.kaiteki.my/blog/thermage-vs-ultherapy/thermage-vs-ultherapy-cover.png",
    imageAlt:
      "Line illustration of a woman in her fifties touching her chin, with the cheek and jawline shaded pink",
    title: "Thermage vs Ultherapy: how they differ, and where Oligio and Density fit",
    seoTitle: "Thermage vs Ultherapy: How They Differ | Kaiteki",
    description: "Thermage vs Ultherapy compared: radiofrequency or ultrasound, which skin layer each heats, who each suits or does not, and where Oligio and Density fit.",
    category: "Device & Injectables",
    author: "dr-jade",
    publishedAt: "2026-12-16",
    readingMinutes: 8,
    leadAnswer: "Thermage uses monopolar radiofrequency to warm a broad area of the dermis, so it is considered for loose or crepey skin. Ultherapy focuses ultrasound at set depths down to the SMAS, with on-screen imaging, so it is considered for a softening jawline, brow or neck. A doctor checks which layer has loosened first.",
    concerns: ["face-lifting", "aging"],
    treatments: ["ultherapy", "radiofrequency", "k-premium-lifting"],
    technology: ["ultherapy-system", "oligio", "density", "xerf"],
    related: [
      "xerf-vs-oligio-vs-density",
      "ultherapy-vs-hifu-difference-which-suits-you",
      "radiofrequency-skin-tightening",
      "ultherapy-prime-vs-ultherapy",
    ],
    faqs: [
      {
        q: "Is Thermage the same as Ultherapy?",
        a: "No. Thermage is a radiofrequency device from Solta Medical that heats the dermis. Ultherapy is a focused ultrasound device from Merz Aesthetics that can also reach the SMAS, with live imaging. They are sometimes considered for the same face, but for different layers.",
      },
      {
        q: "Which is more painful, Thermage or Ultherapy?",
        a: "It varies from person to person. Radiofrequency is usually described as bursts of heat, and Ultherapy as deep prickling that is stronger over bone. Ask about comfort measures before the session, and speak up during it so the settings can be adjusted.",
      },
      {
        q: "Is Thermage or Ultherapy used around the eyes?",
        a: "Radiofrequency can be used on eyelid skin, but only with a tip made for the eye area and with eye protection. Ultherapy is used around the brow, not on the eyelid itself. Puffiness or a heavy lid that blocks vision needs a different assessment.",
      },
      {
        q: "What is the difference between Thermage and HIFU?",
        a: "Thermage uses radiofrequency and heats a broad area of the dermis. HIFU uses focused ultrasound and heats small points at set depths. Ultherapy belongs to the focused ultrasound group, with imaging added, while many HIFU devices work without it.",
      },
      {
        q: "Can Thermage cause fat loss in the face?",
        a: "It is possible, though not the aim: Thermage targets skin, not fat. Too much heat in the wrong place can affect the fat underneath, which is why the settings and the person performing it matter. If your face is already thin or hollow, tell the doctor before any heat-based treatment.",
      },
      {
        q: "Ultherapy or Oligio X: how are they different?",
        a: "Ultherapy is focused ultrasound placed at chosen depths, the deepest at the SMAS. Oligio X is monopolar radiofrequency that warms the dermis. A doctor may suggest one, both or neither, depending on whether the skin or the deeper support has loosened.",
      },
    ],
  },
  {
    slug: "xerf-vs-oligio-vs-density",
    title: "XERF vs Oligio vs Density: how to choose between the three RF devices",
    seoTitle: "XERF vs Oligio vs Density: How to Choose | Kaiteki",
    description: "XERF, Oligio X and Density are all needle-free RF skin tightening devices. How they differ in energy and cooling, and how a doctor picks between them.",
    category: "Device & Injectables",
    image: "https://cdn.kaiteki.my/blog/xerf-vs-oligio-vs-density/xerf-vs-oligio-vs-density-cover.png",
    imageAlt:
      "Line illustration of a woman touching her jaw, with the lower cheek, jawline and upper neck shaded pink",
    author: "dr-chew-yuhhui",
    reviewedBy: "dr-chloe-wan",
    publishedAt: "2026-11-20",
    readingMinutes: 9,
    leadAnswer: "XERF, Oligio X and Density all warm the deeper skin with radiofrequency, without needles, for early to moderate laxity. Oligio X uses one frequency, XERF blends two, and Density pairs monopolar with bipolar RF in each shot. There is no clear winner: the choice depends on your skin, the area and comfort, after a doctor's assessment.",
    concerns: ["face-lifting", "aging"],
    treatments: ["radiofrequency", "hifu"],
    technology: ["xerf", "oligio"],
    related: ["dermapen-vs-rf-microneedling", "sculptra-vs-radiesse"],
    faqs: [
      {
        q: "Which is the most painful: XERF, Oligio or Density?",
        a: "Comfort varies a lot between people. Most describe deep warmth rather than sharp pain. Numbing cream and adjusted settings can help, so tell your doctor if a pass feels too hot.",
      },
      {
        q: "Is RF the same as HIFU?",
        a: "No. RF uses electrical energy that turns into heat in the skin. HIFU focuses ultrasound energy at set depths. They are sometimes used in the same plan, and a doctor decides which, if either, fits your concern.",
      },
      {
        q: "How many sessions of XERF, Oligio or Density do I need?",
        a: "Some plans are one session and others a short course, followed by maintenance. Your doctor sets the plan after assessing your skin.",
      },
      {
        q: "Is Density the same as Thermage?",
        a: "No. Both use RF at 6.78 MHz, but Thermage delivers monopolar RF only, while Density pairs monopolar and bipolar RF within each shot. They are separate devices from different manufacturers.",
      },
      {
        q: "Can I switch from one device to another for my next session?",
        a: "Yes, if your doctor thinks another platform suits your skin or the area better. Tell them which device you had before, the settings if you know them, and how it felt.",
      },
    ],
  },
  {
    // kt146 · Belly fat, rewritten under the same slug. Published 1 January 2027; doctor
    // review pending (clinic byline, no reviewer). Once a doctor has read it, set reviewedBy
    // and drop reviewPending. Sources: Malaysian CPG Management of Obesity, 2nd ed. 2023; Mayo
    // Clinic, belly fat in women; Cleveland Clinic, visceral fat and diastasis recti; NHS,
    // bloating; FDA, non-invasive body contouring.
    slug: "tips-to-reduce-belly-fat-without-surgery",
    image: "https://cdn.kaiteki.my/blog/tips-to-reduce-belly-fat-without-surgery/belly-fat-cover.png",
    imageAlt:
      "Line illustration of a man pinching the soft fold of his lower belly, with the area below the navel shaded pink",
    title: "Belly fat removal without surgery: find out which kind you have first",
    seoTitle: "Belly Fat Removal Without Surgery: What Works | Kaiteki",
    description:
      "Belly fat removal without surgery suits only fat you can pinch. Tell it from bloating, muscle or loose skin, and see what helps each and when to see a doctor.",
    category: "Weight & Wellness",
    author: "",
    authorName: "Kaiteki Skin Aesthetic Clinic",
    reviewPending: true,
    publishedAt: "2026-01-17",
    updatedAt: "2027-01-01",
    readingMinutes: 6,
    leadAnswer:
      "Belly fat can shrink without surgery, but how depends on which kind you have. Deep fat responds to food, movement and sleep. A pocket of soft fat you can pinch may also be reduced with fat freezing or microwave contouring once your weight is steady. Bloating, separated muscles and loose skin need different care. Results vary.",
    concerns: ["body-slimming"],
    treatments: ["fat-freezing", "microwave-contouring", "muscle-stimulation"],
    technology: ["coolsculpting", "cooltech", "onda-coolwaves", "schwarzy"],
    related: ["fat-freezing-aftercare", "onda-coolwave-vs-coolsculpting-fat-cellulite", "double-chin"],
    legacyPath: "/tips-to-reduce-belly-fat-without-surgery/",
    faqs: [
      {
        q: "How can I tell if my belly is fat or bloating?",
        a: "Bloating changes through the day: flatter in the morning, tighter by evening or after certain foods. Fat stays the same size from morning to night. If you can hold a soft fold between finger and thumb, that part is fat under the skin.",
      },
      {
        q: "Can belly fat be removed without surgery?",
        a: "A pocket of pinchable fat can sometimes be reduced with fat freezing or microwave contouring. Neither removes all of it, reaches the deep fat around your organs, or lowers your weight. A doctor checks first whether the area can be treated.",
      },
      {
        q: "Do sit-ups get rid of belly fat?",
        a: "Not by themselves. They strengthen the muscle underneath, which helps posture and tone. Fat around the belly shrinks when your overall weight comes down.",
      },
      {
        q: "Why is my belly still big months after giving birth?",
        a: "Often because of a mix of fat, stretched skin and abdominal muscles that have not closed again. Lying down and lifting your head can show a ridge in the middle if the muscles are apart. See a doctor or physiotherapist before starting hard core exercises or booking a treatment.",
      },
      {
        q: "How long after fat freezing will I see a change in my belly?",
        a: "Any change builds over several weeks as the body clears the treated cells, and it is usually assessed about two months after the session. The area may look swollen at first.",
      },
    ],
  },
  {
    // kt186. Sources opened for this page: Healthline (love handles: causes; exercises),
    // WebMD, Cleveland Clinic (fat freezing), FDA (body contouring), NHS (lumps, lipoma, kidney
    // infection, Cushing's syndrome), Malaysian CPG Management of Obesity 2023 (waist limits),
    // and this site's own fat-freezing and microwave-contouring data. Published
    // 1 January 2027; doctor review pending.
    slug: "love-handles",
    image: "https://cdn.kaiteki.my/blog/love-handles/love-handles-cover.png",
    imageAlt:
      "Line illustration of a woman lifting the side of her T-shirt and pinching the soft fold at her waist, shaded pink",
    title: "Love handles: what they are, why they stay and what can reduce them",
    seoTitle: "Love Handles: Causes and How to Reduce Them | Kaiteki",
    description:
      "Love handles are soft fat just above the hip bones. Tell them from loose skin or posture, see what exercise can do, and when a device or a doctor makes sense.",
    category: "Weight & Wellness",
    author: "",
    authorName: "Kaiteki Skin Aesthetic Clinic",
    reviewPending: true,
    publishedAt: "2027-01-01",
    readingMinutes: 6,
    leadAnswer:
      "Love handles are soft fat at the sides of the waist, above the hip bones. Genes and hormones decide where fat sits, so this fat often shrinks late as weight comes down. If your weight is steady and you can pinch the fold, fat freezing or microwave contouring may reduce it. Loose skin needs a different answer. Results vary.",
    concerns: ["body-slimming"],
    treatments: ["fat-freezing", "microwave-contouring"],
    technology: ["coolsculpting", "cooltech", "onda-coolwaves"],
    related: ["tips-to-reduce-belly-fat-without-surgery", "fat-freezing-aftercare", "onda-coolwave-vs-coolsculpting-fat-cellulite"],
    faqs: [
      {
        q: "What does \"love handles\" mean?",
        a: "It is the everyday name for the soft fat at the sides of the waist. It is not a medical term or a diagnosis. Doctors usually call the area the flanks.",
      },
      {
        q: "Do love handles go away when you lose weight?",
        a: "They often get smaller, but the sides can be among the last places to change, and you cannot choose the order. If a fold you can pinch is still there after your weight has been steady for some months, a doctor can check whether it suits treatment.",
      },
      {
        q: "Are love handles and hip dips the same thing?",
        a: "No. Love handles bulge outwards above the hip bones and are made of fat. Hip dips curve inwards below the hip bones and come mostly from the shape of your bones and muscles, so reducing fat does not fill them.",
      },
      {
        q: "Why is one love handle bigger than the other?",
        a: "A small difference is normal and can come from posture, the way you carry a bag or how you are built. See a doctor if the difference is new, is growing or feels like a separate lump.",
      },
      {
        q: "Can love handles come back after fat freezing?",
        a: "Yes. The fat cells that remain can still grow, so the sides can fill out again if you gain weight. A steady weight matters as much after treatment as before it.",
      },
    ],
  },
  {
    // kt145 · Cellulite. Published 1 January 2027; doctor review pending (clinic byline, no
    // reviewer). Once a doctor has read it, set reviewedBy and drop reviewPending. Sources:
    // DermNet, cellulite; AAD, cellulite treatments; Cleveland Clinic, cellulite; FDA,
    // non-invasive body contouring.
    slug: "cellulite",
    image: "https://cdn.kaiteki.my/blog/cellulite/cellulite-cover.png",
    imageAlt:
      "Line illustration of a woman seen from behind in sports shorts, with the backs of her thighs shaded pink",
    title: "Cellulite: what causes the dimples and what treatment can change",
    seoTitle: "Cellulite Treatment Malaysia: What It Can Change | Kaiteki",
    description:
      "What causes cellulite, how to tell it from loose skin or fat, and what each cellulite treatment in Malaysia can and cannot change on thighs and buttocks.",
    category: "Weight & Wellness",
    author: "",
    authorName: "Kaiteki Skin Aesthetic Clinic",
    reviewPending: true,
    publishedAt: "2027-01-01",
    readingMinutes: 5,
    leadAnswer:
      "Cellulite is caused by fibrous bands pulling the skin down while fat pushes up between them. No treatment removes it. Heat-based treatments such as microwave contouring may make dimples less noticeable over a course, building muscle helps the area look smoother, and fat freezing does not treat it. Results vary between individuals.",
    concerns: ["body-slimming"],
    treatments: ["microwave-contouring", "fat-freezing"],
    technology: ["onda-coolwaves"],
    related: ["onda-coolwave-vs-coolsculpting-fat-cellulite", "tips-to-reduce-belly-fat-without-surgery", "fat-freezing-aftercare"],
    faqs: [
      {
        q: "Can cellulite be removed completely?",
        a: "No. Treatment can make dimples less noticeable for a time, but the bands that cause them are part of how the skin is built. Be careful with anyone who promises otherwise.",
      },
      {
        q: "Why do I have cellulite when I am slim?",
        a: "Because it comes from the way bands, fat and skin are arranged, which is mostly set by genes, sex and hormones. Slim women have fat under the skin too, and the same bands hold it in place.",
      },
      {
        q: "Does losing weight get rid of cellulite?",
        a: "It can make it less obvious if extra weight was adding to the bulges. If the skin becomes loose, dimples can look clearer. Losing weight slowly and building muscle at the same time may help the area look smoother.",
      },
      {
        q: "Does fat freezing treat cellulite?",
        a: "No. Fat freezing reduces a pocket of fat that an applicator can hold. It does not act on the bands or the skin. For the look of cellulite, Kaiteki's doctors may discuss microwave contouring or radiofrequency.",
      },
      {
        q: "Is cellulite the same as cellulitis?",
        a: "No. Cellulite is harmless dimpling. Cellulitis is a bacterial infection that makes the skin hot, swollen and painful, and it needs medical care the same day.",
      },
    ],
  },
  {
    // kt140 · Facial volume loss after fast weight loss. Information only: no dose, price or
    // offer, and no message that names a medicine. Published 1 January 2027; doctor review
    // pending (clinic byline, no reviewer). Once a doctor has read it, set reviewedBy and drop
    // reviewPending. Sources: Cleveland Clinic, Ozempic face; FDA, dermal fillers; NHS,
    // tirzepatide; Mounjaro patient leaflet.
    slug: "mounjaro-face",
    image: "https://cdn.kaiteki.my/blog/mounjaro-face/mounjaro-face-cover.png",
    imageAlt:
      "Line illustration of a woman with slim cheeks touching her face, with the temple and the hollow below the cheekbone shaded pink",
    title: "\"Mounjaro face\": why fast weight loss hollows the face, and what helps",
    seoTitle: "Mounjaro Face: Why It Happens and What Helps | Kaiteki",
    description:
      "Mounjaro face means hollow cheeks and looser skin after fast weight loss. Why it happens, how to lower the chance, and which treatments suit hollows or laxity.",
    category: "Weight & Wellness",
    author: "",
    authorName: "Kaiteki Skin Aesthetic Clinic",
    reviewPending: true,
    hideBooking: true,
    publishedAt: "2027-01-01",
    readingMinutes: 5,
    leadAnswer:
      "\"Mounjaro face\" means hollow cheeks, sunken eyes and looser skin after losing weight quickly. It comes from losing facial fat, not from the medicine acting on the face. Slower weight loss, enough protein and strength training lower the chance. Once weight is steady, fillers, bio-stimulators or skin tightening may help, depending on the cause.",
    concerns: ["aging", "face-contouring"],
    treatments: ["dermal-fillers", "bio-stimulator", "skin-booster", "hifu", "radiofrequency"],
    technology: ["sculptra", "radiesse"],
    related: ["sculptra-vs-radiesse", "nasolabial-folds"],
    faqs: [
      {
        q: "Does Mounjaro face go away?",
        a: "Not fully by itself if you keep the weight off, because the fat is gone. Skin may tighten a little over several months. If you regain weight, the face usually fills out again.",
      },
      {
        q: "Does everyone who loses weight on Mounjaro get a hollow face?",
        a: "No. It is more likely if you lose weight fast, lose a lot, are older, or had a slim face to begin with. The same change can follow any fast weight loss.",
      },
      {
        q: "Should I stop my weight-loss medicine because of my face?",
        a: "Do not change or stop it without talking to the doctor who prescribed it. Facial change is not harmful, and there may be ways to slow the rate of loss safely. Severe stomach pain that does not go away is different: stop the medicine and get urgent help.",
      },
      {
        q: "Is filler or a bio-stimulator better for a hollow face?",
        a: "It depends on the area. Filler adds volume at once where there is a clear hollow, and some fillers can be dissolved. A bio-stimulator builds support slowly over a wider area and cannot be dissolved. A doctor may suggest one, both or neither.",
      },
      {
        q: "How long should my weight be steady before treatment?",
        a: "A few months is a common rule, so the plan matches the face you will keep. Your doctor may look at you sooner and advise waiting.",
      },
    ],
  },
  {
    // kt142 · Male pattern hair loss, by stage. Medicines are described with their side
    // effects, never recommended. Published 1 January 2027; doctor review pending (clinic
    // byline, no reviewer). Once a doctor has read it, set reviewedBy and drop reviewPending.
    // Sources: DermNet, male pattern hair loss; NHS, hair loss; AAD, male pattern hair loss;
    // MHRA Drug Safety Update on finasteride, April 2024; MedlinePlus, androgenetic alopecia.
    slug: "male-pattern-hair-loss",
    image: "https://cdn.kaiteki.my/blog/male-pattern-hair-loss/male-pattern-hair-loss-cover.png",
    imageAlt:
      "Line illustration of a man with his head tilted forward, with the receding temples and the crown shaded pink",
    title: "Male pattern hair loss: the stages, the causes, and what a clinic can and can’t do",
    seoTitle: "Male Pattern Hair Loss: Stages, Causes, Options | Kaiteki",
    description:
      "Receding temples or a thin crown? How to recognise male pattern hair loss, what causes it, the stages, and what a clinic can and cannot do at each one.",
    category: "Skin Concerns",
    author: "",
    authorName: "Kaiteki Skin Aesthetic Clinic",
    reviewPending: true,
    publishedAt: "2027-01-01",
    readingMinutes: 6,
    leadAnswer:
      "Male pattern hair loss is inherited thinning that begins at the temples or crown while the back and sides stay thick. It is driven by genes and the hormone DHT. It cannot be cured. Medicines may slow it while you take them, clinic treatments are only an addition, and a transplant moves hair to bare areas.",
    concerns: ["hair-loss"],
    treatments: ["exosome-therapy"],
    related: ["hair-loss-which-doctor", "hair-loss-treatment-malaysia-options-how-to-choose"],
    faqs: [
      {
        q: "At what age does male pattern hair loss start?",
        a: "Any time after puberty. Some men notice the temples moving in their early twenties, others not until their fifties. Starting young often means it will go further, but the speed varies a lot.",
      },
      {
        q: "Can male pattern hair loss be reversed?",
        a: "Not fully. Hairs that have become fine may thicken with medicine in some men, and what is there may be kept for longer. Skin that has been smooth for years does not regrow hair without surgery.",
      },
      {
        q: "Does wearing a cap or helmet cause baldness?",
        a: "No. The follicle is under the skin and does not need air from outside. Very tight headwear or hairstyles that pull for years can cause a different kind of loss called traction alopecia.",
      },
      {
        q: "Does male pattern baldness come from the mother’s side?",
        a: "It can come from either side, or both. Several genes are involved, so you cannot predict it from one grandfather.",
      },
      {
        q: "Will shampoo stop male pattern hair loss?",
        a: "No shampoo stops it. Washing removes hairs that were already about to fall. A medicated shampoo is useful if you also have dandruff or an itchy scalp.",
      },
    ],
  },
  {
    // kt141 · Hair loss: who to see first. Published 1 January 2027; doctor review pending
    // (clinic byline, no reviewer). Once a doctor has read it, set reviewedBy and drop
    // reviewPending. Sources: NHS, hair loss; AAD, hair loss causes and diagnosis; DermNet,
    // telogen effluvium; Cleveland Clinic, hair loss; MMC and National Specialist Register.
    slug: "hair-loss-which-doctor",
    image: "https://cdn.kaiteki.my/blog/hair-loss-which-doctor/hair-loss-which-doctor-cover.png",
    imageAlt:
      "Line illustration of a woman bowing her head and parting her hair with both hands, with the widened centre parting shaded pink",
    title: "Hair loss: GP, dermatologist or aesthetic doctor? Who to see first",
    seoTitle: "Dermatologist or GP for Hair Loss? Who to See | Kaiteki",
    description:
      "Should you see a GP, a dermatologist or an aesthetic doctor for hair loss in Malaysia? What each can do, which signs need a specialist, and how to check one.",
    category: "Skin Concerns",
    author: "",
    authorName: "Kaiteki Skin Aesthetic Clinic",
    reviewPending: true,
    publishedAt: "2027-01-01",
    readingMinutes: 5,
    leadAnswer:
      "See a GP first for most hair loss: they can examine you and order blood tests for iron and thyroid problems. See a dermatologist for bald patches, a sore or scaly scalp, or smooth shiny areas. An aesthetic doctor can advise once pattern thinning is confirmed. Kaiteki’s doctors are aesthetic doctors, not dermatologists.",
    concerns: ["hair-loss"],
    treatments: ["exosome-therapy"],
    related: ["male-pattern-hair-loss", "hair-loss-treatment-malaysia-options-how-to-choose"],
    faqs: [
      {
        q: "Do I need a referral to see a dermatologist for hair loss in Malaysia?",
        a: "For a government hospital, usually yes, from a Klinik Kesihatan or GP. In private care you can normally book directly. A letter and recent blood results help either way.",
      },
      {
        q: "Which blood tests are done for hair loss?",
        a: "It depends on your history. Common ones are iron stores (ferritin), a full blood count and thyroid function. Hormone tests may be added for women with irregular periods, acne or extra facial hair.",
      },
      {
        q: "Is a trichologist a doctor?",
        a: "Not by that title alone. A trichologist studies hair and scalp care but is not a medical doctor unless they also hold a medical degree and are registered with the Malaysian Medical Council.",
      },
      {
        q: "How long should I wait before seeing someone about shedding?",
        a: "If it is heavy, sudden or you feel unwell, do not wait. Shedding after childbirth, illness or stress often settles within six months. See a GP if it goes on longer.",
      },
      {
        q: "Are Kaiteki’s doctors dermatologists?",
        a: "No. They are registered doctors who practise aesthetic medicine. If your scalp needs a dermatologist, we will tell you to see one.",
      },
    ],
  },
  {
    // kt143 · Tear trough filler: who suits it, risks, alternatives. Published 1 January 2027;
    // doctor review pending (clinic byline, no reviewer). Once a doctor has read it, set
    // reviewedBy and drop reviewPending. Sources: FDA, dermal fillers and the under-eye
    // approvals of 2021 and 2023; American Academy of Ophthalmology, tear trough deformities;
    // PMC7583139; Cleveland Clinic, dermal fillers.
    slug: "tear-trough-filler",
    image: "https://cdn.kaiteki.my/blog/tear-trough-filler/tear-trough-filler-cover.png",
    imageAlt:
      "Line illustration of a woman in three-quarter view with the groove from the inner corner of each eye towards the cheek shaded pink",
    title: "Tear trough filler: who suits it, the risks, and what to consider instead",
    seoTitle: "Tear Trough Filler: Who It Suits and the Risks | Kaiteki",
    description:
      "Tear trough filler suits a true hollow with firm skin, not bags or dark pigment. Who should avoid it, the risks including sight loss, and the alternatives.",
    category: "Device & Injectables",
    author: "",
    authorName: "Kaiteki Skin Aesthetic Clinic",
    reviewPending: true,
    publishedAt: "2027-01-01",
    readingMinutes: 5,
    leadAnswer:
      "Tear trough filler suits people with a true hollow under the eye, firm skin and little puffiness. It does not treat eye bags, pigment or loose skin, and it can make puffy eyes worse. Bruising and swelling are common. Rarely, filler blocks a blood vessel and can damage skin or sight, which is an emergency.",
    concerns: ["dark-eye-circles"],
    treatments: ["dermal-fillers", "skin-booster", "panda-eye-treatment"],
    technology: ["restylane", "belotero", "deusaderm"],
    related: ["eye-bags", "nasolabial-folds", "darkening-after-laser"],
    faqs: [
      {
        q: "How long does tear trough filler last?",
        a: "It varies a great deal. In some people it fades within a year or so, in others it is still there much later. That is why the doctor checks what is left before adding more.",
      },
      {
        q: "Can tear trough filler make eye bags worse?",
        a: "Yes. The gel attracts water, so the area can look puffier, sometimes weeks or months later. This is more likely if your eyelids already swell in the morning. Hyaluronic acid filler can be dissolved if that happens.",
      },
      {
        q: "Does under-eye filler get rid of dark circles?",
        a: "Only the part that is a shadow from a hollow. Brown pigment and visible blood vessels stay the same, and may look clearer once the shadow has gone.",
      },
      {
        q: "Can under-eye filler cause blindness?",
        a: "It is very rare, but it has been reported with filler in many parts of the face. Any change in vision during or after treatment is an emergency. If you are still at the clinic, tell the doctor at once. If you have left, go to a hospital emergency department at once.",
      },
      {
        q: "How old should I be for tear trough filler?",
        a: "It is for adults only. After that, anatomy matters more than age. Some people have an inherited hollow in their twenties. Later in life, loose skin and bags are more common, and filler suits fewer people.",
      },
    ],
  },
  {
    // kt149 · Keloid scars, rewritten under the same slug. The table is general, not a list of
    // what the clinic offers. Published 1 January 2027; doctor review pending (clinic byline,
    // no reviewer). Once a doctor has read it, set reviewedBy and drop reviewPending. Sources:
    // DermNet, keloid and hypertrophic scar; NHS, keloid scars; AAD, keloid scars; Mayo
    // Clinic, keloid scar.
    slug: "keloid-scar-treatment-malaysia",
    image: "https://cdn.kaiteki.my/blog/keloid-scar-treatment-malaysia/keloid-scar-cover.png",
    imageAlt:
      "Line illustration of a man looking down at a raised scar on his shoulder, with the area around it shaded pink",
    title: "Keloid treatment in Malaysia: why keloids come back and what helps",
    seoTitle: "Keloid Treatment in Malaysia: Options & Limits | Kaiteki",
    description:
      "Why keloid scars grow back, how to tell one from a raised scar, and what injections, silicone, freezing, laser and surgery can and cannot do in Malaysia.",
    category: "Skin Concerns",
    author: "",
    authorName: "Kaiteki Skin Aesthetic Clinic",
    reviewPending: true,
    publishedAt: "2025-01-28",
    updatedAt: "2027-01-01",
    readingMinutes: 5,
    leadAnswer:
      "Keloids come back because the tendency is in the skin, so a new wound, even from surgery, can start another. Keloid treatment can flatten a keloid and calm the itch, but cannot promise it will not return. Steroid injections are often tried first, with silicone or pressure. Have a small, new keloid looked at early.",
    concerns: ["acne-scars", "skin-tags-moles"],
    related: ["ice-pick-scars", "cystic-acne", "best-laser-for-acne-scars"],
    legacyPath: "/keloid-scar-treatment-malaysia/",
    faqs: [
      {
        q: "Can a keloid be removed permanently?",
        a: "No treatment can guarantee that. Many keloids can be made flatter and less itchy, and some stay that way for years, but any of them can grow again. Follow-up matters as much as the first treatment.",
      },
      {
        q: "What happens if I leave a keloid alone?",
        a: "A confirmed keloid is not dangerous. It may keep growing for months or years, then stop. Some stay itchy or sore, and a large one over a joint can make movement stiff. An early check gives you more options.",
      },
      {
        q: "Are keloid injections painful?",
        a: "They can hurt, because the scar is dense. Numbing or cooling can be used first. Several injections some weeks apart are usual.",
      },
      {
        q: "Can I get my ears pierced again if I have had a keloid?",
        a: "It is better not to. Anyone who has had one keloid is more likely to form another, and earlobes are a common place for it.",
      },
      {
        q: "Is a keloid cancer?",
        a: "No. But a few skin growths can look like one. Have it checked if it bleeds, breaks down, grows fast or came without any injury.",
      },
    ],
  },
  {
    // kt148 · Botulinum toxin by area. No dose, units, price or brand name. Published 1
    // January 2027; doctor review pending (clinic byline, no reviewer). Once a doctor has read
    // it, set reviewedBy and drop reviewPending. Sources: FDA label for cosmetic
    // onabotulinumtoxinA, 2024; DermNet, botulinum toxin; Cleveland Clinic, botulinum toxin
    // injections.
    slug: "botulinum-toxin-by-area",
    image: "https://cdn.kaiteki.my/blog/botulinum-toxin-by-area/upper-face-lines-cover.png",
    imageAlt:
      "Line illustration of a woman with lines across her forehead. The forehead, the space between the brows and the outer corners of the eyes are shaded pink",
    title: "Botulinum toxin by area: forehead, frown lines, crow’s feet and brow",
    seoTitle: "Crow’s Feet, Forehead & Frown Lines: Toxin Guide | Kaiteki",
    description:
      "How botulinum toxin is planned for crow’s feet, forehead lines, frown lines and brow shape: the muscle behind each, what can go wrong, and when it won’t help.",
    category: "Device & Injectables",
    author: "",
    authorName: "Kaiteki Skin Aesthetic Clinic",
    reviewPending: true,
    publishedAt: "2027-01-01",
    readingMinutes: 5,
    leadAnswer:
      "On the upper face, botulinum toxin is used for forehead lines, frown lines between the brows and crow’s feet. It relaxes the muscle behind each, so it suits lines that appear with movement. Doctors plan the areas together, because relaxing the forehead alone can make the brows feel heavy. It is a prescription medicine.",
    concerns: ["fine-lines-wrinkles"],
    treatments: ["botulinum-toxin", "dermal-fillers", "skin-booster"],
    related: ["masseter-toxin", "nasolabial-folds"],
    faqs: [
      {
        q: "Can I treat only my crow’s feet?",
        a: "Often, yes. That muscle works fairly separately from the forehead. The doctor checks how you smile first, because treating too low on the cheek can change your smile.",
      },
      {
        q: "Will my eyebrows drop after forehead treatment?",
        a: "They can feel heavy for a while if the forehead muscle is relaxed too much, or if your brows were low to begin with. It wears off over weeks. Planning the forehead and frown area together lowers the chance.",
      },
      {
        q: "Do the lines get worse if I stop?",
        a: "No. Movement comes back and the lines return to how they would have been. You have not made them deeper by treating them.",
      },
      {
        q: "How often can the upper face be treated?",
        a: "Not more often than about every three months, and many people leave it longer. Your doctor decides after seeing how much movement has returned.",
      },
      {
        q: "What is the difference between botulinum toxin and filler for lines?",
        a: "Botulinum toxin relaxes a muscle, so it suits lines that appear when you move. Filler is a gel that adds volume, so it suits hollows and folds. They carry different risks.",
      },
    ],
  },
  {
    // kt152 · Titanium lifting, general information (`informationOnly`: no booking block). Published
    // 2 January 2027; doctor review pending (clinic byline, no reviewer). Once a doctor has read it,
    // set reviewedBy and drop reviewPending.
    // The clinic offers the treatment. Its machine, branches and session plan are not confirmed, so
    // the copy does not state them, and does not say the named device is the one used here.
    // Search Console, 3 to 30 Dec 2026: 49 clicks, 5,784 impressions, position 7.7; "titanium
    // lifting" 4,043 at 9. Ubersuggest has no volume.
    // Sources opened 2 Jan 2027: US FDA 510(k) summaries K222064 and K230371 (Soprano Titanium:
    // hair reduction, benign vascular lesions, topical heating; no lifting or firming use).
    // Session range 3 to 6, two to four weeks apart: published by clinics in Seoul and Malaysia.
    slug: "alma-titanium-lifting",
    title: "Titanium lifting: how it works, the risks and what to ask first",
    seoTitle: "Titanium Lifting: How It Works, Sessions, Risks | Kaiteki",
    description:
      "Titanium lifting is a laser method for mild looseness of the cheeks and jaw. How it works, the sessions clinics often suggest, the risks and what to ask first.",
    category: "Treatments Explained",
    author: "",
    authorName: "Kaiteki Skin Aesthetic Clinic",
    reviewPending: true,
    informationOnly: true,
    publishedAt: "2026-07-04",
    updatedAt: "2027-01-02",
    readingMinutes: 5,
    leadAnswer:
      "As usually described, titanium lifting warms the skin with a three-wavelength laser (755, 810 and 1064 nm), aiming to firm mild looseness of the cheeks and jawline. Such lasers were designed for hair removal. Clinics often describe three to six sessions, two to four weeks apart. It does not replace a facelift, and it can thin facial hair. Results vary.",
    concerns: ["face-lifting", "aging", "face-contouring"],
    treatments: ["hifu", "ultherapy", "radiofrequency"],
    related: ["ultherapy-vs-hifu-difference-which-suits-you", "lifting-facial-vs-hifu-vs-rf", "onda-face-vs-ultherapy"],
    legacyPath: "/alma-titanium-lifting-is-this-non-surgical-facelift-worth-it/",
    faqs: [
      {
        q: "How long does titanium lifting last?",
        a: "It varies, and it is not permanent. Clinics usually speak of months, because skin keeps ageing. Some suggest single upkeep sessions after the first course.",
      },
      {
        q: "Is titanium lifting good for sagging jowls?",
        a: "For early, mild jowls it may help. For heavy jowls or a lot of loose skin it is unlikely to be enough, and other options, including surgery, are worth asking a doctor about.",
      },
      {
        q: "Is titanium lifting safe for Asian skin?",
        a: "It can be used on Asian skin with careful settings and cooling. The main concern is darkening, which is more likely if you are tanned or have melasma. A tan means waiting, and melasma may mean a different treatment.",
      },
      {
        q: "Is titanium lifting the same as HIFU?",
        a: "No. Titanium lifting uses laser light and heats the skin and the layer just below. HIFU uses focused ultrasound at deeper points. They feel different and are planned differently.",
      },
      {
        q: "Can men with beards have titanium lifting?",
        a: "Yes, but the laser can thin or remove hair where it passes. Tell the doctor if you want to keep your beard, so the area is avoided or another treatment is chosen.",
      },
    ],
  },
  {
    // kt144 · Nose filler vs nose thread lift. Published 2 January 2027; doctor review pending
    // (clinic byline, no reviewer). Once a doctor has read it, set reviewedBy and drop reviewPending.
    // EN "nose filler" 260/8, "fillers nose" 260/11. 中文 线雕隆鼻, 玻尿酸隆鼻 unmeasured. BM filler
    // hidung 90/14; "hidung mancung" 1,600/20 is named once. Ubersuggest MY, 1 Jan 2027.
    // Takes back the intent of the retired rhinoplasty-vs-nose-thread-lift post (301 to
    // /treatments/nose-thread-lift stays as it is).
    // The copy names no product, thread brand, branch or doctor, and does not say what is kept
    // in the treatment room: readers are told to ask.
    // Sources opened: FDA "Dermal fillers" (not approved for, and advised against in, the nose;
    // when to seek help), again 2 Jan 2027; "Nonsurgical rhinoplasty" (PMC10541163);
    // "Presentation patterns and surgical management of the complications of thread rhinoplasty"
    // (PMC9441499); AAO EyeNet on filler and sight. Site facts: content/data/treatments.ts
    // (nose-thread-lift: PDO, 15-30 min, bridge and tip; dermal-fillers: nose bridge, 15-30 min).
    slug: "nose-filler-vs-nose-thread-lift",
    image: "https://cdn.kaiteki.my/blog/nose-filler-vs-nose-thread-lift/nose-bridge-and-tip-cover.png",
    imageAlt:
      "Line illustration of a woman in profile with the bridge of her nose and the tip shaded pink as two separate areas",
    title: "Nose filler vs nose thread lift: which one suits your nose, and when neither does",
    seoTitle: "Nose Filler vs Nose Thread Lift: Which Suits You? | Kaiteki",
    description:
      "Nose filler or nose thread lift? What each can change on the bridge and tip, which can be undone, the risks to skin and sight, and when neither suits your nose.",
    category: "Device & Injectables",
    author: "",
    authorName: "Kaiteki Skin Aesthetic Clinic",
    reviewPending: true,
    publishedAt: "2027-01-02",
    readingMinutes: 5,
    leadAnswer:
      "Nose filler suits a low bridge or small dip, and may be dissolved if it is hyaluronic acid. A nose thread lift can also support the tip, but threads cannot be dissolved and can get infected or come through the skin. Neither makes a nose smaller or narrower. Filler carries a rare but serious risk to skin and sight.",
    concerns: ["face-contouring"],
    treatments: ["nose-thread-lift", "dermal-fillers"],
    related: ["tear-trough-filler", "chin-filler-before-and-after"],
    faqs: [
      {
        q: "Which lasts longer, nose filler or a nose thread lift?",
        a: "Neither is permanent, and both vary a great deal between people, so be careful with anyone who promises a number of months. Threads are usually absorbed over months, sometimes longer, and the change fades too.",
      },
      {
        q: "Can filler or threads make my nose smaller?",
        a: "No. Both add material. A straighter line can make a nose look neater from the side, but it is not smaller. Only surgery reduces a nose.",
      },
      {
        q: "Is nose filler more dangerous than filler elsewhere?",
        a: "The nose is one of the higher-risk areas, because its blood vessels are small and connect with those of the eye. The risk is rare but serious, so ask how the clinic handles a blocked vessel.",
      },
      {
        q: "Can I wear glasses after nose filler or threads?",
        a: "Heavy glasses can press on the bridge while it settles. Ask your doctor how long to avoid them, and think about contact lenses or a light frame.",
      },
      {
        q: "Can I have a thread lift if I have had nose filler?",
        a: "Possibly, after the doctor has checked what is left. Filler may need to be dissolved first. Always say what was used and when.",
      },
    ],
  },
  {
    // kt151 · Profhilo, rewritten under the same slug. Structura stock is not confirmed, so
    // the copy says to ask. Published 1 January 2027; doctor review pending (clinic byline, no
    // reviewer). Once a doctor has read it, set reviewedBy and drop reviewPending. Sources:
    // Profhilo patient leaflet; PMC10801275 (Structura); PMID 39028477; FDA, dermal fillers.
    slug: "profhilo",
    title: "Profhilo: what to expect week by week, and how Structura differs",
    seoTitle: "Profhilo: What to Expect, Structura and Risks | Kaiteki",
    description:
      "What Profhilo does for dry or slightly loose skin, what to expect from day one to month three, how Profhilo Structura differs, the risks, and who it suits.",
    category: "Device & Injectables",
    author: "",
    authorName: "Kaiteki Skin Aesthetic Clinic",
    reviewPending: true,
    publishedAt: "2024-02-01",
    updatedAt: "2027-01-01",
    readingMinutes: 4,
    leadAnswer:
      "Profhilo is an injectable hyaluronic acid that spreads through the skin and is used for dry or slightly loose skin. Small bumps settle in about a day, a second visit follows at around a month, and any change is judged at two to three months. It does not fill hollows or lift jowls. Results vary between individuals.",
    concerns: ["fine-lines-wrinkles", "aging"],
    treatments: ["skin-booster"],
    technology: ["profhilo"],
    related: ["profhilo-vs-rejuran", "juvelook-vs-profhilo", "plinest-vs-profhilo"],
    legacyPath: "/profhilo/",
    faqs: [
      {
        q: "Is Profhilo a filler?",
        a: "Not in the usual sense. Both are hyaluronic acid, but filler is a gel that holds its shape to add volume. Profhilo spreads out and is used for skin quality.",
      },
      {
        q: "Does Profhilo hurt?",
        a: "Most people feel a sting at each point, with about five on each side. A numbing cream can be used first. Tenderness usually passes within a day or two.",
      },
      {
        q: "Can I go to work after Profhilo?",
        a: "Usually, if you do not mind small bumps and a possible bruise for a day or so. Avoid heavy exercise, saunas and rubbing your face for the time your doctor advises.",
      },
      {
        q: "What is Profhilo Structura used for?",
        a: "For early loss of support at the side of the face, in front of the ear. It is more concentrated than Profhilo and is placed deeper. It is not for deep hollows or a lot of loose skin.",
      },
      {
        q: "Can I have Profhilo if I already have filler?",
        a: "Often, but the doctor needs to know where the filler is, what it was and when it was placed. The two are usually planned for different areas or different days.",
      },
    ],
  },
  {
    // kt154 · Tiny bumps on the face, rewritten under the same slug. Published 1 January 2027;
    // doctor review pending (clinic byline, no reviewer). Once a doctor has read it, set
    // reviewedBy and drop reviewPending. Sources: DermNet on milium, syringoma, malassezia
    // folliculitis, sebaceous hyperplasia, seborrhoeic keratosis, comedonal acne,
    // periorificial dermatitis, miliaria, viral wart, keratosis pilaris and basal cell
    // carcinoma; NHS, heat rash.
    slug: "skin-bumps",
    title: "Tiny bumps on your face that aren’t pimples: which one is it?",
    seoTitle: "Tiny Bumps on Face: Which Bump Is It? Guide | Kaiteki",
    description:
      "Tiny bumps on your face that aren’t pimples? Match them by place, feel and itch: blocked pores, milia, yeast, heat rash, warts, and when to see a doctor.",
    category: "Skin Concerns",
    author: "",
    authorName: "Kaiteki Skin Aesthetic Clinic",
    reviewPending: true,
    publishedAt: "2023-07-09",
    updatedAt: "2027-01-01",
    readingMinutes: 5,
    leadAnswer:
      "Tiny bumps on the face are most often blocked pores, milia, heat rash or yeast folliculitis. Hard white dots around the eyes suggest milia. Even-sized itchy bumps on the forehead suggest yeast. Rough outer cheeks suggest keratosis pilaris. See a doctor for any single bump that grows, bleeds, looks pearly or will not heal.",
    concerns: ["acne", "skin-tags-moles"],
    related: ["milia-seeds", "cystic-acne", "dull-skin"],
    legacyPath: "/skin-bumps/",
    faqs: [
      {
        q: "Why do I suddenly have tiny bumps all over my face?",
        a: "A sudden crop usually follows something: heat and sweat, a new product, a mask, antibiotics, or a steroid cream. Go back to a plain routine and see a doctor if it is spreading, itchy or not settling in a couple of weeks.",
      },
      {
        q: "What does fungal acne look like?",
        a: "Many small bumps of nearly the same size, often itchy, on the forehead, hairline, chest or back, with few or no blackheads. It is a yeast overgrowth in hair follicles, and it needs antifungal treatment, not acne cream.",
      },
      {
        q: "Can I squeeze tiny bumps on my face?",
        a: "It is better not to. Most have nothing to release, and squeezing can cause infection, a scar or a dark mark that lasts for months.",
      },
      {
        q: "Do tiny bumps on the face go away by themselves?",
        a: "Some do. Heat rash clears in days once you cool down, and milia may go over weeks to months. Syringomas, warts and enlarged oil glands tend to stay, although warts can clear with time.",
      },
      {
        q: "Can a tiny bump on the face be skin cancer?",
        a: "Rarely, but yes. Watch for a single bump that is pearly, grows, bleeds easily or has a sore that will not heal, and have it examined soon.",
      },
    ],
  },
  {
    // kt150 · Mounjaro, information only, rewritten under the same slug. No dose, price,
    // comparison or offer. Published 1 January 2027; doctor review pending (clinic byline, no
    // reviewer). Once a doctor has read it, set reviewedBy and drop reviewPending. Sources:
    // NHS, tirzepatide; US label, 2025; MedlinePlus, tirzepatide, December 2026; NPRA alert on
    // acute pancreatitis, July 2026; NICE TA1026 guides; Malaysian patient leaflet, July 2026.
    slug: "mounjaro",
    title: "Mounjaro: what it is, who should not use it, and side effects",
    seoTitle: "Mounjaro in Malaysia: Use, Risks, Who Decides | Kaiteki",
    description:
      "Plain facts on Mounjaro (tirzepatide) in Malaysia: how the prescription medicine works, who decides, who should not use it, side effects and emergency signs.",
    category: "Weight & Wellness",
    author: "",
    authorName: "Kaiteki Skin Aesthetic Clinic",
    reviewPending: true,
    hideBooking: true,
    publishedAt: "2025-10-19",
    updatedAt: "2027-01-01",
    readingMinutes: 5,
    leadAnswer:
      "Mounjaro is the brand name of tirzepatide, a weekly injection that needs a doctor’s prescription. It is used for type 2 diabetes and, in some adults, for weight management with changes to food and activity. It does not suit everyone. Stomach side effects are common, and severe stomach pain or sudden sight loss needs hospital care.",
    related: ["mounjaro-face", "tips-to-reduce-belly-fat-without-surgery", "cellulite"],
    legacyPath: "/mounjaro/",
    faqs: [
      {
        q: "Is Mounjaro registered in Malaysia?",
        a: "Yes. It is a prescription medicine, so a registered doctor has to assess you first. You can check any product’s MAL number on the NPRA website.",
      },
      {
        q: "Is Mounjaro the same as insulin?",
        a: "No. Both are injected under the skin, but tirzepatide acts on gut-hormone receptors. People who use insulin or some diabetes tablets with it have a higher chance of low blood sugar, so a doctor may need to adjust those medicines.",
      },
      {
        q: "What is the most serious side effect of Mounjaro?",
        a: "Serious effects are uncommon. They include an inflamed pancreas, gallbladder problems, severe allergy, kidney injury from dehydration and a rare sudden loss of sight. Severe stomach pain, a sudden change in sight or trouble breathing needs emergency care.",
      },
      {
        q: "Can I use Mounjaro if I only want to lose a few kilograms?",
        a: "That alone is not usually a reason to prescribe it. A doctor looks at your weight, your health and the risks. Changes to food, activity or sleep, or no treatment, may be the better answer.",
      },
      {
        q: "Can I take Mounjaro while pregnant or breastfeeding?",
        a: "It is not used in pregnancy, and should be stopped at least one month before you start trying. If you are breastfeeding, ask your doctor first. If you find out you are pregnant while using it, call your doctor straight away.",
      },
    ],
  },
  {
    // kt135 · Rejuran Healer and its versions, rewritten under the same slug. Which versions a
    // branch keeps is not confirmed, so the copy says to ask. Published 1 January 2027; doctor
    // review pending (clinic byline, no reviewer). Once a doctor has read it, set reviewedBy
    // and drop reviewPending. Sources: HB Plus leaflet, December 2024; clinic and distributor
    // guides to the four versions; EyeWiki on polynucleotides.
    slug: "rejuran-healer",
    title: "Rejuran Healer: benefits, the four types and who should avoid it",
    seoTitle: "Rejuran Healer: Benefits and Types (HB, i, S) | Kaiteki",
    description:
      "Rejuran Healer explained: what salmon DNA injections can and cannot do, how Healer, HB, i and S differ, who should avoid them, and what the first days are like.",
    category: "Device & Injectables",
    author: "",
    authorName: "Kaiteki Skin Aesthetic Clinic",
    reviewPending: true,
    publishedAt: "2024-12-23",
    updatedAt: "2027-01-01",
    readingMinutes: 5,
    leadAnswer:
      "Rejuran Healer is a skin booster made of purified salmon DNA (polynucleotides), placed in the skin with tiny injections for fine lines, rough texture and a weak skin barrier. HB adds hyaluronic acid for dryness, i is for thin skin near the eyes, and S is for shallow acne scars. A fish allergy or pregnancy may rule it out.",
    concerns: ["fine-lines-wrinkles", "enlarged-pores", "acne-scars"],
    treatments: ["skin-booster"],
    technology: ["rejuran"],
    related: ["profhilo-vs-rejuran", "plinest-vs-rejuran", "juvelook-vs-rejuran"],
    legacyPath: "/rejuran-healer/",
    faqs: [
      {
        q: "How long does Rejuran Healer last?",
        a: "There is no fixed period. Any change builds over weeks and fades as skin keeps ageing. Many people have a short course and then a top-up every few months, if the doctor thinks it is worthwhile.",
      },
      {
        q: "Is Rejuran Healer painful?",
        a: "It stings, even with numbing cream, because there are many small injections. The under-eye area and upper lip tend to be the most tender. HB contains a local anaesthetic.",
      },
      {
        q: "Can I have Rejuran if I am allergic to seafood?",
        a: "Tell the doctor first. Rejuran comes from salmon, so a fish allergy usually rules it out. A prawn or crab allergy is a different allergy, but the doctor may still advise against it. Do not go ahead until it has been discussed.",
      },
      {
        q: "Is Rejuran good for acne scars?",
        a: "It may soften shallow dips, and Rejuran S is made for that purpose. Deep or narrow scars usually need other treatment, such as subcision or laser, chosen by scar type.",
      },
      {
        q: "Is Rejuran the same as a filler?",
        a: "No. A filler adds volume and can change shape. Rejuran is meant to improve the skin itself and does not fill a hollow.",
      },
    ],
  },
  {
    // kt138 · Accutane (isotretinoin), information only, rewritten under the same slug. No
    // dose, price or offer. Published 1 January 2027; doctor review pending (clinic byline, no
    // reviewer). Once a doctor has read it, set reviewedBy and drop reviewPending. Sources:
    // NPRA alert, 13 October 2023 (who may prescribe); NPRA, 2025; NHS, isotretinoin; DermNet,
    // isotretinoin; UK Roaccutane leaflet.
    slug: "accutane-malaysia",
    title: "Accutane in Malaysia: who can prescribe it, side effects and safety",
    seoTitle: "Accutane Malaysia: Who Can Prescribe It & Risks | Kaiteki",
    description:
      "Accutane (isotretinoin) in Malaysia: what it treats, why only a dermatologist can prescribe it, pregnancy rules, side effects, blood tests and when to get help.",
    category: "Skin Concerns",
    author: "",
    authorName: "Kaiteki Skin Aesthetic Clinic",
    reviewPending: true,
    hideBooking: true,
    publishedAt: "2025-01-12",
    updatedAt: "2027-01-01",
    readingMinutes: 4,
    leadAnswer:
      "Accutane is a brand name for isotretinoin, a prescription capsule for severe acne that other treatments have not controlled. In Malaysia only dermatologists may prescribe it. It must never be taken in pregnancy. Dry lips and skin are very common. Blood tests, mood checks and reliable contraception are part of treatment.",
    concerns: ["acne", "acne-scars"],
    related: ["cystic-acne", "ice-pick-scars", "skin-bumps"],
    legacyPath: "/accutane-malaysia/",
    faqs: [
      {
        q: "Can I buy Accutane in Malaysia without a prescription?",
        a: "No. Isotretinoin is a prescription medicine, and only dermatologists may prescribe it for skin disease. Capsules sold online without a prescription may be fake or unsafe for you.",
      },
      {
        q: "How long does an Accutane course take?",
        a: "Usually several months. The dermatologist decides the length from your skin, side effects and blood tests. Improvement can continue for some weeks after the last capsule.",
      },
      {
        q: "Does acne come back after Accutane?",
        a: "It can. Many people stay clear for a long time, but some need more treatment later. Ask your dermatologist what to use afterwards to keep skin settled.",
      },
      {
        q: "Is Accutane safe for men who want a baby?",
        a: "Current advice is that the amount in semen is too small to harm a baby. Do not share capsules or give blood during treatment and for a month afterwards, and ask your dermatologist if you are worried.",
      },
      {
        q: "Who can prescribe Accutane in Malaysia?",
        a: "For skin disease, only dermatologists on the National Specialist Register, or dermatologists in government health facilities. Look up the specialist's name on the register before you book. A GP can refer you to a government skin clinic.",
      },
    ],
  },
];

/**
 * Page links for legacy posts (docs/15 item 4.3). blog-legacy.ts is generated
 * and moved the posts verbatim with no concern, treatment or technology tags,
 * which left treatment, concern and technology pages with no "Read next" row
 * even where the archive had a post on exactly that subject. Tags are layered
 * on here so a re-run of the migration keeps them. Only metadata changes: the
 * post bodies stay as published. `pnpm check:links` lists the pages that still
 * have no post.
 */
const legacyLinks: Record<string, Pick<Post, "concerns" | "treatments" | "technology">> = {
  "fotona-4d-laser": { treatments: ["fotona-4d"], technology: ["fotona-sp-dynamis"] },
  "fotona-6d-vs-fotona-4d": { treatments: ["fotona-4d"], technology: ["fotona-sp-dynamis"] },
  "face-lifting-treatments": { concerns: ["face-lifting"], treatments: ["fotona-4d", "hifu"] },
  "profhilo-vs-rejuran": { treatments: ["skin-booster"], technology: ["profhilo", "rejuran"] },
  "plinest-vs-rejuran": { treatments: ["skin-booster"], technology: ["plinest", "rejuran"] },
  "juvelook-vs-profhilo": { treatments: ["skin-booster"], technology: ["juvelook", "profhilo"] },
  "rejuran-healer": { technology: ["rejuran"] },
  schwarzy: { concerns: ["body-slimming"], treatments: ["muscle-stimulation"], technology: ["schwarzy"] },
  "alma-hair-removal": { treatments: ["laser-hair-removal"], technology: ["alma"] },
  "diode-laser-hair-removal": { treatments: ["laser-hair-removal"] },
  "laser-hair-removal-vs-ipl-which-is-right-for-you": { treatments: ["laser-hair-removal"] },
  "open-pores-how-to-treat-them": { concerns: ["enlarged-pores"] },
  "tips-to-minimise-enlarged-pores": { concerns: ["enlarged-pores"] },
  "botox-vs-dermal-filler-which-is-right-for-you": {
    concerns: ["fine-lines-wrinkles"],
    treatments: ["botulinum-toxin", "dermal-fillers"],
  },
  "8-facts-about-botox": { concerns: ["fine-lines-wrinkles"], treatments: ["botulinum-toxin"] },
  "birthmark-removal": { concerns: ["birthmark"] },
  "double-eyelid-suture": { treatments: ["double-eyelid"] },
  // kt112 (Nov 2026): ten archive posts held "pico" impressions (GSC Aug-Nov)
  // and none linked to /treatments/pico-laser. A treatment tag gives each one a
  // next-steps link to the treatment page. Treatment tags only: a concern or
  // technology tag would put the post straight onto that page's Read next row,
  // and on the pico page itself five newer authored posts fill all three slots.
  // So the archive wording, which predates the MAB house style, is never
  // surfaced on a signed page.
  "pico-laser-side-effects": { treatments: ["pico-laser"] },
  "picosure-laser": { treatments: ["pico-laser"] },
  "picosure-laser-vs-picolaser-which-is-right-for-you": { treatments: ["pico-laser"] },
  "picosure-vs-picoway": { treatments: ["pico-laser"] },
  "pico-laser-vs-carbon-laser": { treatments: ["pico-laser"] },
  "pico-laser-vs-co2-laser": { treatments: ["pico-laser"] },
  "fotona-laser-vs-pico-laser": { treatments: ["pico-laser"] },
  "fotona-starwalker-pqx-vs-pico-laser": { treatments: ["pico-laser"] },
  "pigmentation-laser-how-many-sessions": { treatments: ["pico-laser"] },
  // kt114: the one archive hair post that is educational only. The PRP,
  // transplant and "hair necessities" posts make outcome claims (docs/02 §8)
  // and stay untagged until they are rewritten.
  "hair-anatomy": { concerns: ["hair-loss"] },
  // 2026-11-28: the two archive Deusaderm posts, both corrected on 2026-11-27
  // (porcine, no unsupported claims) and both about the under-eye use, give
  // /treatments/panda-eye-treatment its Read next row and link back to it.
  deusaderm: { treatments: ["panda-eye-treatment"] },
  "deusaderm-collagen-boosting-injectable": { treatments: ["panda-eye-treatment"] },
};

export const posts: Post[] = [
  ...authored,
  ...legacyPosts.map((p) => (legacyLinks[p.slug] ? { ...p, ...legacyLinks[p.slug] } : p)),
];

/** Display order everywhere — newest first. */
export function postsNewestFirst(): Post[] {
  return [...posts].sort((a, b) => (a.publishedAt < b.publishedAt ? 1 : -1));
}

export function postBySlug(slug: string): Post | undefined {
  return posts.find((p) => p.slug === slug);
}

/** Categories that actually have posts, in the order declared on PostCategory.
 *  Empty archives are never linked — a thin-content and crawl-budget problem. */
const CATEGORY_ORDER: PostCategory[] = [
  "Treatments Explained",
  "Skin Concerns",
  "Device & Injectables",
  "Weight & Wellness",
  "Skincare",
];

export function activeCategories(): PostCategory[] {
  return CATEGORY_ORDER.filter((c) => posts.some((p) => p.category === c));
}

/** URL-safe slug for a category archive, e.g. "Device & Injectables" → "device-injectables". */
export function categorySlug(category: PostCategory): string {
  return category
    .toLowerCase()
    .replace(/&/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export function categoryBySlug(slug: string): PostCategory | undefined {
  return CATEGORY_ORDER.find((c) => categorySlug(c) === slug);
}

export function postsInCategory(category: PostCategory): Post[] {
  return postsNewestFirst().filter((p) => p.category === category);
}

/** The post shown large at the top of the hub — the flagged one, else the newest. */
export function featuredPost(): Post {
  return posts.find((p) => p.featured) ?? postsNewestFirst()[0];
}

/** The hub's list under the featured card: every post except that one. */
export function hubPosts(): Post[] {
  const featured = featuredPost();
  return postsNewestFirst().filter((p) => p.slug !== featured.slug);
}

/** Cards per listing page, on the hub and every category archive. A multiple
 *  of 3 and 2 so the last row of a full page is never ragged. */
export const PAGE_SIZE = 12;

export function pageCount(total: number): number {
  return Math.max(1, Math.ceil(total / PAGE_SIZE));
}

/** One page of a listing, 1-based. */
export function pageOf<T>(list: T[], page: number): T[] {
  return list.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
}

/** generateStaticParams for /page/[page] routes: page 1 is the base URL itself
 *  (next.config.ts 301s /page/1 there), so only 2..n are built. */
export function laterPages(total: number): { page: string }[] {
  return Array.from({ length: pageCount(total) - 1 }, (_, i) => ({ page: String(i + 2) }));
}

type PostTag = "concerns" | "treatments" | "technology";

/**
 * The "Read next" row on a treatment, concern or technology page (`docs/15`
 * item 1.3): posts carrying this page's slug in the matching tag array, newest
 * first. `fallback` names tags one hop away and only fills slots the direct
 * match leaves empty — a device page falls back to the treatments it delivers,
 * so Belotero surfaces the lip filler guide tagged to dermal fillers.
 *
 * Unlike `relatedPosts`, this never pads with unrelated newest posts. A guide
 * that has nothing to do with the page is a worse link than none, so no match
 * means no row.
 *
 * The hop runs one way only. Treatment → its devices was tried and put the
 * facial redness guide on laser hair removal, via the M22 it shares.
 */
export function postsFor(
  tag: PostTag,
  slug: string,
  fallback?: { tag: PostTag; slugs: readonly string[] },
  limit = 3,
): Post[] {
  const newest = postsNewestFirst();
  const direct = newest.filter((p) => p[tag]?.includes(slug));
  const hop = fallback
    ? newest.filter(
        (p) => !direct.includes(p) && p[fallback.tag]?.some((s) => fallback.slugs.includes(s)),
      )
    : [];
  return [...direct, ...hop].slice(0, limit);
}

/** Up to `limit` related posts: explicit `related` first, then same-category,
 *  then newest — so a young blog never renders an empty "Keep reading" block. */
export function relatedPosts(post: Post, limit = 3): Post[] {
  const seen = new Set([post.slug]);
  const out: Post[] = [];

  const push = (p: Post | undefined) => {
    if (!p || seen.has(p.slug) || out.length >= limit) return;
    seen.add(p.slug);
    out.push(p);
  };

  post.related?.forEach((s) => push(postBySlug(s)));
  postsInCategory(post.category).forEach(push);
  postsNewestFirst().forEach(push);
  return out;
}
