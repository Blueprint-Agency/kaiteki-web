import type { NonDefaultLocale } from "@/lib/i18n";
import type { Post } from "@/lib/types";

/**
 * Chinese and Malay blog posts (/zh/blog/<slug>, /ms/blog/<slug>). Unblocked
 * 2026-11-09 by the owner, replacing the 3 Nov "English only" call.
 *
 * - Same slug as the English twin (locale-neutral URLs, docs/04 §8). Every post
 *   here needs that twin in content/data/blog.ts, or hreflang would point at a
 *   page that does not exist (`pnpm check:blog` enforces it).
 * - Written on the locale's own keyword (docs/18), never a line-by-line
 *   translation of the English.
 * - Body at content/blog/<locale>/<slug>.mdx.
 * - A URL exists only once content/i18n/pages.ts has a live entry for
 *   "/blog/<slug>" in that locale (drafts render in dev and on staging only).
 *   `/blog` itself needs an entry too before the locale hub resolves.
 */
export const localePosts: Record<NonDefaultLocale, Post[]> = {
  zh: [
    {
      // kt129 · 过年前医美 (中文 SERP: Malaysian clinic promos only; no Ubersuggest
      // volume). Secondary: 新年前肌肤管理. See the English entry for sources.
      slug: "glowing-skin-before-chinese-new-year",
      image:
        "https://cdn.kaiteki.my/blog/glowing-skin-before-chinese-new-year/glowing-skin-before-chinese-new-year-cover.png",
      imageAlt:
        "线条插图：一名女子将保湿霜轻按在脸颊上，两颊和额头以粉色标示",
      title: "过年前医美怎么安排？新年前六周的肌肤管理时间表",
      seoTitle: "过年前医美怎么安排？新年前6周肌肤管理时间表 | Kaiteki",
      description:
        "以为过年前一两周再做医美就来得及？从2027年农历新年往回倒数六周：居家护理怎么做，皮秒激光、水光针和Facial最迟何时做，以及哪些疗程最好留到年后。",
      category: "Skincare",
      author: "dr-jade",
      reviewedBy: "dr-lucas-chew",
      publishedAt: "2026-12-06",
      readingMinutes: 5,
      leadAnswer:
        "最好在农历新年前约六周开始准备，2027年的大年初一是2月6日。居家护理以每天防晒、温和洁面和保湿为主，最后两周不要换新产品。诊所疗程按恢复期安排：激光和水光针疗程先做，Facial 放最后，约在年前一周。效果因人而异。",
      concerns: ["pigmentation"],
      treatments: ["skin-booster", "pico-laser", "facial-treatments", "vascular-pigment-laser"],
      technology: ["rejuran", "profhilo", "hydrafacial", "silkpeel"],
      related: ["after-facial-laser-aftercare", "skin-booster-vs-microneedling", "melasma-vs-pigmentation"],
      faqs: [
        {
          q: "过年前一周还能做什么让皮肤有光泽？",
          a: "维持皮肤已经习惯的护理：防晒、温和洁面和保湿，再加上睡眠和喝水。年前约一周做一次没有恢复期的 Facial，可以清洁皮肤表面。这时才开始做激光或注射就太迟了。",
        },
        {
          q: "过年前多久做激光比较好？",
          a: "皮秒激光的最后一次最好在年前约三周，让脱屑有时间消退。较强的换肤激光建议留到年后再做。",
        },
        {
          q: "过年前可以打水光针吗？",
          a: "可以，只要时间来得及。小鼓包通常一两天内消退，但瘀青可能更久，所以最后一次最好在年前约两周。水光针是以疗程进行的，要提早开始。",
        },
        {
          q: "过年前可以换新的精华液吗？",
          a: "离过年至少还有四周才换。一次只加一样，先做局部测试。最后两周不要用任何新产品。",
        },
        {
          q: "过年前一天可以做 Facial 吗？",
          a: "最好在年前约一周做。清理毛孔后可能会有些泛红或冒痘，一周的时间足够让它平复。",
        },
      ],
    },
    {
      // kt105 · 激光后注意事项 (also 医美恢复期, 激光祛斑多久恢复; docs/18 §6 Q7).
      slug: "after-facial-laser-aftercare",
      image: "https://cdn.kaiteki.my/blog/after-facial-laser-aftercare/after-facial-laser-aftercare-cover.png",
      imageAlt:
        "线条插图：一名男子轻拍脸颊涂抹保湿霜，两颊以粉色标示",
      category: "Treatments Explained",
      author: "dr-say-wei-xian",
      reviewedBy: "dr-hong-peiyi",
      publishedAt: "2026-11-09",
      readingMinutes: 3,
      concerns: ["pigmentation", "melasma"],
      treatments: ["pico-laser", "resurfacing-laser"],
      title: "激光后注意事项：哪些真的要避免，哪些只是迷思",
      seoTitle: "激光后注意事项：恢复期要避免什么 | Kaiteki",
      description:
        "做完脸部激光后要避免什么？防晒、避热、暂停酸类和A醇、不抠痂是关键；酱油和深色食物会变黑则没有根据。另附需要联系医生的情况。",
      leadAnswer:
        "做完脸部激光后，真正重要的是做好防晒与避热、暂停A醇和果酸等活性护肤品，以及让细小的痂自然脱落。恢复期长短取决于激光类型。吃酱油或深色食物并不会让皮肤变黑，不必忌口。",
      faqs: [
        { q: "激光后可以吃酱油吗？", a: "可以。酱油或其他深色食物不会让激光后的皮肤变黑。" },
        { q: "激光后要防晒多久？", a: "每天都要，皮肤恢复后也要继续，因为日晒是色斑复发的主要原因。" },
        { q: "激光后什么时候可以化妆？", a: "泛红消退、皮肤没有伤口时就可以。医生会根据你的疗程告诉你。" },
        { q: "激光后可以运动吗？", a: "轻度活动通常没问题。剧烈运动和高温环境，请在医生指定的时间内避免。" },
      ],
    },
    {
      // kt127 · 双下巴怎么消除 / 消除双下巴 (no zh volume from Ubersuggest for MY).
      // See the English entry in content/data/blog.ts for keywords and sources.
      // Onda Face is named but not linked: /zh/technology/onda-face is still a draft.
      slug: "double-chin",
      image:
        "https://cdn.kaiteki.my/blog/double-chin/double-chin-cover.png",
      imageAlt:
        "线条插图：一名女子的侧脸，下巴下方以粉色标示",
      title: "双下巴怎么消除？不开刀的方法，要先看成因",
      seoTitle: "双下巴怎么消除？不开刀的改善方法 | Kaiteki",
      description:
        "双下巴怎么消除？先分清是脂肪、皮肤松弛还是下巴形状，再看冷冻溶脂、微波塑形、HIFU 或玻尿酸是否适合，以及下巴运动和按摩能做到什么。",
      category: "Skin Concerns",
      author: "dr-lim-xiao-chien",
      reviewedBy: "dr-william-yap",
      publishedAt: "2026-12-06",
      readingMinutes: 5,
      leadAnswer:
        "不开刀改善双下巴，要先看成因：一团脂肪可能靠减重、冷冻溶脂或微波塑形改善；皮肤松弛可考虑 HIFU 或射频；下巴后缩可用玻尿酸增加立体感。下巴运动无法针对那里的脂肪。医生会先检查再建议，效果因人而异。",
      concerns: ["face-contouring", "face-lifting"],
      treatments: ["fat-freezing", "microwave-contouring", "hifu", "radiofrequency", "dermal-fillers"],
      technology: ["coolsculpting", "cooltech", "ultracel-q", "lifthera"],
      faqs: [
        {
          q: "双下巴会自己消失吗？",
          a: "如果主要是随着体重增加的脂肪，减重后可能会变小。皮肤松弛或下巴形状造成的饱满，不会因为体重改变而消失。",
        },
        {
          q: "为什么我很瘦还有双下巴？",
          a: "脂肪长在哪里受基因影响，下巴短小后缩或皮肤松弛，也会让这个部位在任何体重下都显得饱满。医生可以判断你属于哪一种。",
        },
        {
          q: "瘦双下巴的运动有用吗？",
          a: "可能有助改善姿势和肌肉张力，但运动这个部位并不会专门燃烧下巴底下的脂肪。",
        },
        {
          q: "冷冻溶脂和 HIFU，哪个比较适合双下巴？",
          a: "两者处理的问题不同。冷冻溶脂针对可以捏起的一团脂肪，HIFU 针对皮肤松弛。很多双下巴两者都有，医生会决定先处理哪一个。",
        },
        {
          q: "双下巴改善后会复发吗？",
          a: "有可能。冷冻溶脂会减少治疗部位的脂肪细胞，但剩下的脂肪细胞在体重增加时仍会变大；皮肤也会继续老化，所以紧致效果通常需要定期维持。效果因人而异，医生会为你说明可以期待什么。",
        },
      ],
    },
    {
      // kt106, see the English entry in content/data/blog.ts for sources. kt153, see the English
      // entry. Published 1 January 2027; doctor review pending.
      slug: "melasma-vs-pigmentation",
      image: "https://cdn.kaiteki.my/blog/melasma-vs-pigmentation/melasma-vs-pigmentation-cover.png",
      imageAlt:
        "线条插图：一名女子用手镜查看脸颊，上脸颊几处色斑以粉色标示",
      title: "黄褐斑和色斑有什么区别？一次分清黄褐斑、晒斑和痘印",
      seoTitle: "黄褐斑和色斑有什么区别？| Kaiteki",
      description: "黄褐斑、晒斑和痘印看起来很像，处理方式却各不相同。教你从分布和变化分辨黄褐斑（jeragat）与其他色斑，以及为什么做激光之前一定要先分清楚。",
      category: "Skin Concerns",
      author: "",
      authorName: "Kaiteki Skin Aesthetic Clinic",
      reviewPending: true,
      publishedAt: "2026-11-09",
      updatedAt: "2027-01-01",
      readingMinutes: 4,
      leadAnswer: "黄褐斑是色斑的一种，多是两颊、上唇或额头左右对称、边缘模糊的一片，会随日晒、高温和荷尔蒙变化。晒斑是长年日晒形成的独立斑点，痘印是发炎后留下的印记。三者处理方式不同，医生会先确认类型。",
      concerns: ["melasma", "pigmentation", "acne"],
      treatments: ["pico-laser"],
      faqs: [
        {
          q: "Jeragat 中文是什么？",
          a: "多数情况下指黄褐斑。不过日常马来文里，雀斑、晒斑和痘印也常被叫作 jeragat，所以要看斑的样子才能确定。",
        },
        {
          q: "黄褐斑和色斑是一样的吗？",
          a: "黄褐斑是色斑的一种。色斑还包括晒斑、雀斑，以及痘痘或发炎后留下的印记。",
        },
        {
          q: "黄褐斑和晒斑的区别是什么？",
          a: "黄褐斑通常是两颊或上唇左右对称、边缘模糊的一片；晒斑是一颗颗分开、边缘清楚的斑点。医生可以确认，有时会用放大镜检查。",
        },
        {
          q: "激光会让黄褐斑变严重吗？",
          a: "如果仪器或参数不对，有可能。所以做激光前要先确认是不是黄褐斑，并以保守方式处理。",
        },
        {
          q: "痘印会自己消失吗？",
          a: "痘痘消退后，痘印通常会在几个月内慢慢变淡，每天防晒会有帮助。肤色较深的人可能需要更久。",
        },
      ],
    },
    {
      // kt126 · 脂肪粒怎么去除 (Ubersuggest MY returns no zh volume; head term 脂肪粒, medical
      // term 粟丘疹). See the English entry for sources and open points. Author and reviewer
      // (Dr Chang Chee Seong) proposed; reviewedBy waits for a real review.
      slug: "milia-seeds",
      image: "https://cdn.kaiteki.my/blog/milia-seeds/milia-seeds-cover.png",
      imageAlt:
        "线条插图：一名女子双眼下方有几颗白色小圆粒，该区域以粉色标示",
      title: "脂肪粒怎么去除？为什么会长，医生又是怎么处理的",
      seoTitle: "脂肪粒怎么去除？成因、分辨方法与医生的做法 | Kaiteki",
      description:
        "脂肪粒怎么去除？先弄清楚它为什么会长，怎么和汗管瘤、闭口粉刺区分，为什么不要自己挑，医生一般用什么方法处理，以及去除后皮肤怎么恢复、怎么减少反黑。",
      category: "Skin Concerns",
      author: "dr-teresa-tan",
      publishedAt: "2026-12-16",
      readingMinutes: 6,
      leadAnswer:
        "脂肪粒是角蛋白困在皮肤浅层形成的小囊肿，对健康没有影响。它没有开口，所以挤不出来，也不应该自己挑。医生确认是脂肪粒后，通常用无菌针在上方开一个小口，把内容物取出；数量多时可能考虑激光。有些脂肪粒也会自己消退。",
      concerns: ["skin-tags-moles"],
      related: ["darkening-after-laser", "after-facial-laser-aftercare", "eye-bags"],
      faqs: [
        {
          q: "脂肪粒怎么去除？",
          a: "先让医生确认是不是脂肪粒。不处理也可以，有些会在几周到几个月内自己消退。如果介意，医生可以用无菌针在每一颗上方开小口，把里面的角蛋白取出。不要自己挤或挑。",
        },
        {
          q: "痘痘贴可以去脂肪粒吗？",
          a: "不可以。痘痘贴吸的是破口或发炎痘痘的液体，而脂肪粒是干的、实心的，又在完整的皮肤下面，没有东西可以吸出来。",
        },
        {
          q: "脂肪粒是眼霜太油造成的吗？",
          a: "不一定。厚重的眼霜对某些人可能有影响，尤其是眼周。如果涂的位置一直长新的，可以换清爽一点的产品。不过没有用眼霜的人也会长脂肪粒。",
        },
        {
          q: "水杨酸或A醇对脂肪粒有用吗？",
          a: "它们可能帮助老废细胞较均匀地脱落，但很少能让已经形成的脂肪粒消失，很多对眼皮也太刺激。维A类产品（包括A醇和A酸）在怀孕期间不使用。要用在眼周之前，请先问医生。",
        },
        {
          q: "做 Hydrafacial 可以去脂肪粒吗？",
          a: "不可以。Hydrafacial 清洁的是皮肤表面和有开口的毛孔，脂肪粒则在完整的皮肤下面。它可能适合毛孔容易堵塞的皮肤，但不是用来处理脂肪粒的。",
        },
        {
          q: "去除脂肪粒会痛吗？",
          a: "多数人会觉得每一颗有短暂的刺痛。数量较多或靠近眼睛时，医生可能会先敷麻药。之后一天左右，该部位碰到时可能有点痛。",
        },
      ],
    },
    {
      // kt107, see the English entry in content/data/blog.ts for sources.
      slug: "darkening-after-laser",
      image: "https://cdn.kaiteki.my/blog/darkening-after-laser/darkening-after-laser-cover.png",
      imageAlt:
        "线条插图：一名女子指尖轻贴脸颊，脸颊上一块区域以粉色标示",
      title: "激光反黑怎么办？亚洲肤色为什么会反黑，以及现在该做什么",
      seoTitle: "激光反黑怎么办？原因与处理方法 | Kaiteki",
      description: "打完激光反黑怎么办？了解亚洲肤色为何容易反黑、如何分辨反黑与黄褐斑，以及现在该做和不该做的事，什么情况要尽快找医生。",
      category: "Skin Concerns",
      author: "dr-chloe-wan",
      reviewedBy: "dr-teresa-tan",
      publishedAt: "2026-11-09",
      readingMinutes: 3,
      leadAnswer: "激光反黑通常是炎症后色素沉着，是皮肤对发炎的反应，在亚洲人和偏深肤色中更常见。先做好每天防晒、保持温和护肤，再在医生指导下治疗。反黑一般以月计慢慢变淡，太快再打强激光反而可能更黑。",
      concerns: ["pigmentation", "melasma"],
      treatments: ["pico-laser"],
      related: ["after-facial-laser-aftercare"],
      faqs: [
        {
          q: "激光反黑会永久吗？",
          a: "通常不会。做好防晒和护理，炎症后反黑一般会在几个月内慢慢变淡，但所需时间因人而异，有些需要治疗。",
        },
        {
          q: "反黑要再打激光才能退吗？",
          a: "不要马上再打。更多热能可能让它更黑。医生可能在皮肤稳定、外用治疗不够时，才考虑低能量激光。",
        },
        {
          q: "反黑可以擦美白霜吗？",
          a: "只用医生建议的产品。来路不明的美白霜可能含汞、氢醌或维A酸，会刺激皮肤，反而让反黑加重。",
        },
        {
          q: "怎么知道是黄褐斑还是激光反黑？",
          a: "黄褐斑多是双颊、额头或上唇的对称斑块，激光反黑则跟着治疗范围出现。医生检查皮肤后才能分辨。",
        },
      ],
    },
    {
      // kt132 · 打咬肌 / 瘦脸针 (Ubersuggest has no 中文 volume for Malaysia;
      // GSC shows 咬肌, 咬肌肉毒, 打咬肌 landing on /zh/treatments/botulinum-toxin).
      // ⚑Y: no brand name in copy; 肉毒杆菌素 / 肌肉放松针 only. See the English
      // entry in content/data/blog.ts for sources.
      slug: "masseter-toxin",
      image:
        "https://cdn.kaiteki.my/blog/masseter-toxin/masseter-toxin-cover.png",
      imageAlt:
        "线条插图：一名女子以指尖轻触下颚下方，两侧咬肌以粉色标示",
      title: "打咬肌瘦脸针：哪些人适合，哪些人不适合",
      seoTitle: "打咬肌瘦脸针：谁适合、谁不适合 | Kaiteki",
      description:
        "打咬肌瘦脸针是把肉毒杆菌素注射进咬肌，可能有助于改善肌肉造成的脸宽，但对其他原因无效。了解哪些人适合、哪些人不适合、变化多久出现、为什么效果是暂时的，以及注射前要知道的风险。",
      category: "Device & Injectables",
      author: "dr-jeremy-low",
      reviewedBy: "dr-yeong-bin",
      publishedAt: "2026-12-06",
      readingMinutes: 6,
      leadAnswer:
        "把肉毒杆菌素注射进咬肌，也就是下颚后方负责咀嚼的肌肉，可能让下半脸慢慢变窄，但前提是脸宽来自这块肌肉。脂肪、皮肤松弛或骨架造成的宽，它帮不上忙。肉毒杆菌素是处方药，医生会先检查你的下颚，而且效果是暂时的。",
      concerns: ["face-contouring", "face-lifting"],
      treatments: ["botulinum-toxin", "fat-freezing", "hifu", "dermal-fillers"],
      faqs: [
        {
          q: "打咬肌会改变脸型吗？",
          a: "如果下颚后方的宽确实来自咬肌，有可能。肌肉收缩没那么用力，体积会在几周内慢慢缩小，从正面看轮廓可能变得柔和。如果主要原因是脂肪、皮肤松弛或骨架，就不会改变。",
        },
        {
          q: "打咬肌多久见效？",
          a: "肌肉在几天至约两周内开始放松。宽度的变化要在之后几周慢慢出现，看到多少变化因人而异。医生会在复诊时检查，再决定下一步。",
        },
        {
          q: "打咬肌效果维持多久？",
          a: "效果是暂时的。神经讯号会在之后几个月慢慢恢复，肌肉也会回到原本的活动程度，所以这是循环疗程。多久打一次取决于剂量和你的反应，由医生在复诊时决定，而不是固定时间表。",
        },
        {
          q: "打咬肌会让脸变松吗？",
          a: "注射本身不会让皮肤变松。但如果原本就有皮肤松弛，底下的肌肉变小后，松弛可能会更明显，这也是医生会先检查下颚皮肤的原因之一。",
        },
        {
          q: "打咬肌会影响吃东西吗？",
          a: "有些人一段时间内咬较硬或有嚼劲的食物会比较累，或有轻微酸痛，通常是暂时的。如果出现吞咽、说话或呼吸困难，请立即联系诊所或就医。",
        },
        {
          q: "打咬肌可以改善磨牙吗？",
          a: "在效果持续期间，它可能减轻咬肌咬紧的力度，有些人觉得下颚的紧绷或酸痛因此缓解。但它本身不能戒掉磨牙习惯，也不能保护牙齿，所以牙科原因要同时评估，通常会请你的牙医一起看。早上下颚酸痛、常头痛或牙齿磨损，请在咨询时提出。",
        },
      ],
    },
    {
      // kt108, see the English entry in content/data/blog.ts for sources. kt139, see the English
      // entry. Published 1 January 2027; doctor review pending.
      slug: "nasolabial-folds",
      image: "https://cdn.kaiteki.my/blog/nasolabial-folds/nasolabial-folds-cover.png",
      imageAlt:
        "线条插图：一名女子拿着手镜、轻触脸颊，从鼻翼到嘴角的法令纹以粉色标示",
      title: "法令纹为什么会变深？成因、在家改善与治疗选择",
      seoTitle: "法令纹怎么改善？3大成因与对应方法 | Kaiteki",
      description: "法令纹变深，多半是脸颊容量流失、组织下移或皮肤松弛。教你用镜子自测是哪一种，在家可以做什么，填充和提拉各适合谁，以及在这个部位打填充剂的风险。",
      category: "Skin Concerns",
      author: "",
      authorName: "Kaiteki Skin Aesthetic Clinic",
      reviewPending: true,
      publishedAt: "2026-11-09",
      updatedAt: "2027-01-01",
      readingMinutes: 4,
      leadAnswer: "法令纹是脸颊与嘴唇交界的正常折痕，治疗可以淡化变深的法令纹，但无法让它消除。方案取决于成因：脸颊容量流失、组织下移或皮肤松弛。选择包括玻尿酸填充、胶原蛋白再生针和提拉仪器；这个部位的填充有已知的血管风险。",
      concerns: ["fine-lines-wrinkles", "face-lifting"],
      treatments: ["dermal-fillers", "bio-stimulator", "hifu", "ultherapy", "radiofrequency"],
      technology: ["sculptra", "radiesse"],
      faqs: [
        {
          q: "法令纹可以完全消除吗？",
          a: "不可以。法令纹是脸颊与嘴唇交界的正常结构，治疗的目标是淡化已经变深的纹路，完全没有法令纹的脸反而不自然。",
        },
        {
          q: "玻尿酸是直接打在法令纹里吗？",
          a: "不一定。如果法令纹是因为上方脸颊容量流失而变深，支撑通常放在脸颊，而不是纹路里。医生会在评估整个中脸部之后决定。",
        },
        {
          q: "法令纹打玻尿酸安全吗？",
          a: "这是公认风险较高的部位，因为血管就在附近。严重并发症很少见，但只应由熟悉脸部解剖并懂得处理并发症的医生进行。",
        },
        {
          q: "HIFU 或射频可以改善法令纹吗？",
          a: "它们针对的是皮肤松弛，这是法令纹变深的其中一个原因，但无法补回流失的容量。是否适合你，要看你的法令纹背后是什么原因。",
        },
        {
          q: "几岁开始会有法令纹？",
          a: "没有固定的年龄。这条折痕从小就有，起初多半在笑的时候才明显，随着年龄增长，不笑也看得到。长期日晒、抽烟或大幅减重可能让它更早出现。脸型是遗传的，也有影响。",
        },
        {
          q: "法令纹按摩有用吗？",
          a: "按摩可以让浮肿暂时消退，纹路看起来浅一点，但只维持几个小时。它补不回流失的容量，也不能收紧松弛的皮肤。",
        },
      ],
    },
    {
      // kt128, see the English entry in content/data/blog.ts for sources. 中文 lead:
      // 眼袋怎么消除; 眼袋和卧蚕的区别 is the 卧蚕 row of the comparison table.
      slug: "eye-bags",
      image:
        "https://cdn.kaiteki.my/blog/eye-bags/eye-bags-cover.png",
      imageAlt:
        "线条插图：一名四十多岁的女子，双眼下方以粉色标示",
      title: "眼袋怎么消除？先分清眼袋、黑眼圈、泪沟和卧蚕，再看非手术选择",
      seoTitle: "眼袋怎么消除？成因与非手术改善选择 | Kaiteki",
      description: "眼袋怎么消除？先分清浮肿、脂肪型眼袋、泪沟和卧蚕的区别，了解居家改善方法、医生可能考虑的非手术选择，以及什么情况需要下眼睑手术。",
      category: "Skin Concerns",
      author: "dr-chin-wei-horng",
      reviewedBy: "dr-jessie-lim",
      publishedAt: "2026-12-06",
      readingMinutes: 6,
      leadAnswer: "眼袋通常是水分造成的浮肿、眼周脂肪凸出形成的鼓包，或两者兼有，下方的泪沟还会让它显得更大；黑眼圈则是色素、血管或阴影造成的颜色变化。居家护理可以减轻浮肿；填充、水光针或射频可能改善部分眼袋的外观，但不能去除脂肪。明显的脂肪型眼袋需要下眼睑手术。",
      concerns: ["dark-eye-circles"],
      treatments: ["panda-eye-treatment", "dermal-fillers", "skin-booster", "radiofrequency", "vascular-pigment-laser"],
      technology: ["deusaderm", "density"],
      faqs: [
        {
          q: "不开刀可以消除眼袋吗？",
          a: "水分造成的浮肿可以靠居家护理减轻。非手术疗程可以改善下方的凹陷或皮肤，让部分眼袋看起来没那么明显，但不能去除脂肪。明显的脂肪型眼袋需要下眼睑手术。",
        },
        {
          q: "眼袋和黑眼圈有什么区别？",
          a: "眼袋是下眼睑下方的鼓起或浮肿；黑眼圈是颜色变化，来自色素、透出来的血管或阴影。很多人两者都有，处理方法也不同。",
        },
        {
          q: "打填充会让眼袋更明显吗？",
          a: "有可能。如果这个部位容易积水，或眼袋主要是脂肪，填充可能让它看起来更肿。所以医生会先判断眼袋背后的原因，才考虑任何注射。",
        },
        {
          q: "眼霜可以消除眼袋吗？",
          a: "不能。含咖啡因的眼霜可能让浮肿在几个小时内减轻，好的保湿也能照顾干燥的眼皮，但没有任何眼霜能让凸出的脂肪归位。",
        },
        {
          q: "为什么早上眼袋特别明显？",
          a: "整晚平躺时，水分会积在眼下，晚餐吃得咸、喝了酒或睡眠不足时更明显，起床活动后通常会慢慢消退。整天都在的鼓包，比较可能是脂肪。",
        },
      ],
    },
    {
      // kt147, see the English entry in content/data/blog.ts for sources. Keyword: HIFU 和射频的区别
      // (no volume data for Chinese). 提拉紧致 stays with /zh/concerns/face-lifting.
      // Not yet reviewed by a doctor (proposed: dr-chin-wei-horng).
      slug: "lifting-facial-vs-hifu-vs-rf",
      image: "https://cdn.kaiteki.my/blog/lifting-facial-vs-hifu-vs-rf/lifting-facial-vs-hifu-vs-rf-cover.png",
      imageAlt:
        "线条插图：一名女子的侧脸，脸颊下方到下颚线以粉色标示",
      title: "HIFU 和射频的区别，以及提拉 Facial 能做到什么",
      seoTitle: "HIFU 和射频的区别？提拉 Facial 能提拉吗 | Kaiteki",
      description: "提拉 Facial、HIFU 和射频的区别在哪里？一张表比较作用深度、可能改善的问题、次数和恢复期，并说明嘴边肉的成因，以及什么时候该听外科意见。",
      category: "Treatments Explained",
      author: "dr-jacqueline-tan",
      publishedAt: "2026-12-16",
      readingMinutes: 7,
      leadAnswer: "HIFU 和射频的区别在于深度和范围：HIFU 把超声波聚焦在选定的深度，包括较深的支撑层；射频则较大范围地加热皮肤。两者都可能慢慢改善早期至中度的松弛。提拉 Facial 作用在皮肤表层，可以清洁、补水和暂时减轻浮肿，但不能提起下垂的组织。明显下垂需要听外科意见。",
      concerns: ["face-lifting", "face-contouring"],
      treatments: ["facial-treatments", "hifu", "radiofrequency", "ultherapy"],
      technology: ["hydrafacial", "silkpeel", "ultracel-q", "lifthera"],
      faqs: [
        {
          q: "HIFU Facial 是什么？",
          a: "这是有些地方对脸部 HIFU 的叫法。HIFU 是送到皮肤底下的聚焦超声波，用来帮助维持紧致度。它不清洁、不去角质，也不补水，所以不是一般所说的 Facial，也不能代替 Facial。",
        },
        {
          q: "HIFU 和射频哪个好？",
          a: "没有哪一个对所有人都更好。HIFU 针对选定的深度，常考虑用于开始模糊的下颚线；射频加热范围较广，常考虑用于整体变松的皮肤。医生会检查皮肤厚度、松弛程度和容量后再决定。",
        },
        {
          q: "HIFU 可以改善嘴边肉吗？",
          a: "如果成因是皮肤松弛或组织开始下移，HIFU 可能帮助改善早期至中度的嘴边肉。它不能补回脸颊流失的容量，也不能去掉多余的皮肤，所以明显的嘴边肉通常需要别的计划，或听外科意见。",
        },
        {
          q: "HIFU 效果可以维持多久？",
          a: "效果不是永久的。变化会在几周到几个月里慢慢出现，之后随着皮肤继续老化而减退。维持多久因年龄、肤质和松弛程度而异，所以医生会安排复诊，而不是承诺一个日期。",
        },
        {
          q: "脸部按摩可以提拉吗？",
          a: "不能持久地提拉。按摩可以推动水分、减轻浮肿，脸可能暂时看起来小一点，但不会让松弛的皮肤变紧，也不会把下移的组织推回原位。",
        },
        {
          q: "Facial 可以和 HIFU 或射频一起做吗？",
          a: "可以安排在同一个计划里，因为作用的层次不同。先后次序和相隔时间由医生决定；如果皮肤泛红、破损或受刺激，就要先等它恢复。",
        },
      ],
    },
    {
      // kt109, see the English entry in content/data/blog.ts for sources.
      slug: "fat-freezing-aftercare",
      image: "https://cdn.kaiteki.my/blog/fat-freezing-aftercare/fat-freezing-aftercare-cover.png",
      imageAlt:
        "线条插图：一名穿运动上衣的女子把一只手放在下腹，下腹以粉色标示",
      title: "冷冻溶脂后注意事项：哪些反应正常，什么时候要找医生",
      seoTitle: "冷冻溶脂后注意事项与后遗症 | Kaiteki",
      description: "冷冻溶脂后泛红、麻木、肿痛正常吗？整理恢复期的正常反应、护理方式、罕见的反常性脂肪增生，以及需要联系医生的情况。",
      category: "Treatments Explained",
      author: "dr-calvin-tan",
      reviewedBy: "dr-tim-chua",
      publishedAt: "2026-11-09",
      readingMinutes: 3,
      leadAnswer: "冷冻溶脂后，治疗部位泛红、变硬、肿胀、刺麻和麻木都在预期之内，通常在几小时到几周内缓解，麻木可能持续更久。罕见的延迟后遗症“反常性脂肪增生”会让部位变硬变大，需要医生评估。",
      concerns: ["body-slimming"],
      treatments: ["fat-freezing"],
      technology: ["coolsculpting", "cooltech"],
      faqs: [
        {
          q: "冷冻溶脂后麻木会持续多久？",
          a: "治疗部位感觉变钝很常见，可能需要几周才恢复。如果复诊时仍然麻木，请告诉医生。",
        },
        {
          q: "冷冻溶脂几天后才开始痛，正常吗？",
          a: "有些人几天后才出现较深的闷痛或刺麻，通常会自行缓解。请告诉诊所，让医生给你建议。",
        },
        {
          q: "冷冻溶脂后需要戒口吗？",
          a: "不需要。保持平常的饮食和活动，尽量维持体重稳定即可。",
        },
        {
          q: "什么是反常性脂肪增生？",
          a: "一种罕见的延迟后遗症，治疗部位的脂肪变硬变大而不是减少。它不会自行消退，发现时请回诊。",
        },
      ],
    },
    {
      // kt133 · 中文 on 皮肤暗沉 (no Ubersuggest volume for Malaysia; docs/20:
      // 皮秒 暗沉 returns in autocomplete, 水光针 暗沉 empty). SERP 2026-12-06:
      // Taiwan brand blogs (traditional script, whitening product pitches),
      // Zhihu, a 2016 people.cn page; kaiteki.my/zh/treatments/pico-laser is #2
      // for 皮秒 暗沉. No whitening wording (⚑Y). See the English entry for sources.
      slug: "dull-skin",
      image:
        "https://cdn.kaiteki.my/blog/dull-skin/dull-skin-cover.png",
      imageAlt:
        "线条插图：一名神情疲倦的男子以指尖轻触太阳穴，额头和两颊以粉色标示",
      title: "皮肤暗沉怎么办？原因、居家护理与诊所疗程",
      seoTitle: "皮肤暗沉怎么办？原因与诊所疗程 | Kaiteki",
      description:
        "皮肤暗沉是什么意思？角质堆积、缺水、日晒、色素不均和泛红是常见原因。教你按原因在家护理，以及医生何时会建议面部护理、水光针或皮秒激光。",
      category: "Skin Concerns",
      author: "dr-teresa-tan",
      reviewedBy: "dr-jacqueline-tan",
      publishedAt: "2026-12-06",
      readingMinutes: 5,
      leadAnswer:
        "皮肤暗沉是指皮肤反光不均匀，看起来平淡、粗糙或疲倦。常见原因是老废角质堆积、缺水、日晒、色素不均和泛红，而且常常同时存在。每天防晒和温和的护肤步骤对多数人有帮助；如果仍然暗沉，医生会按原因判断是否需要疗程、适合哪一种。效果因人而异。",
      concerns: ["pigmentation", "vascular-lesions", "melasma"],
      treatments: ["facial-treatments", "skin-booster", "pico-laser", "vascular-pigment-laser"],
      technology: ["hydrafacial", "silkpeel", "profhilo", "rejuran"],
      related: ["after-facial-laser-aftercare", "melasma-vs-pigmentation", "skin-booster-vs-microneedling"],
      faqs: [
        {
          q: "皮肤暗沉最主要的原因是什么？",
          a: "很少只有一个原因。老废角质堆积、冷气房造成的缺水、每天的日晒、色素不均和泛红最常见，而且常常重叠，所以第一步是找出哪几个适用于你。",
        },
        {
          q: "皮肤暗沉和皮肤黑是一样的吗？",
          a: "不一样。暗沉说的是皮肤反光的状态，不是肤色深浅。任何肤色都可能有光泽，也都可能暗沉，目标是在你原本的肤色下看起来更健康、更均匀。",
        },
        {
          q: "改善皮肤暗沉需要多久？",
          a: "简单的护肤步骤要坚持几个星期再判断效果。水光针或皮秒激光是以疗程安排的，变化会逐渐出现，效果因人而异。",
        },
        {
          q: "皮肤暗沉适合做什么疗程？",
          a: "要看原因。面部护理适合角质堆积和毛孔堵塞，水光针适合缺水，皮秒激光可能适合色素不均，血管激光可能适合泛红。医生会先评估，有时并不需要疗程。",
        },
        {
          q: "皮肤暗沉会是健康问题的迹象吗？",
          a: "有时会。脸色苍白又特别疲倦或气喘，可能是贫血的迹象；皮肤或眼白发黄则需要尽快就医。出现这些情况，请先看普通科医生，再考虑护肤。",
        },
      ],
    },
    {
      // kt158, see the English entry in content/data/blog.ts for sources. 中文 on
      // 超声刀和热玛吉的区别 (third Google suggestion for 超声刀, gl=my, 2026-12-16;
      // no Ubersuggest MY volume; 超声刀 itself 170/mo, SD 8). 超声刀 is used loosely
      // here for any HIFU, so the post says it means Ultherapy. Density and K Premium
      // Lifting are draft in 中文: named, not linked.
      slug: "thermage-vs-ultherapy",
      image: "https://cdn.kaiteki.my/blog/thermage-vs-ultherapy/thermage-vs-ultherapy-cover.png",
      imageAlt:
        "线条插图：一名五十多岁的女子手指轻触下巴，脸颊和下颚线以粉色标示",
      title: "超声刀和热玛吉的区别：作用层次、适合谁，Oligio 和 Density 又算哪一类",
      seoTitle: "超声刀和热玛吉的区别：层次、感觉与适合谁 | Kaiteki",
      description: "超声刀和热玛吉的区别在哪里？一个是带影像的微聚焦超声波，一个是单极射频。比较作用层次、疼痛感、恢复期、哪些人不适合，以及 Oligio 和 Density 属于哪一类。",
      category: "Device & Injectables",
      author: "dr-jade",
      publishedAt: "2026-12-16",
      readingMinutes: 6,
      leadAnswer: "热玛吉用单极射频大范围加热真皮层，较常考虑用于皮肤松、起细皱；超声刀（Ultherapy）把微聚焦超声波放在选定深度，最深到 SMAS 筋膜层，并有实时影像，较常考虑用于下颚线、眉部和颈部松弛。哪一种适合，要由医生先看是哪一层松了。",
      concerns: ["face-lifting", "aging"],
      treatments: ["ultherapy", "radiofrequency"],
      technology: ["ultherapy-system", "oligio", "xerf"],
      related: ["double-chin", "nasolabial-folds", "sculptra-vs-radiesse"],
      faqs: [
        {
          q: "超声刀和热玛吉可以一起做吗？",
          a: "有些人会在同一个方案里用到超声刀和射频，因为两者到达的层次不同。是否有需要、同一天还是分开做，由医生评估后决定。只有一层松弛时，通常一种就够了。",
        },
        {
          q: "超声刀和热玛吉哪个比较痛？",
          a: "每个人的感受不同。射频多形容为一阵阵的热，超声刀则是深层刺痛，靠近骨头的位置较明显。疗程前先问清楚减轻不适的方法，过程中觉得太热或太痛，要马上告诉医生。",
        },
        {
          q: "眼周松弛可以做热玛吉或超声刀吗？",
          a: "射频可以用在眼皮皮肤，但必须使用眼部专用探头，并做好眼球保护。超声刀用在眉部周围，不会直接打在眼皮上。如果是眼袋浮肿，或眼皮下垂到遮住视线，需要另外评估。",
        },
        {
          q: "超声刀和 HIFU 是一样的吗？",
          a: "两者都是聚焦超声波。Ultherapy 内置实时影像，医生可以看到层次，而许多 HIFU 仪器没有这个功能。由于“超声刀”在本地有时泛指所有 HIFU，预约前最好问清楚仪器的全名。",
        },
        {
          q: "热玛吉会让脸部脂肪流失吗？",
          a: "有可能，但这不是疗程的目的：热玛吉针对的是皮肤，不是脂肪。不过热能过高或位置不对，有可能影响底下的脂肪，所以参数和操作的人很重要。如果脸本来就偏瘦或凹陷，做任何热能疗程前请先告诉医生。",
        },
        {
          q: "超声刀和 Oligio X 有什么不同？",
          a: "超声刀是聚焦超声波，可选择深度，最深到 SMAS 筋膜层；Oligio X 是单极射频，加热真皮层。医生会看松的是皮肤还是较深的支撑层，再建议其中一种、两种都用，或都不做。",
        },
      ],
    },
    {
      // kt110, see the English entry in content/data/blog.ts for sources.
      slug: "skin-booster-vs-microneedling",
      image: "https://cdn.kaiteki.my/blog/skin-booster-vs-microneedling/skin-booster-vs-microneedling-cover.png",
      imageAlt:
        "线条插图：一名男子轻触下颌，两颊以带细点的粉色标示",
      title: "水光针和微针的区别：原理、恢复期与适合谁",
      seoTitle: "水光针和微针的区别：原理、恢复期与适合谁 | Kaiteki",
      description: "水光针和微针有什么区别？一个是注射保湿修复成分，一个是射频能量刺激更新。比较原理、适合的皮肤问题、恢复期和不适合的人。",
      category: "Treatments Explained",
      author: "dr-jeremy-low",
      reviewedBy: "dr-chang-chee-seong",
      publishedAt: "2026-11-09",
      readingMinutes: 4,
      leadAnswer: "水光针是把玻尿酸、多核苷酸等成分注射进皮肤，主要用于补水和改善整体肤质；射频微针则用细针把射频能量送进皮肤，刺激自身更新，较常用于痘疤、粗糙和毛孔问题。哪一种适合，甚至两者都不适合，要看你的皮肤问题。",
      concerns: ["acne-scars", "enlarged-pores", "aging"],
      treatments: ["skin-booster", "microneedling"],
      technology: ["profhilo", "rejuran", "juvelook", "potenza", "sylfirm-x"],
      faqs: [
        {
          q: "改善痘疤，该选水光针还是微针？",
          a: "要看痘疤类型。凹陷型痘疤较常考虑射频微针，水光针则主要用于补水和肤质。医生会先判断痘疤类型。",
        },
        {
          q: "水光针和微针可以一起做吗？",
          a: "有时两者会在同一个方案里，通常分开不同日子进行，先后顺序和间隔由医生决定。",
        },
        {
          q: "水光针和射频微针，哪个恢复期比较长？",
          a: "我们页面列出的恢复期是水光针 1 至 2 天、射频微针 2 至 3 天，实际会因产品、仪器参数和肤质而不同。",
        },
        {
          q: "黄金微针和射频微针是一样的吗？",
          a: "通常指的是同一类疗程，都是通过针释放射频能量。单纯的微针（如 dermapen）则没有射频能量，是不同的疗程。",
        },
      ],
    },
    {
      // kt185, see the English entry in content/data/blog.ts for sources. 中文 on
      // NCTF 水光针 (autocomplete: nctf 水光针, nctf 是什么, nctf 135ha 是什么; also
      // 水光针种类, 水光针过敏), no measured volume. The China-market nicknames are
      // left out, as docs/21 rejuran.md and docs/20 skin-booster.md decided.
      // No link to /zh/technology/nctf: still a draft.
      slug: "nctf-vs-rejuran",
      image: "https://cdn.kaiteki.my/blog/nctf-vs-rejuran/nctf-vs-rejuran-cover.png",
      imageAlt:
        "线条插图：一名女子双手轻托下颚，两颊和眼下以粉色标示",
      title: "NCTF 水光针和 Rejuran 的区别：哪种皮肤适合哪一种？",
      seoTitle: "NCTF 水光针和 Rejuran 区别：哪种皮肤适合哪种 | Kaiteki",
      description:
        "NCTF 水光针和 Rejuran 有什么区别？一个是玻尿酸加营养成分，一个是三文鱼多核苷酸。比较各自适合的皮肤、疗程安排、鱼类过敏等禁忌，以及什么时候两种都不适合。",
      category: "Device & Injectables",
      author: "dr-lucas-chew",
      publishedAt: "2026-12-16",
      readingMinutes: 6,
      leadAnswer:
        "NCTF 135HA 通常在皮肤暗沉、缺水时考虑，它是低浓度玻尿酸，加上维生素和氨基酸。Rejuran 通常在皮肤敏感、粗糙或容易受刺激时考虑，它是来自三文鱼的多核苷酸，针对皮肤修复。两者都不会增加容量，适合其中一种、两种都用或都不用，由医生评估后决定。",
      concerns: ["aging", "fine-lines-wrinkles"],
      treatments: ["skin-booster"],
      technology: ["rejuran", "profhilo"],
      related: ["skin-booster-vs-microneedling", "dull-skin", "glowing-skin-before-chinese-new-year"],
      faqs: [
        {
          q: "NCTF 和 Rejuran 哪个好？",
          a: "没有哪一个整体上比较好，因为两者的作用不同。NCTF 135HA 通常在皮肤暗沉或缺水时考虑，Rejuran 则在皮肤敏感、屏障受刺激或纹理粗糙时考虑。医生会先检查皮肤，再给建议。",
        },
        {
          q: "NCTF 135HA 是什么？是三文鱼 DNA 吗？",
          a: "不是三文鱼 DNA。NCTF 135HA 是玻尿酸溶液，配方里的五种核苷是 DNA 的单个组成单位。Rejuran 才是多核苷酸，由来自三文鱼、经过纯化的长 DNA 链组成。",
        },
        {
          q: "NCTF 和 Rejuran 是填充剂吗？",
          a: "两者都不是当作填充剂使用。它们属于水光针，针对的是肤质，并不是为了恢复容量、填平深的皱褶或改变脸型而设计。",
        },
        {
          q: "眼周细纹适合打 NCTF 还是 Rejuran？",
          a: "两者都有可能。NCTF 135HA 适用于眼周，Rejuran 系列也有眼部版本。眼下凹陷、浮肿和色素是其他原因造成的，所以医生会先确认你看到的是哪一种。",
        },
        {
          q: "NCTF 和 Rejuran 要打几次？",
          a: "Fillmed 为 NCTF 135HA 定的标准方案是三次，每次相隔三个星期。Rejuran 同样是分几次进行，每次相隔几个星期。次数由医生按你的皮肤安排，之后通常也会谈到维持疗程。",
        },
        {
          q: "NCTF 和 Rejuran 是清真（halal）的吗？",
          a: "这一点诊所无法判定，应该请教宗教机构。我们能说明的是，Rejuran 的多核苷酸来自三文鱼。NCTF 135HA 有 60 种成分，决定之前，可以在咨询时要求查看厂方的成分资料。",
        },
      ],
    },
    {
      // kt102, see the English entry in content/data/blog.ts for sources. 中文 on
      // 冰锥型痘疤 (docs/19 acne-scars.md; autocomplete also 痘坑能修复吗, 痘坑类型,
      // gl=my hl=zh-CN, 2026-11-20). Added 20 Nov when the blog went trilingual again.
      slug: "ice-pick-scars",
      title: "冰锥型痘疤：怎么分辨，哪些治疗能真正到达疤底",
      seoTitle: "冰锥型痘疤：怎么分辨与治疗选择 | Kaiteki",
      description: "冰锥型痘疤和毛孔怎么分？为什么单靠激光很少能改善？了解 TCA CROSS 和环钻切除，以及马来西亚肤色治疗痘坑时要注意的事。",
      category: "Skin Concerns",
      author: "dr-jen-meng",
      reviewedBy: "dr-yeong-bin",
      publishedAt: "2026-11-20",
      readingMinutes: 5,
      leadAnswer: "冰锥型痘疤是又窄又深的痘坑，宽度通常不到 2 毫米，笔直深入皮肤。激光和微针能改善疤痕周围的皮肤，但单靠它们很少能解决。针对它的治疗是逐个处理每一颗疤，例如 TCA CROSS 或环钻切除，之后再做换肤疗程。",
      concerns: ["acne-scars", "acne"],
      treatments: ["microneedling", "resurfacing-laser"],
      technology: ["fractional-co2", "potenza"],
      related: ["skin-booster-vs-microneedling"],
      faqs: [
        { q: "冰锥型痘疤可以完全消除吗？", a: "很少能。它往往可以改善，但无法完全消除，而且改善会随着胶原蛋白重塑，在几个月里慢慢出现。" },
        { q: "皮秒激光可以改善冰锥型痘疤吗？", a: "皮秒激光主要处理疤痕周围的平面印记，单靠它无法到达冰锥型痘疤的深度。" },
        { q: "冰锥型痘疤会随年龄变明显吗？", a: "会看起来更明显，因为皮肤流失容量和紧致度，虽然疤本身没有改变。" },
        { q: "TCA CROSS 要做几次？", a: "通常分几次进行，每次相隔几周。次数要在医生检查每一颗疤之后才决定。" },
      ],
    },
    {
      // kt125, see the English entry in content/data/blog.ts for sources. 中文 on
      // 囊肿型痘痘 (170/mo, SD 59, Ubersuggest MY): 暗疮 (390/mo) stays with
      // /zh/concerns/acne, which already ranks for it, and 下巴长痘痘的原因 is
      // kt131's. 囊肿型暗疮 and 硬痘 read 0 and 10. SERP: Taiwanese brands and
      // clinics, Baidu Baike, Mayo Clinic zh-hans; no Malaysian page.
      slug: "cystic-acne",
      image:
        "https://cdn.kaiteki.my/blog/cystic-acne/cystic-acne-cover.png",
      imageAlt:
        "线条插图：一名年轻男子的指尖靠近下颚，脸颊下方一小块圆形区域以粉色标示",
      title: "囊肿型痘痘为什么会痛？什么时候该看医生",
      seoTitle: "囊肿型痘痘为什么会痛？何时该看医生 | Kaiteki",
      description: "囊肿型痘痘是长在皮肤深处的暗疮，所以又硬又痛，也较容易留疤。了解它为什么不能挤、医生可能开哪些处方药，以及什么情况该尽早看医生。",
      category: "Skin Concerns",
      author: "dr-jen-meng",
      // Text changed on 1 January 2027; doctor review pending, so no reviewer is shown.
      reviewPending: true,
      publishedAt: "2026-12-06",
      readingMinutes: 6,
      leadAnswer: "囊肿型痘痘会痛，是因为发炎发生在皮肤深处，肿胀被困住、无处排出，压迫周围的组织和神经。这类深层痘痘很少靠药房产品就能改善，也比一般暗疮更容易留下痘疤。如果它反复出现、很痛或开始留印，应尽早看医生。",
      concerns: ["acne", "acne-scars"],
      treatments: ["vascular-pigment-laser", "pico-laser", "microneedling", "facial-treatments", "resurfacing-laser"],
      technology: ["pro-yellow"],
      related: ["ice-pick-scars", "melasma-vs-pigmentation"],
      faqs: [
        {
          q: "囊肿型痘痘怎么消？",
          a: "单独一颗有时会自己消退，但反复长的囊肿型痘痘通常需要医生评估。医生可能按你的情况考虑处方药膏、口服抗生素或其他药物。不要挤，也避免会刺激皮肤的偏方。效果因人而异。",
        },
        { q: "囊肿型痘痘为什么那么痛？", a: "因为发炎发生在皮肤深处，没有出口。被困住的肿胀会压迫周围的组织和神经。" },
        { q: "囊肿型痘痘会自己消吗？", a: "单颗肿块有时会在几周内自行消退，但反复出现的囊肿型痘痘通常需要医生治疗。拖得越久，留疤的机会越高。" },
        { q: "囊肿型痘痘可以挤吗？", a: "不可以。表面通常没有东西可以挤出来，挤压会把发炎推得更深，增加留疤的机会。" },
        { q: "牙膏可以消囊肿型痘痘吗？", a: "不可以。牙膏到不了深层肿块，还可能刺激皮肤。如果深层肿块反复出现，请看医生。" },
        { q: "囊肿型痘痘一定会留疤吗？", a: "不一定，但留疤的机会比一般痘痘高，挤过的尤其如此。及早治疗有助降低这个机会。" },
      ],
    },
    {
      // kt104, see the English entry in content/data/blog.ts for sources. 中文 on
      // radiesse 和 sculptra (autocomplete returns it, gl=my hl=zh-CN, 2026-11-20).
      // The street names 童颜针 and 微晶瓷 are kept out (docs/19 _treatment-names.md,
      // docs/21 sculptra.md and radiesse.md).
      slug: "sculptra-vs-radiesse",
      title: "Radiesse 和 Sculptra 有什么区别？两种胶原蛋白刺激剂的原理与选择",
      seoTitle: "Radiesse 和 Sculptra 的区别 | Kaiteki",
      description: "Sculptra 和 Radiesse 都是胶原蛋白刺激剂，但材料、见效时间和适用部位不同。了解两者的原理，以及为什么两者都无法溶解。",
      category: "Device & Injectables",
      author: "dr-jamie-gan",
      reviewedBy: "dr-chin-wei-horng",
      publishedAt: "2026-11-20",
      readingMinutes: 5,
      leadAnswer: "Sculptra 和 Radiesse 都会促使皮肤自身生成胶原蛋白，但表现不同。Sculptra 的成分是聚左旋乳酸，需要一个疗程慢慢起作用；Radiesse 是凝胶中的羟基磷灰石钙，当天有一定支撑，之后同样慢慢起作用。两者都无法溶解，所以医生会谨慎规划。",
      concerns: ["face-lifting", "aging"],
      treatments: ["bio-stimulator", "dermal-fillers"],
      technology: ["sculptra", "radiesse", "ellanse"],
      related: ["nasolabial-folds"],
      faqs: [
        { q: "Sculptra 是填充剂吗？", a: "不算一般意义上的填充剂。它是胶原蛋白刺激剂，当天补充的容量很少，主要是随时间促使你自身生成胶原蛋白。" },
        { q: "Sculptra 和 Radiesse 哪个维持比较久？", a: "维持时间因人而异，因为材料会被身体代谢，组织也在继续老化。医生会说明对你来说什么是合理的，而不是报一个数字。" },
        { q: "Sculptra 和 Radiesse 可以一起用吗？", a: "有时可以，用在不同部位或方案的不同阶段。是否适合你，要在评估时决定。" },
        { q: "Sculptra 和 Radiesse 适合亚洲肤色吗？", a: "两者靠生物反应起作用，不是靠光，所以肤色不像激光那样是限制因素。是否适合，取决于你的脸部结构、部位和病史。" },
      ],
    },
    {
      // kt146, see the English entry for sources. Published 1 January 2027; doctor review
      // pending.
      slug: "tips-to-reduce-belly-fat-without-surgery",
      image: "https://cdn.kaiteki.my/blog/tips-to-reduce-belly-fat-without-surgery/belly-fat-cover.png",
      imageAlt:
        "线条插图：一名男子用手捏起下腹软软的一圈，肚脐以下以粉色标示",
      title: "肚腩怎么消除？先分清是哪一种肚子，再选不开刀的方法",
      seoTitle: "肚腩怎么消除？先分清5种小肚子 | Kaiteki",
      description:
        "肚腩是脂肪、胀气、腹直肌分离还是皮肤松弛？教你自己分辨，说明怎么减小肚子、哪些不开刀的疗程适合捏得起来的脂肪，以及肚子胀大时什么情况要先看医生。",
      category: "Weight & Wellness",
      author: "",
      authorName: "Kaiteki Skin Aesthetic Clinic",
      reviewPending: true,
      publishedAt: "2027-01-01",
      readingMinutes: 5,
      leadAnswer:
        "肚腩能不能不开刀改善，要看是哪一种。捏得起来的皮下脂肪，体重稳定后可考虑冷冻溶脂或微波塑形；又圆又硬的内脏脂肪，要靠饮食、运动和睡眠；胀气、腹直肌分离和皮肤松弛则要另外处理。医生会先检查再建议，效果因人而异。",
      concerns: ["body-slimming"],
      treatments: ["fat-freezing", "microwave-contouring", "muscle-stimulation"],
      technology: ["coolsculpting", "cooltech", "onda-coolwaves", "schwarzy"],
      faqs: [
        {
          q: "为什么我不胖，肚子却很大？",
          a: "脂肪长在哪里受基因、年龄和荷尔蒙影响，瘦的人肚子也可能有脂肪。也可能是胀气、产后腹直肌分离或姿势的关系。先量腰围，再看看肚子一天里有没有变化。",
        },
        {
          q: "怎么分辨肚子是胀气还是脂肪？",
          a: "胀气会随时间变化，早上较平，晚上或吃了某些食物后变紧。脂肪从早到晚都一样，皮下脂肪还可以用手捏起来。",
        },
        {
          q: "仰卧起坐能减肚腩吗？",
          a: "单靠它不行。它练的是脂肪下面的肌肉，对姿势和线条有帮助，但肚子的脂肪要随着整体体重下降才会减少。",
        },
        {
          q: "产后肚子一直消不下去，是什么原因？",
          a: "常常是脂肪、撑开的皮肤和还没合拢的腹直肌混在一起。平躺抬头时，中间如果隆起一条，可能就是腹直肌分离。做高强度腹肌运动或预约疗程之前，先让医生或物理治疗师检查。",
        },
        {
          q: "冷冻溶脂后，肚子多久会有变化？",
          a: "身体需要几周清除受影响的脂肪细胞，通常约两个月后评估。刚做完时，部位反而可能看起来有点肿。效果因人而异。",
        },
      ],
    },
    {
      // kt186, see the English entry for sources. Published 1 January 2027; doctor review
      // pending.
      slug: "love-handles",
      image: "https://cdn.kaiteki.my/blog/love-handles/love-handles-cover.png",
      imageAlt:
        "线条插图：一名女子掀起T恤一侧，用手捏起腰侧软软的赘肉，以粉色标示",
      title: "腰间赘肉怎么减？先分清是脂肪、皮肤松弛还是身形",
      seoTitle: "腰间赘肉怎么减？原因与改善方法 | Kaiteki",
      description:
        "腰间赘肉是胯骨上方捏得起来的脂肪。教你自己分辨脂肪、皮肤松弛和骨架，并说明运动能做到什么、哪种适合冷冻溶脂或微波塑形，以及什么情况要先看医生。",
      category: "Weight & Wellness",
      author: "",
      authorName: "Kaiteki Skin Aesthetic Clinic",
      reviewPending: true,
      publishedAt: "2027-01-01",
      readingMinutes: 5,
      leadAnswer:
        "腰间赘肉是腰部两侧、胯骨上方软软的脂肪。整体体重下降时，它通常也会变小，只是往往比较慢。如果体重已经稳定，又捏得起来，可以考虑冷冻溶脂或微波塑形；皮肤松弛或骨架的问题则要另外处理。医生会先检查再建议，效果因人而异。",
      concerns: ["body-slimming"],
      treatments: ["fat-freezing", "microwave-contouring"],
      technology: ["coolsculpting", "cooltech", "onda-coolwaves"],
      faqs: [
        {
          q: "Love handles 是什么意思？",
          a: "这是英文的日常说法，指腰部两侧软软的脂肪，中文多叫腰间赘肉。它不是医学名词，也不是一种病。医生称这个部位为侧腰。",
        },
        {
          q: "瘦下来之后，腰间赘肉会消失吗？",
          a: "通常会变小，但腰侧可能是比较晚才瘦的地方，顺序也不能自己选。如果体重稳定了几个月，还是捏得起一折，可以让医生检查适不适合做疗程。",
        },
        {
          q: "腰间赘肉和胯部凹陷（hip dips）一样吗？",
          a: "不一样。腰间赘肉在胯骨上方往外鼓，是脂肪。Hip dips 是胯骨下方往内凹的弧度，主要由骨骼和肌肉的形状造成，所以减脂不会把它填平。",
        },
        {
          q: "为什么一边的腰比另一边粗？",
          a: "小小的差别是正常的，可能和站姿、背包习惯或天生身形有关。如果是最近才出现、越来越明显，或摸起来像单独一颗肿块，就要看医生。",
        },
        {
          q: "冷冻溶脂之后，腰间赘肉会再长回来吗？",
          a: "有可能。留下来的脂肪细胞还是会变大，体重上升时，腰侧会再变厚。做完之后保持体重稳定，和做之前一样重要。",
        },
      ],
    },
    {
      // kt145, see the English entry for sources. Published 1 January 2027; doctor review
      // pending.
      slug: "cellulite",
      image: "https://cdn.kaiteki.my/blog/cellulite/cellulite-cover.png",
      imageAlt:
        "线条插图：一名女子穿着运动短裤的背影，大腿后侧以粉色标示",
      title: "橘皮组织怎么消除？先看凹洞怎么来，再看疗程能改变什么",
      seoTitle: "橘皮组织怎么消除？成因与疗程能做到什么 | Kaiteki",
      description:
        "橘皮组织怎么形成？怎么分辨橘皮、皮肤松弛和脂肪？说明微波、射频、乳霜等橘皮疗程能改变和不能改变什么，以及腿部发热、肿痛时，什么情况要马上就医。",
      category: "Weight & Wellness",
      author: "",
      authorName: "Kaiteki Skin Aesthetic Clinic",
      reviewPending: true,
      publishedAt: "2027-01-01",
      readingMinutes: 4,
      leadAnswer:
        "橘皮组织是纤维把皮肤往下拉、脂肪又从中间往上顶所造成的，没有疗程能让它完全消失。微波等热能治疗做了几次之后，凹洞可能没那么明显；练肌肉也有帮助。冷冻溶脂减少的是脂肪，并不处理橘皮组织。效果因人而异。",
      concerns: ["body-slimming"],
      treatments: ["microwave-contouring", "fat-freezing"],
      technology: ["onda-coolwaves"],
      faqs: [
        {
          q: "橘皮组织可以完全消除吗？",
          a: "不可以。疗程可能让凹洞一段时间内没那么明显，但造成凹洞的纤维是皮肤结构的一部分。如果有人保证完全消除，要小心。",
        },
        {
          q: "为什么我很瘦也有橘皮组织？",
          a: "因为它和纤维、脂肪、皮肤的排列方式有关，主要由基因、性别和荷尔蒙决定。瘦的人皮肤下面也有脂肪，也有同样的纤维。",
        },
        {
          q: "减肥能让橘皮组织消失吗？",
          a: "如果是体重增加让凸起变大，减重后可能没那么明显；但皮肤如果变松，凹洞反而会更清楚。慢慢减，同时练肌肉，看起来会比较平滑。",
        },
        {
          q: "冷冻溶脂可以治疗橘皮组织吗？",
          a: "不可以。冷冻溶脂减少的是治疗头吸得住的一团脂肪，不作用在纤维或皮肤。针对橘皮外观，Kaiteki 的医生可能会讨论微波塑形或射频。",
        },
        {
          q: "橘皮组织和蜂窝性组织炎一样吗？",
          a: "不一样。橘皮组织是无害的凹凸；蜂窝性组织炎是细菌感染，皮肤会又热又肿又痛，当天就要看医生。",
        },
      ],
    },
    {
      // kt140, see the English entry for sources. Published 1 January 2027; doctor review
      // pending.
      slug: "mounjaro-face",
      image: "https://cdn.kaiteki.my/blog/mounjaro-face/mounjaro-face-cover.png",
      imageAlt:
        "线条插图：一名脸颊偏瘦的女子手扶着脸，太阳穴和颧骨下方的凹陷以粉色标示",
      title: "减肥后脸凹、脸垮怎么办？Mounjaro face 的成因与改善方法",
      seoTitle: "减肥后脸凹、脸垮怎么办？成因与改善方法 | Kaiteki",
      description:
        "减肥后脸凹、脸垮，是因为脸部脂肪流失太快，不是药物直接作用在脸上。说明 Mounjaro face 的成因、怎么降低机会、为什么要等体重稳定，以及凹陷和松弛分别适合哪些疗程。",
      category: "Weight & Wellness",
      author: "",
      authorName: "Kaiteki Skin Aesthetic Clinic",
      reviewPending: true,
      hideBooking: true,
      publishedAt: "2027-01-01",
      readingMinutes: 4,
      leadAnswer:
        "减肥后脸凹，是因为脸部脂肪流失太快，皮肤来不及回缩，不是药物直接作用在脸上。慢慢减、吃够蛋白质、做肌力训练可以降低机会。体重稳定后，凹陷可考虑玻尿酸或胶原蛋白刺激剂，松弛可考虑紧致疗程，由医生先判断。效果因人而异。",
      concerns: ["aging", "face-contouring"],
      treatments: ["dermal-fillers", "bio-stimulator", "skin-booster", "hifu", "radiofrequency"],
      technology: ["sculptra", "radiesse"],
      faqs: [
        {
          q: "减肥后脸凹会自己恢复吗？",
          a: "如果维持减下来的体重，不会完全恢复，因为脂肪已经少了。皮肤几个月内可能稍微收紧一点。体重回升的话，脸通常会再饱满起来。",
        },
        {
          q: "用 Mounjaro 减重的人都会脸凹吗？",
          a: "不会。瘦得快、瘦得多、年龄较大，或本来脸就瘦的人比较容易。任何方式的快速减重都可能这样。",
        },
        {
          q: "为了脸，我应该停药吗？",
          a: "不要自己改药或停药，先和开药的医生商量。脸部变化不会伤害健康，也可能有安全的方法让减重慢一点。剧烈而且不缓解的腹痛则不同：要停药并马上就医。",
        },
        {
          q: "脸凹该打玻尿酸还是胶原蛋白刺激剂？",
          a: "看部位。玻尿酸可以马上补明显的凹陷，有些可以溶解；胶原蛋白刺激剂在较大范围慢慢建立支撑，不能溶解。医生可能建议其中一种、两种，或都不需要。",
        },
        {
          q: "体重要稳定多久才适合做疗程？",
          a: "一般是几个月，这样计划才符合你之后的样子。医生可以提早帮你看，再建议要不要等。",
        },
      ],
    },
    {
      // kt142, see the English entry for sources. Published 1 January 2027; doctor review
      // pending.
      slug: "male-pattern-hair-loss",
      image: "https://cdn.kaiteki.my/blog/male-pattern-hair-loss/male-pattern-hair-loss-cover.png",
      imageAlt:
        "线条插图：一名男子微微低头，后退的额角和变稀的头顶以粉色标示",
      title: "雄性秃有哪些阶段？成因，以及诊所能做到和做不到什么",
      seoTitle: "雄性秃的阶段、成因与处理方法 | Kaiteki",
      description:
        "发际线后退或头顶变稀，是雄性秃吗？说明怎么判断男性型脱发、四个阶段、遗传与荷尔蒙的关系，以及药物、头皮疗程和植发在每个阶段各自能做到、做不到什么。",
      category: "Skin Concerns",
      author: "",
      authorName: "Kaiteki Skin Aesthetic Clinic",
      reviewPending: true,
      publishedAt: "2027-01-01",
      readingMinutes: 4,
      leadAnswer:
        "雄性秃是遗传性的脱发，从额角或头顶开始变稀，后脑和两侧仍然浓密，由基因和荷尔蒙 DHT 引起。它无法治好：药物在使用期间可能减慢速度，诊所的头皮疗程只是辅助，植发则是把头发移到秃的地方。先让医生检查，确认是不是雄性秃。",
      concerns: ["hair-loss"],
      treatments: ["exosome-therapy"],
      faqs: [
        {
          q: "雄性秃几岁开始？",
          a: "青春期之后任何时候都可能。有人二十出头就发现额角后退，有人五十岁以后才开始。年轻就开始的，通常会发展得比较远，但速度因人而异。",
        },
        {
          q: "雄性秃可以恢复吗？",
          a: "不能完全恢复。有些男性用药后，变细的头发可能变粗，剩下的头发也可能留得更久。光滑了好几年的头皮，不做手术长不出头发。",
        },
        {
          q: "戴帽子或头盔会导致秃头吗？",
          a: "不会。毛囊在皮肤下面，不需要外面的空气。长年绑得太紧或拉扯头发，才可能引起另一种叫牵引性脱发的问题。",
        },
        {
          q: "秃头是遗传自妈妈那边吗？",
          a: "两边都有可能。牵涉的基因不止一个，所以不能只看外公就下定论。",
        },
        {
          q: "洗发水可以防止雄性秃吗？",
          a: "没有洗发水能阻止雄性秃。洗头时掉的，是本来就快要掉的头发。如果同时有头皮屑或头皮痒，药用洗发水会有帮助。",
        },
      ],
    },
    {
      // kt141, see the English entry for sources. Published 1 January 2027; doctor review
      // pending.
      slug: "hair-loss-which-doctor",
      image: "https://cdn.kaiteki.my/blog/hair-loss-which-doctor/hair-loss-which-doctor-cover.png",
      imageAlt:
        "线条插图：一名女子低头，双手拨开头发，变宽的中分线以粉色标示",
      title: "脱发看什么科？全科、皮肤科还是医美，先看谁",
      seoTitle: "脱发看什么科？全科、皮肤科还是医美医生 | Kaiteki",
      description:
        "马来西亚脱发看什么科？说明全科医生、皮肤科医生和医美医生各能做什么，哪些掉发情况要先看皮肤科，验血查什么，以及怎么查医生的注册和专科资格。看之前先读这里。",
      category: "Skin Concerns",
      author: "",
      authorName: "Kaiteki Skin Aesthetic Clinic",
      reviewPending: true,
      publishedAt: "2027-01-01",
      readingMinutes: 4,
      leadAnswer:
        "大多数脱发先看全科医生，由医生检查并验血，找缺铁、甲状腺等原因。一块块地掉、头皮疼痛脱屑，或秃的地方光滑发亮，要看皮肤科。确定是遗传性变稀后，可以找医美医生讨论。Kaiteki 的医生是医美医生，不是皮肤科专科医生。",
      concerns: ["hair-loss"],
      treatments: ["exosome-therapy"],
      faqs: [
        {
          q: "看皮肤科需要转介信吗？",
          a: "政府医院通常需要，由政府诊所或全科医生开。私人医疗一般可以直接预约。不管哪一种，带上信和最近的验血报告都有帮助。",
        },
        {
          q: "脱发要验什么血？",
          a: "看你的情况。常见的是铁储存量（铁蛋白）、全血计数和甲状腺功能。月经不规律、长痘或长胡须的女性，可能会加验荷尔蒙。",
        },
        {
          q: "毛发学家是医生吗？",
          a: "单凭这个称呼不是。毛发学家研究头发和头皮护理，除非同时有医学学位并在马来西亚医药理事会注册，否则不是医生。",
        },
        {
          q: "掉头发多久才需要看医生？",
          a: "掉得很多、很突然，或身体不舒服，就不要等。生产、生病或压力之后的掉发，通常六个月内会缓和；超过这个时间，就看全科医生。",
        },
        {
          q: "Kaiteki 的医生是皮肤科医生吗？",
          a: "不是。他们是从事医美的注册医生。如果你的头皮需要皮肤科医生，我们会请你去看。",
        },
      ],
    },
    {
      // kt143, see the English entry for sources. Published 1 January 2027; doctor review
      // pending.
      slug: "tear-trough-filler",
      image: "https://cdn.kaiteki.my/blog/tear-trough-filler/tear-trough-filler-cover.png",
      imageAlt:
        "线条插图：一名女子的四分之三侧脸，两边内眼角往脸颊方向的泪沟以粉色标示",
      title: "泪沟填充适合谁？风险有哪些，还有什么选择",
      seoTitle: "泪沟填充适合谁？风险与其他选择 | Kaiteki",
      description:
        "泪沟填充适合真正有凹陷、皮肤紧致的人，不适合眼袋、浮肿或色素型黑眼圈。说明怎么分辨、哪些人要避免、从浮肿到影响视力的各种风险，以及其他选择。",
      category: "Device & Injectables",
      author: "",
      authorName: "Kaiteki Skin Aesthetic Clinic",
      reviewPending: true,
      publishedAt: "2027-01-01",
      readingMinutes: 4,
      leadAnswer:
        "泪沟填充适合真正有凹陷、皮肤紧致、不容易浮肿的人。它不能处理眼袋、色素或松弛的皮肤，还可能让浮肿更明显。瘀青和肿胀常见；罕见的情况是填充剂堵住血管，伤害皮肤或视力，这是急症。先让医生判断是不是真的凹陷。",
      concerns: ["dark-eye-circles"],
      treatments: ["dermal-fillers", "skin-booster", "panda-eye-treatment"],
      technology: ["restylane", "belotero", "deusaderm"],
      faqs: [
        {
          q: "泪沟填充可以维持多久？",
          a: "差别很大。有些人大约一年就慢慢消退，有些人更久之后还在。所以再补之前，医生会先看还剩多少。",
        },
        {
          q: "泪沟填充会让眼袋更严重吗？",
          a: "有可能。凝胶会吸水，部位可能看起来更肿，有时几周或几个月后才出现。早上眼皮本来就会肿的人更容易这样。玻尿酸可以溶解。",
        },
        {
          q: "泪沟填充可以去黑眼圈吗？",
          a: "只能改善因为凹陷产生的阴影。褐色素和看得到的血管不会改变，阴影淡了之后反而可能更明显。",
        },
        {
          q: "打泪沟会失明吗？",
          a: "非常罕见，但脸上很多部位打填充剂都有过报告。注射时或之后视力有任何改变，都是急症：还在诊所，就马上告诉医生；已经离开，就立刻去医院急诊。",
        },
        {
          q: "几岁适合做泪沟填充？",
          a: "只适合成年人。成年之后，结构比年龄更重要。有些人二十多岁就有遗传的凹陷。年纪大了，皮肤松弛和眼袋更常见，适合的人反而比较少。",
        },
      ],
    },
    {
      // kt149, see the English entry for sources. Published 1 January 2027; doctor review
      // pending.
      slug: "keloid-scar-treatment-malaysia",
      image: "https://cdn.kaiteki.my/blog/keloid-scar-treatment-malaysia/keloid-scar-cover.png",
      imageAlt:
        "线条插图：一名男子低头看着肩膀上凸起的疤，周围以粉色标示",
      title: "蟹足肿为什么会复发？治疗方法与能做到的程度",
      seoTitle: "蟹足肿治疗：为什么会复发、有哪些方法 | Kaiteki",
      description:
        "蟹足肿为什么切掉又长？教你分辨蟹足肿和增生性疤痕，说明类固醇注射、硅胶、加压、冷冻、激光和手术各能做到什么，以及平时要注意什么，才能降低再长一颗的机会。",
      category: "Skin Concerns",
      author: "",
      authorName: "Kaiteki Skin Aesthetic Clinic",
      reviewPending: true,
      publishedAt: "2027-01-01",
      readingMinutes: 4,
      leadAnswer:
        "蟹足肿会复发，是因为体质容易过度长疤，新的伤口又会引发一次。治疗可以让它变平、变软、没那么痒，但不能保证不再长。通常先用类固醇注射，配合硅胶或加压；只做手术，复发机会很高。新长的小蟹足肿，尽早请医生检查，先确认是不是蟹足肿。",
      concerns: ["acne-scars", "skin-tags-moles"],
      faqs: [
        {
          q: "蟹足肿可以完全消除吗？",
          a: "没有方法能保证。很多可以变平、没那么痒，有些能维持好几年，但任何一颗都可能再长。后续追踪和第一次治疗一样重要。",
        },
        {
          q: "蟹足肿不处理会怎样？",
          a: "确诊的蟹足肿并不危险，但可能继续长几个月到几年，然后停下来。有些会一直痒或痛；长在关节上的大颗蟹足肿，可能让活动变得不灵活。",
        },
        {
          q: "打蟹足肿针会很痛吗？",
          a: "可能会痛，因为疤很硬。可以先敷麻或冰敷。通常要打几次，每次隔几周。",
        },
        {
          q: "有过蟹足肿，还可以再穿耳洞吗？",
          a: "最好不要。长过一次的人更容易再长，耳垂又是常见的位置。",
        },
        {
          q: "蟹足肿是癌症吗？",
          a: "不是。但有少数皮肤肿瘤看起来很像。如果流血、溃烂、快速变大，或没有受伤就长出来，要让医生检查。",
        },
      ],
    },
    {
      // kt148, see the English entry for sources. Published 1 January 2027; doctor review
      // pending.
      slug: "botulinum-toxin-by-area",
      image: "https://cdn.kaiteki.my/blog/botulinum-toxin-by-area/upper-face-lines-cover.png",
      imageAlt:
        "线条插图：一名额头有横纹的女子，额头、两眉之间和眼角外侧以粉色标示",
      title: "抬头纹、川字纹、鱼尾纹：肉毒杆菌素怎么按部位规划",
      seoTitle: "抬头纹、川字纹、鱼尾纹：肉毒杆菌素怎么做 | Kaiteki",
      description:
        "抬头纹、川字纹和鱼尾纹各由哪块肌肉造成？说明肉毒杆菌素在每个部位的目标、眉毛沉重和眼皮下垂等风险、多久见效、维持多久，以及哪些皱纹它改善不了。",
      category: "Device & Injectables",
      author: "",
      authorName: "Kaiteki Skin Aesthetic Clinic",
      reviewPending: true,
      publishedAt: "2027-01-01",
      readingMinutes: 4,
      leadAnswer:
        "上半脸的肉毒杆菌素，主要用在抬头纹、川字纹和鱼尾纹。它让造成皱纹的肌肉放松，所以适合做表情时才出现的纹。医生会一起规划，因为只放松额头，眉毛可能会觉得沉重。它是处方药，要由医生检查后决定适不适合。",
      concerns: ["fine-lines-wrinkles"],
      treatments: ["botulinum-toxin", "dermal-fillers", "skin-booster"],
      faqs: [
        {
          q: "可以只做鱼尾纹吗？",
          a: "通常可以，这块肌肉和额头比较独立。医生会先看你怎么笑，因为打得太靠近脸颊，可能会改变笑容。",
        },
        {
          q: "做完额头，眉毛会掉下来吗？",
          a: "如果额肌放松太多，或眉毛本来就低，可能会有一阵子觉得沉重，几周内会慢慢消退。额头和眉间一起规划，可以降低机会。",
        },
        {
          q: "停了之后，皱纹会变得更深吗？",
          a: "不会。动作恢复后，皱纹回到原本应有的样子，不会因为做过而变深。",
        },
        {
          q: "上半脸多久可以做一次？",
          a: "两次之间至少隔大约三个月，很多人隔更久。医生会看动作恢复了多少再决定。",
        },
        {
          q: "肉毒杆菌素和玻尿酸有什么不同？",
          a: "肉毒杆菌素放松肌肉，适合做表情时出现的纹；玻尿酸是增加容量的凝胶，适合凹陷和皱褶。两者的风险也不一样。",
        },
      ],
    },
    {
      // kt144 · 玻尿酸隆鼻, 线雕隆鼻 (unmeasured). Doctor review pending. Notes and sources: see the
      // English entry.
      slug: "nose-filler-vs-nose-thread-lift",
      image: "https://cdn.kaiteki.my/blog/nose-filler-vs-nose-thread-lift/nose-bridge-and-tip-cover.png",
      imageAlt:
        "线条插图：一名女子的侧脸，鼻梁和鼻尖以粉色标示为两个分开的区域",
      title: "玻尿酸隆鼻和线雕隆鼻的区别：哪一种适合你的鼻子",
      seoTitle: "玻尿酸隆鼻和线雕隆鼻的区别：哪种适合你 | Kaiteki",
      description:
        "玻尿酸隆鼻还是线雕隆鼻？比较两种方法对鼻梁和鼻尖各能做到什么、能不能溶解还原、对皮肤和视力有什么罕见但严重的风险，以及哪些鼻子两种都不适合。",
      category: "Device & Injectables",
      author: "",
      authorName: "Kaiteki Skin Aesthetic Clinic",
      reviewPending: true,
      publishedAt: "2027-01-02",
      readingMinutes: 4,
      leadAnswer:
        "玻尿酸隆鼻适合鼻梁低或有小凹陷的人，玻尿酸可能可以溶解，但溶解也有风险。线雕隆鼻还能给鼻尖一点支撑，但线不能溶解，也可能感染或穿出皮肤。两种都不能让鼻子变小、变窄。鼻子打填充剂有罕见但严重的皮肤和视力风险，要先让医生评估。",
      concerns: ["face-contouring"],
      treatments: ["nose-thread-lift", "dermal-fillers"],
      faqs: [
        {
          q: "玻尿酸隆鼻和线雕隆鼻，哪个维持比较久？",
          a: "两种都不是永久的，而且差别很大，如果有人保证一定能维持多少个月，就要小心。线一般在几个月内吸收，有时更久，形状也会慢慢退。",
        },
        {
          q: "玻尿酸或线雕可以让鼻子变小吗？",
          a: "不可以，两种都是增加东西。线条变直，侧面看起来会比较利落，但没有变小。只有手术能缩小鼻子。",
        },
        {
          q: "鼻子打玻尿酸比其他部位危险吗？",
          a: "鼻子是风险较高的部位之一，因为血管细，又和眼睛的血管相通。这种情况罕见，但后果严重，所以要问诊所怎么处理血管阻塞。",
        },
        {
          q: "做完可以戴眼镜吗？",
          a: "还没稳定时，重的眼镜会压到鼻梁。问医生要避免多久，可以考虑隐形眼镜或轻的镜框。",
        },
        {
          q: "打过玻尿酸，还可以做线雕吗？",
          a: "可能可以，但医生要先检查还剩多少，可能要先溶解。一定要说明用过什么、什么时候做的。",
        },
      ],
    },
    {
      // kt152 · 钛提升 (unmeasured; autocomplete 钛提升是什么, 钛提升副作用). Information only. Doctor
      // review pending. Sources: see the English entry.
      slug: "alma-titanium-lifting",
      title: "钛提升（Titanium Lifting）是什么？原理、副作用和先要问的事",
      seoTitle: "钛提升是什么？原理、次数与副作用 | Kaiteki",
      description:
        "钛提升是用激光加热皮肤的做法，针对脸颊和下颌线的轻微松弛。说明它的原理、诊所常说的次数、副作用和风险、和 HIFU、射频有什么分别，以及付钱之前该问什么。",
      category: "Treatments Explained",
      author: "",
      authorName: "Kaiteki Skin Aesthetic Clinic",
      reviewPending: true,
      informationOnly: true,
      publishedAt: "2027-01-02",
      readingMinutes: 3,
      leadAnswer:
        "按一般的说明，钛提升是用755、810和1064纳米三种波长的激光加热皮肤，目标是让脸颊和下颌线的轻微松弛紧致一些。这类激光原本是为脱毛设计的。诊所常见的说法是做三到六次，每次隔两到四周。它不能代替拉皮手术，也可能让脸上的毛发变少。效果因人而异。",
      concerns: ["face-lifting", "aging", "face-contouring"],
      treatments: ["hifu", "ultherapy", "radiofrequency"],
      faqs: [
        {
          q: "钛提升可以维持多久？",
          a: "因人而异，而且不是永久的。皮肤会继续老化，所以诊所一般以月来说。有些诊所会建议第一个疗程之后单次维持。",
        },
        {
          q: "嘴边肉下垂，适合做钛提升吗？",
          a: "初期、轻微的可能有帮助。如果下垂明显或皮肤多出很多，通常不够，可以向医生了解其他选择，包括手术。",
        },
        {
          q: "亚洲人的皮肤做钛提升安全吗？",
          a: "参数保守、配合冷却，可以用在亚洲人的皮肤上。主要担心的是反黑，刚晒黑或有黄褐斑的人比较容易发生。刚晒黑要等肤色恢复，有黄褐斑可能要换别的疗程。",
        },
        {
          q: "钛提升和 HIFU 一样吗？",
          a: "不一样。钛提升用激光，加热皮肤和紧贴在下面的一层；HIFU 用聚焦超声波，作用在更深的点。",
        },
        {
          q: "留胡子的男士可以做钛提升吗？",
          a: "可以，但激光经过的地方，毛发可能变细或不再长。想保留胡子要先告诉医生，可以避开或换别的疗程。",
        },
      ],
    },
    {
      // kt151, see the English entry for sources. Published 1 January 2027; doctor review
      // pending.
      slug: "profhilo",
      title: "Profhilo 是什么？打完每周会怎样，和 Structura 有什么不同",
      seoTitle: "Profhilo 是什么？时间、次数与 Structura 分别 | Kaiteki",
      description:
        "Profhilo 适合干燥或有点松的皮肤。说明从当天到第三个月会有什么变化、要打几次、和 Profhilo Structura 有什么不同、风险，以及哪些人适合。",
      category: "Device & Injectables",
      author: "",
      authorName: "Kaiteki Skin Aesthetic Clinic",
      reviewPending: true,
      publishedAt: "2027-01-01",
      readingMinutes: 3,
      leadAnswer:
        "Profhilo 是会在皮肤里散开的玻尿酸注射，用于干燥或轻微松弛的皮肤。小鼓包约一天消退，大约一个月后打第二次，两到三个月时再判断变化。它不能填补凹陷，也不能提起下垂的皮肤。适不适合由医生评估，效果因人而异。",
      concerns: ["fine-lines-wrinkles", "aging"],
      treatments: ["skin-booster"],
      technology: ["profhilo"],
      faqs: [
        {
          q: "Profhilo 是填充剂吗？",
          a: "一般来说不算。两者都是玻尿酸，但填充剂是能撑住形状、增加容量的凝胶；Profhilo 会散开，用来改善肤质。",
        },
        {
          q: "打 Profhilo 会痛吗？",
          a: "大多数人觉得每个点刺一下，每边约五个点。可以先敷麻药膏，压痛通常一两天内消失。",
        },
        {
          q: "打完 Profhilo 可以马上上班吗？",
          a: "通常可以，只要你不介意一两天的小鼓包和可能的瘀青。剧烈运动、桑拿和揉脸，按医生建议的时间避免。",
        },
        {
          q: "Profhilo Structura 是做什么的？",
          a: "针对脸侧、耳朵前方支撑力开始变少的情况。它比 Profhilo 浓、打得更深，不适合很深的凹陷或皮肤多出很多的人。",
        },
        {
          q: "脸上有填充剂，还可以打 Profhilo 吗？",
          a: "很多时候可以，但医生要知道打在哪里、是什么、什么时候打的。通常会安排在不同部位或不同日子。",
        },
      ],
    },
    {
      // kt154, see the English entry for sources. Published 1 January 2027; doctor review
      // pending.
      slug: "skin-bumps",
      title: "脸上长小颗粒，不是痘痘？教你分辨是哪一种",
      seoTitle: "脸上长小颗粒不是痘痘？10种情况对照表 | Kaiteki",
      description:
        "脸上长小颗粒又不像痘痘？用位置、触感和会不会痒来分辨：闭口粉刺、脂肪粒、汗管瘤、真菌痘、痱子、扁平疣等，并说明在家可以怎么做、哪些要尽快给医生检查。",
      category: "Skin Concerns",
      author: "",
      authorName: "Kaiteki Skin Aesthetic Clinic",
      reviewPending: true,
      publishedAt: "2027-01-01",
      readingMinutes: 4,
      leadAnswer:
        "脸上的小颗粒如果不是痘痘，最常见的是闭口粉刺、脂肪粒、痱子或马拉色菌毛囊炎。眼周硬硬的小白点多半是脂肪粒；额头大小一致又会痒的，多半和酵母菌有关。如果有一颗会变大、流血、像珍珠发亮或一直不愈合，要尽快看医生。",
      concerns: ["acne", "skin-tags-moles"],
      faqs: [
        {
          q: "为什么脸上突然长很多小颗粒？",
          a: "通常有诱因：天气热和流汗、新产品、口罩、抗生素或类固醇药膏。先回到最简单的保养；如果扩散、发痒或两周左右都没有缓和，就看医生。",
        },
        {
          q: "真菌痘长什么样子？",
          a: "很多大小差不多的小颗粒，常常会痒，长在额头、发际线、胸口或背部，几乎没有黑头。它是毛囊里的酵母菌引起的，要用抗真菌治疗，不是祛痘药膏。",
        },
        {
          q: "脸上的小颗粒可以挤吗？",
          a: "最好不要。大多数里面没有东西可以挤，挤了可能感染、留疤，或留下好几个月的深色印。",
        },
        {
          q: "小颗粒会自己消失吗？",
          a: "有些会。痱子凉下来几天就退，脂肪粒可能几周到几个月消失。汗管瘤和皮脂腺增生通常会一直在，疣则可能随时间消退。",
        },
        {
          q: "脸上的小颗粒会是皮肤癌吗？",
          a: "少见，但有可能。如果单独一颗像珍珠发亮、变大、容易流血，或有一直不好的伤口，要尽快检查。",
        },
      ],
    },
    {
      // kt150, see the English entry for sources. Published 1 January 2027; doctor review
      // pending.
      slug: "mounjaro",
      title: "Mounjaro 是什么？哪些人不能用、有什么副作用",
      seoTitle: "Mounjaro 是什么？副作用与不适合人群 | Kaiteki",
      description:
        "介绍处方药 Mounjaro（替尔泊肽）：它怎么起作用、在马来西亚由谁决定能不能用、哪些人不能用、常见和严重的副作用，以及哪些征兆要立刻去医院。",
      category: "Weight & Wellness",
      author: "",
      authorName: "Kaiteki Skin Aesthetic Clinic",
      reviewPending: true,
      hideBooking: true,
      publishedAt: "2027-01-01",
      readingMinutes: 4,
      leadAnswer:
        "Mounjaro 是替尔泊肽的品牌名，每周注射一次，必须有医生处方。它用于 2 型糖尿病，也用于部分成人的体重管理，并要配合饮食和运动。它不适合每个人，肠胃副作用很常见；出现严重腹痛或视力突然丧失，要立刻去医院。",
      faqs: [
        {
          q: "Mounjaro 在马来西亚有注册吗？",
          a: "有。它是处方药，必须先由注册医生评估。任何药物的 MAL 注册号，都可以在 NPRA 网站查询。",
        },
        {
          q: "Mounjaro 和胰岛素一样吗？",
          a: "不一样。两者都是皮下注射，但替尔泊肽作用于肠道激素受体。如果同时使用胰岛素或某些降糖药，低血糖的风险会更高，医生可能要调整那些药。",
        },
        {
          q: "Mounjaro 最严重的副作用是什么？",
          a: "严重的情况不常见，包括胰腺炎、胆囊问题、严重过敏、脱水引起的肾损伤，以及罕见的视力突然丧失。剧烈腹痛、视力突然改变或呼吸困难，都要去急诊。",
        },
        {
          q: "只想瘦几公斤，可以用 Mounjaro 吗？",
          a: "单凭这一点，通常不足以开药。医生会看你的体重、健康状况和风险。调整饮食、运动、睡眠，或者不治疗，可能更合适。",
        },
        {
          q: "怀孕或哺乳期间可以用 Mounjaro 吗？",
          a: "怀孕期间不使用，开始备孕前至少一个月要停药。哺乳的话先问医生。如果用药期间发现怀孕，要马上联系医生。",
        },
      ],
    },
    {
      // kt135, see the English entry for sources. Published 1 January 2027; doctor review
      // pending.
      slug: "rejuran-healer",
      title: "Rejuran Healer 是什么？作用、四种类型和哪些人不适合",
      seoTitle: "Rejuran Healer 是什么？HB、i、S 怎么选 | Kaiteki",
      description:
        "Rejuran Healer 是用三文鱼 DNA 制成的水光类针剂。本文说明它能改善什么、不能做什么，Healer、HB、i、S 四种有什么分别，以及谁要避免。",
      category: "Device & Injectables",
      author: "",
      authorName: "Kaiteki Skin Aesthetic Clinic",
      reviewPending: true,
      publishedAt: "2027-01-01",
      readingMinutes: 3,
      leadAnswer:
        "Rejuran Healer 是用提纯三文鱼 DNA（多核苷酸）制成的水光类针剂，以许多小针点打进皮肤，用来改善细纹、粗糙和脆弱的屏障，变化是慢慢出现的。HB 加了玻尿酸，适合偏干的皮肤；i 用于眼周薄皮；S 用于凹疤。对鱼过敏或怀孕的人可能不适合。",
      concerns: ["fine-lines-wrinkles", "enlarged-pores", "acne-scars"],
      treatments: ["skin-booster"],
      technology: ["rejuran"],
      faqs: [
        {
          q: "Rejuran 的效果能维持多久？",
          a: "没有固定时间。变化在几个星期内出现，之后会随皮肤老化慢慢减退。很多人先做几次，之后如果医生觉得值得，每隔几个月补一次。",
        },
        {
          q: "打 Rejuran 会痛吗？",
          a: "就算敷了麻药膏也会刺痛，因为针点很多。眼下和上唇通常最敏感。HB 本身含有局部麻药。",
        },
        {
          q: "对海鲜过敏可以打 Rejuran 吗？",
          a: "要先告诉医生。Rejuran 来自三文鱼，对鱼过敏的人通常不建议打。对虾蟹过敏是另一种过敏，但医生也可能建议你不要打。还没和医生谈清楚之前，不要打。",
        },
        {
          q: "Rejuran 可以治疗痘疤吗？",
          a: "它可能让浅的凹疤柔和一点，Rejuran S 就是为这个用途做的。又深又窄的疤，通常要按类型选择其他治疗。",
        },
        {
          q: "Rejuran 和填充剂一样吗？",
          a: "不一样。填充剂增加体积，可以改变轮廓。Rejuran 是为了改善皮肤本身，不能填平凹陷。",
        },
      ],
    },
    {
      // kt138, see the English entry for sources. Published 1 January 2027; doctor review
      // pending.
      slug: "accutane-malaysia",
      title: "马来西亚 Accutane（异维A酸）：谁能开、副作用与安全须知",
      seoTitle: "Accutane 异维A酸：副作用、谁能开药 | Kaiteki",
      description:
        "马来西亚的 Accutane（异维A酸）：治疗哪种痘痘、为什么只有皮肤科专科医生能开、怀孕禁忌、常见与严重副作用、抽血检查，以及什么情况要马上就医。",
      category: "Skin Concerns",
      author: "",
      authorName: "Kaiteki Skin Aesthetic Clinic",
      reviewPending: true,
      hideBooking: true,
      publishedAt: "2027-01-01",
      readingMinutes: 4,
      leadAnswer:
        "Accutane 是异维A酸的品牌名，是用于其他治疗无效的严重痘痘的处方胶囊。在马来西亚，只有皮肤科专科医生可以开。怀孕期间绝对不能吃。嘴唇和皮肤干燥非常常见。抽血、检查情绪和可靠避孕，都是治疗的一部分。",
      concerns: ["acne", "acne-scars"],
      faqs: [
        {
          q: "在马来西亚，没有处方可以买 Accutane 吗？",
          a: "不可以。异维A酸是处方药，用于皮肤病只能由皮肤科专科医生开。网上不要求处方的胶囊，可能是假药，也可能对你不安全。",
        },
        {
          q: "Accutane 要吃多久？",
          a: "一般是几个月。皮肤科专科医生会根据皮肤、副作用和抽血结果决定。吃完最后一颗之后，皮肤还可能继续改善几个星期。",
        },
        {
          q: "吃完 Accutane，痘痘会复发吗？",
          a: "有可能。很多人可以长时间不再长，但有些人之后还需要治疗。请问医生停药后要用什么来维持。",
        },
        {
          q: "准备要孩子的男性可以吃 Accutane 吗？",
          a: "目前的建议认为，精液里的含量太低，不足以伤害胎儿。治疗期间和停药后一个月内，不要把药分给别人，也不要捐血。如果担心，请问皮肤科专科医生。",
        },
        {
          q: "在马来西亚，谁可以开 Accutane？",
          a: "用于皮肤病时，只有国家专科医生名册上的皮肤科专科医生，或政府医疗机构的皮肤科专科医生可以开。预约之前，先在名册上查医生的名字。全科医生可以把你转介到政府皮肤专科门诊。",
        },
      ],
    },
  ],
  ms: [
    {
      // kt129 · BM edition on "kulit glowing" (170/mo, SD 9; kulit muka glowing
      // 140, muka glowing 110). SERP: HelloDoktor, theAsianparent, lifestyle
      // titles, no festive angle. See the English entry for sources.
      slug: "glowing-skin-before-chinese-new-year",
      image:
        "https://cdn.kaiteki.my/blog/glowing-skin-before-chinese-new-year/glowing-skin-before-chinese-new-year-cover.png",
      imageAlt:
        "Ilustrasi garis seorang wanita menekan pelembap ke pipinya, dengan pipi dan dahi berlorek",
      title: "Cara dapatkan kulit glowing sebelum Tahun Baru Cina: pelan enam minggu",
      seoTitle: "Pelan Kulit Glowing Sebelum Tahun Baru Cina | Kaiteki",
      description:
        "Pelan enam minggu untuk kulit glowing sebelum Tahun Baru Cina 2027: penjagaan di rumah, dan bila perlu buat setiap rawatan klinik supaya kulit sempat pulih.",
      category: "Skincare",
      author: "dr-jade",
      reviewedBy: "dr-lucas-chew",
      publishedAt: "2026-12-06",
      readingMinutes: 6,
      leadAnswer:
        "Mulakan kira-kira enam minggu sebelum Tahun Baru Cina, yang jatuh pada 6 Februari 2027. Di rumah, cukup dengan pelindung matahari setiap hari, pencuci yang lembut dan pelembap, dan jangan cuba produk baharu dalam dua minggu terakhir. Di klinik, ikut tempoh pemulihan: laser dan skin booster dahulu, facial paling akhir, kira-kira seminggu sebelum. Hasil berbeza bagi setiap individu.",
      concerns: ["pigmentation"],
      treatments: ["skin-booster", "pico-laser", "facial-treatments", "vascular-pigment-laser"],
      technology: ["rejuran", "profhilo", "hydrafacial", "silkpeel"],
      related: ["after-facial-laser-aftercare", "skin-booster-vs-microneedling", "melasma-vs-pigmentation"],
      faqs: [
        {
          q: "Bagaimana nak dapatkan kulit glowing seminggu sebelum Tahun Baru Cina?",
          a: "Kekalkan rutin yang kulit anda sudah biasa: pelindung matahari, pencuci lembut dan pelembap, tidur dan air. Facial tanpa tempoh pemulihan kira-kira seminggu sebelum boleh membersihkan permukaan kulit. Sudah terlambat untuk memulakan laser atau suntikan.",
        },
        {
          q: "Berapa lama sebelum Tahun Baru Cina patut buat laser?",
          a: "Untuk Pico Laser, sesi terakhir sebaiknya kira-kira tiga minggu sebelum, supaya kulit yang mengelupas sempat pulih. Laser resurfacing yang lebih kuat lebih sesuai dibuat selepas cuti.",
        },
        {
          q: "Bolehkah buat skin booster sebelum Tahun Baru Cina?",
          a: "Boleh, jika masa mencukupi. Benjolan kecil biasanya hilang dalam sehari dua, tetapi lebam mungkin lebih lama, jadi sesi terakhir sebaiknya kira-kira dua minggu sebelum. Skin booster dibuat sebagai kursus, jadi mulakan awal.",
        },
        {
          q: "Patutkah saya cuba serum baharu sebelum Tahun Baru Cina?",
          a: "Hanya jika masih ada sekurang-kurangnya empat minggu. Tambah satu produk pada satu masa dan buat ujian tampalan. Jangan cuba apa-apa yang baharu dalam dua minggu terakhir.",
        },
        {
          q: "Selamatkah buat facial sehari sebelum Tahun Baru Cina?",
          a: "Lebih baik buat kira-kira seminggu sebelum. Cabutan boleh meninggalkan sedikit kemerahan atau jerawat, dan seminggu memberi masa untuk ia reda.",
        },
      ],
    },
    {
      // kt105 · BM lead piece: pantang selepas laser muka (docs/18 §6 Q7).
      slug: "after-facial-laser-aftercare",
      image: "https://cdn.kaiteki.my/blog/after-facial-laser-aftercare/after-facial-laser-aftercare-cover.png",
      imageAlt:
        "Ilustrasi garis seorang lelaki menepuk pelembap perlahan-lahan pada pipinya, dengan kedua-dua pipi diwarnakan merah jambu",
      category: "Treatments Explained",
      author: "dr-say-wei-xian",
      reviewedBy: "dr-hong-peiyi",
      publishedAt: "2026-11-09",
      readingMinutes: 3,
      concerns: ["pigmentation", "melasma"],
      treatments: ["pico-laser", "resurfacing-laser"],
      title: "Pantang selepas laser muka: apa yang perlu dielakkan, dan apa yang mitos",
      seoTitle: "Pantang Selepas Laser Muka: Apa Perlu Dielakkan | Kaiteki",
      description:
        "Pantang selepas laser muka yang benar-benar penting: matahari, haba, produk aktif dan kudis. Juga mitos kicap dan makanan, serta bila perlu hubungi doktor.",
      leadAnswer:
        "Pantang selepas laser muka yang paling penting ialah melindungi kulit daripada matahari dan haba, berhenti sementara produk aktif seperti retinoid dan asid, dan tidak mengopek kudis halus. Tempoh pantang bergantung pada jenis laser. Kicap, telur dan makanan gelap tidak menggelapkan kulit selepas laser.",
      faqs: [
        { q: "Bolehkah saya makan kicap selepas laser muka?", a: "Boleh. Kicap atau makanan gelap tidak menggelapkan kulit selepas laser." },
        { q: "Berapa lama perlu pakai pelindung matahari selepas laser?", a: "Setiap hari, dan teruskan selepas kulit pulih, kerana matahari ialah punca utama pigmentasi kembali." },
        { q: "Bila boleh pakai solekan semula selepas laser?", a: "Apabila kemerahan reda dan kulit tidak luka. Doktor akan beritahu untuk rawatan anda." },
        { q: "Bolehkah saya bersenam selepas laser muka?", a: "Aktiviti ringan biasanya boleh. Elak senaman berat dan haba untuk tempoh yang doktor tetapkan." },
      ],
    },
    {
      // kt127 · BM lead "cara hilangkan double chin" (390–480/mo MY) with "dagu
      // berlapis" (50/mo). See the English entry in content/data/blog.ts for sources.
      // Onda Face is named but not linked: /ms/technology/onda-face is still a draft.
      slug: "double-chin",
      image:
        "https://cdn.kaiteki.my/blog/double-chin/double-chin-cover.png",
      imageAlt:
        "Ilustrasi garis seorang wanita dari sisi, dengan kawasan bawah dagu berlorek",
      title: "Cara hilangkan double chin (dagu berlapis) tanpa pembedahan",
      seoTitle: "Cara Hilangkan Double Chin Tanpa Pembedahan | Kaiteki",
      description:
        "Cara hilangkan double chin (dagu berlapis) tanpa pembedahan: kenal pasti punca lemak, kulit kendur atau bentuk dagu, dan pilihan seperti fat freezing dan HIFU.",
      category: "Skin Concerns",
      author: "dr-lim-xiao-chien",
      reviewedBy: "dr-william-yap",
      publishedAt: "2026-12-06",
      readingMinutes: 6,
      leadAnswer:
        "Cara mengurangkan double chin tanpa pembedahan bergantung pada puncanya. Poket lemak mungkin berkurang dengan penurunan berat badan, fat freezing atau kontur gelombang mikro; kulit kendur dengan HIFU atau radiofrekuensi; dagu yang ke belakang dengan filler. Senaman dagu tidak menyasarkan lemak itu. Doktor memeriksa dahulu, dan hasilnya berbeza.",
      concerns: ["face-contouring", "face-lifting"],
      treatments: ["fat-freezing", "microwave-contouring", "hifu", "radiofrequency", "dermal-fillers"],
      technology: ["coolsculpting", "cooltech", "ultracel-q", "lifthera"],
      faqs: [
        {
          q: "Bolehkah double chin hilang sendiri?",
          a: "Jika kebanyakannya lemak yang bertambah bersama berat badan, ia mungkin berkurang apabila berat badan turun. Kepenuhan akibat kulit kendur atau bentuk dagu tidak berubah mengikut berat badan.",
        },
        {
          q: "Kenapa saya ada dagu berlapis walaupun kurus?",
          a: "Genetik mempengaruhi di mana lemak disimpan, dan dagu yang kecil atau ke belakang atau kulit kendur boleh membuatkan kawasan itu nampak penuh pada sebarang berat. Doktor boleh tentukan yang mana berkaitan dengan anda.",
        },
        {
          q: "Adakah senaman double chin berkesan?",
          a: "Ia mungkin membantu postur dan tonus otot, tetapi menyenamkan kawasan itu tidak membakar lemak di bawah dagu secara khusus.",
        },
        {
          q: "Fat freezing atau HIFU, mana lebih sesuai untuk double chin?",
          a: "Kedua-duanya merawat perkara berbeza. Fat freezing untuk poket lemak yang boleh dicubit, dan HIFU untuk kulit kendur. Banyak kes double chin melibatkan kedua-duanya, dan doktor menentukan yang mana dirawat dahulu.",
        },
        {
          q: "Bolehkah double chin kembali selepas rawatan?",
          a: "Boleh. Fat freezing mengurangkan sel lemak yang dirawat, tetapi sel lemak yang tinggal masih boleh membesar jika berat badan naik, dan kulit terus menua, jadi kesan pengetatan biasanya memerlukan sesi susulan. Hasilnya berbeza bagi setiap individu, dan doktor akan menerangkan apa yang boleh dijangka.",
        },
      ],
    },
    {
      // kt106, see the English entry in content/data/blog.ts for sources. kt153, see the English
      // entry. Published 1 January 2027; doctor review pending.
      slug: "melasma-vs-pigmentation",
      image: "https://cdn.kaiteki.my/blog/melasma-vs-pigmentation/melasma-vs-pigmentation-cover.png",
      imageAlt:
        "Ilustrasi garis seorang wanita memeriksa pipinya dengan cermin tangan, dengan beberapa tompok lembut di pipi atas diwarnakan merah jambu",
      title: "Jeragat muka: jenis, punca dan bezanya dengan pigmentasi lain",
      seoTitle: "Jeragat Muka: Jenis & Beza dengan Pigmentasi | Kaiteki",
      description: "Jeragat muka ada beberapa jenis: melasma, bintik halus, jeragat matahari, Hori dan bekas jerawat. Cara membezakannya, dan kenapa ia penting sebelum laser.",
      category: "Skin Concerns",
      author: "",
      authorName: "Kaiteki Skin Aesthetic Clinic",
      reviewPending: true,
      publishedAt: "2026-11-09",
      updatedAt: "2027-01-01",
      readingMinutes: 5,
      leadAnswer: "Jeragat muka ialah tompok perang di wajah. Doktor biasanya maksudkan melasma: tompok bertepi lembut dan sepadan di kedua-dua pipi, atas bibir atau dahi. Ramai juga memanggil bintik halus, bintik matahari dan bekas jerawat sebagai jeragat. Puncanya termasuk matahari, hormon, keturunan dan keradangan. Setiap jenis dirawat secara berbeza, jadi biar doktor sahkan jenisnya sebelum sebarang laser.",
      concerns: ["melasma", "pigmentation", "acne"],
      treatments: ["pico-laser"],
      faqs: [
        {
          q: "Jeragat dalam bahasa Inggeris apa?",
          a: "Tiada satu perkataan yang tepat. Doktor biasanya menterjemahkannya sebagai \"melasma\". Jika yang dimaksudkan bintik kecil sejak kanak-kanak, perkataannya \"freckles\". Bintik kerana matahari ialah \"sun spots\", dan bekas jerawat ialah \"post-acne marks\".",
        },
        {
          q: "Adakah jeragat sama dengan pigmentasi?",
          a: "Jeragat ialah satu jenis pigmentasi. Pigmentasi juga termasuk tompok matahari, bintik dan tanda gelap selepas jerawat atau kerengsaan.",
        },
        {
          q: "Macam mana nak tahu ini jeragat atau tompok matahari?",
          a: "Jeragat biasanya membentuk tompok sepadan bertepi lembut di kedua-dua pipi atau atas bibir. Tompok matahari pula bintik berasingan bertepi jelas. Doktor boleh mengesahkannya, kadangkala dengan pembesaran.",
        },
        {
          q: "Laser boleh buat jeragat makin teruk ke?",
          a: "Boleh, jika mesin atau tetapan yang salah digunakan. Sebab itu jeragat dikenal pasti dahulu dan dirawat dengan berhati-hati.",
        },
        {
          q: "Tanda gelap selepas jerawat boleh hilang sendiri ke?",
          a: "Selalunya ia pudar dalam beberapa bulan selepas jerawat reda, terutama dengan pelindung matahari setiap hari. Kulit lebih gelap mungkin mengambil masa lebih lama.",
        },
        {
          q: "Jeragat boleh hilang sepenuhnya ke?",
          a: "Jeragat melasma dikawal, bukan dihilangkan buat selamanya. Ia boleh menjadi lebih pudar dengan pelindung matahari setiap hari dan rawatan yang sesuai, tetapi cenderung kembali. Bekas jerawat selalunya pudar dengan masa, manakala bintik matahari biasanya kekal lebih lama.",
        },
      ],
    },
    {
      // kt126 · biji milia (210/mo, SD 15, Ubersuggest MY ms, 16 Dec 2026); also milia seed
      // (1,600/13) and bintik putih di muka (140/15). See the English entry for sources and
      // open points. Author and reviewer (Dr Chang Chee Seong) proposed; reviewedBy waits
      // for a real review.
      slug: "milia-seeds",
      image: "https://cdn.kaiteki.my/blog/milia-seeds/milia-seeds-cover.png",
      imageAlt:
        "Ilustrasi garis seorang wanita dengan bintik putih kecil di bawah kedua-dua mata, kawasan itu diwarnakan merah jambu",
      title: "Biji milia pada muka: punca, beza dengan bintik lain, dan cara doktor membuangnya",
      seoTitle: "Biji Milia pada Muka: Punca & Cara Doktor Buang | Kaiteki",
      description:
        "Apa itu biji milia, puncanya, beza dengan syringoma dan whitehead, sebab ia tidak patut dipicit, dan cara doktor membuang milia seed di muka dan bawah mata.",
      category: "Skin Concerns",
      author: "dr-teresa-tan",
      publishedAt: "2026-12-16",
      readingMinutes: 8,
      leadAnswer:
        "Biji milia ialah sista kecil yang terbentuk apabila keratin, sejenis protein kulit, terperangkap di bawah permukaan. Ia tidak berbahaya dan tiada bukaan, jadi memicitnya tidak berkesan. Selepas memastikan jenisnya, doktor biasanya membuka kulit di atas setiap bintik dengan jarum steril lalu mengeluarkan isinya.",
      concerns: ["skin-tags-moles"],
      related: ["darkening-after-laser", "after-facial-laser-aftercare", "eye-bags"],
      faqs: [
        {
          q: "Bagaimana cara hilangkan biji milia?",
          a: "Mulakan dengan pemeriksaan doktor untuk memastikan ia memang milia. Ia boleh dibiarkan, kerana sesetengahnya hilang dalam beberapa minggu hingga bulan. Jika ia mengganggu anda, doktor boleh membuka kulit di atasnya dengan jarum steril dan mengeluarkan isinya. Jangan picit atau cucuk sendiri.",
        },
        {
          q: "Bolehkah pimple patch membuang milia?",
          a: "Tidak. Pimple patch menyerap cecair daripada jerawat yang terbuka atau meradang. Milia ialah isi yang kering dan padat di bawah kulit yang tertutup, jadi tiada apa yang boleh diserap.",
        },
        {
          q: "Adakah krim mata menyebabkan milia?",
          a: "Krim yang pekat mungkin menyumbang bagi sesetengah orang, terutamanya di sekeliling mata. Jika bintik baharu asyik muncul di tempat anda menyapunya, cuba produk yang lebih ringan. Milia juga boleh tumbuh tanpa apa-apa produk.",
        },
        {
          q: "Bolehkah retinol atau asid salisilik menghilangkan milia?",
          a: "Ia mungkin membantu sel kulit mati gugur dengan lebih sekata, tetapi jarang menghilangkan milia yang sudah terbentuk. Kebanyakannya terlalu kuat untuk kelopak mata. Retinoid tidak digunakan semasa hamil. Tanya doktor sebelum menggunakannya dekat mata.",
        },
        {
          q: "Bolehkah Hydrafacial membuang milia?",
          a: "Tidak. Hydrafacial membersihkan permukaan kulit dan liang yang terbuka, sedangkan milia berada di bawah kulit yang tertutup. Ia mungkin sesuai untuk kulit yang mudah tersumbat, tetapi bukan rawatan untuk milia.",
        },
        {
          q: "Sakitkah buang biji milia?",
          a: "Kebanyakan orang merasa cucukan yang sekejap pada setiap bintik. Krim kebas mungkin disapu dahulu, terutamanya jika bilangannya banyak atau dekat dengan mata. Kawasan itu mungkin sedikit pedih selama sehari dua.",
        },
      ],
    },
    {
      // kt107, see the English entry in content/data/blog.ts for sources.
      slug: "darkening-after-laser",
      image: "https://cdn.kaiteki.my/blog/darkening-after-laser/darkening-after-laser-cover.png",
      imageAlt:
        "Ilustrasi garis seorang wanita meletakkan hujung jarinya pada pipi, dengan satu kawasan pipi diwarnakan merah jambu",
      title: "Kulit gelap selepas laser: kenapa ia berlaku pada kulit Asia dan apa perlu dibuat",
      seoTitle: "Kulit Gelap Selepas Laser: Punca & Apa Perlu Buat | Kaiteki",
      description: "Kulit menjadi gelap selepas laser biasanya hiperpigmentasi pasca-keradangan. Kenapa ia berlaku pada kulit Asia, beza dengan melasma, dan apa perlu dibuat.",
      category: "Skin Concerns",
      author: "dr-chloe-wan",
      reviewedBy: "dr-teresa-tan",
      publishedAt: "2026-11-09",
      readingMinutes: 3,
      leadAnswer: "Kulit gelap selepas laser biasanya hiperpigmentasi pasca-keradangan, iaitu tindak balas kulit terhadap keradangan, dan ia lebih kerap pada kulit Asia dan kulit lebih gelap. Perlindungan matahari setiap hari dan rutin lembut didahulukan, kemudian rawatan di bawah doktor. Ia biasanya pudar dalam beberapa bulan.",
      concerns: ["pigmentation", "melasma"],
      treatments: ["pico-laser"],
      related: ["after-facial-laser-aftercare"],
      faqs: [
        {
          q: "Adakah kulit gelap selepas laser kekal?",
          a: "Biasanya tidak. Dengan perlindungan matahari dan penjagaan, ia cenderung mencerah dalam beberapa bulan, walaupun tempohnya berbeza dan sesetengah tompok memerlukan rawatan.",
        },
        {
          q: "Perlukah saya buat laser lagi untuk menghilangkan kulit gelap?",
          a: "Bukan dengan segera. Lebih banyak haba boleh menjadikannya lebih gelap. Doktor mungkin mempertimbangkan laser bertenaga rendah kemudian, jika rawatan topikal tidak mencukupi.",
        },
        {
          q: "Bolehkah saya guna krim pemutih untuk kulit gelap selepas laser?",
          a: "Hanya yang disyorkan oleh doktor. Krim tidak berdaftar boleh mengandungi merkuri, hidrokuinon atau tretinoin yang merengsa kulit dan memburukkan warna gelap.",
        },
        {
          q: "Bagaimana nak tahu sama ada ia melasma atau kesan laser?",
          a: "Melasma membentuk tompok simetri di kedua-dua pipi, dahi atau atas bibir, manakala kulit gelap selepas laser mengikut kawasan yang dirawat. Doktor perlu memeriksa untuk membezakannya.",
        },
      ],
    },
    {
      // kt132 · kecilkan rahang / otot rahang besar (Ubersuggest: no BM volume;
      // the BM results page is "botox rahang" reels, which the ⚑Y flag rules
      // out as copy). Toksin botulinum / suntikan pelemas otot only. See the
      // English entry in content/data/blog.ts for sources.
      slug: "masseter-toxin",
      image:
        "https://cdn.kaiteki.my/blog/masseter-toxin/masseter-toxin-cover.png",
      imageAlt:
        "Ilustrasi garis seorang wanita meletakkan hujung jari di bawah rahang, dengan otot rahang di kedua-dua belah berlorek",
      title: "Suntikan kecilkan rahang (otot masseter): siapa sesuai dan siapa tidak",
      seoTitle: "Suntikan Kecilkan Rahang: Siapa Sesuai & Tidak | Kaiteki",
      description:
        "Bagaimana suntikan pelemas otot pada otot masseter boleh membantu rahang yang lebar, siapa sesuai dan siapa tidak, bila perubahan berlaku, dan risikonya.",
      category: "Device & Injectables",
      author: "dr-jeremy-low",
      reviewedBy: "dr-yeong-bin",
      publishedAt: "2026-12-06",
      readingMinutes: 6,
      leadAnswer:
        "Suntikan pelemas otot ke dalam masseter, iaitu otot mengunyah di belakang rahang, boleh membantu merampingkan muka bahagian bawah secara beransur-ansur jika otot itulah punca rahang lebar. Ia tidak membantu jika puncanya lemak, kulit kendur atau tulang. Toksin botulinum ialah ubat preskripsi, jadi doktor memeriksa rahang anda dahulu, dan kesannya sementara.",
      concerns: ["face-contouring", "face-lifting"],
      treatments: ["botulinum-toxin", "fat-freezing", "hifu", "dermal-fillers"],
      faqs: [
        {
          q: "Adakah suntikan masseter mengubah bentuk muka saya?",
          a: "Boleh, jika otot itu memang menambah kelebaran di belakang rahang. Otot bekerja dengan kurang kuat dan saiznya berkurang perlahan-lahan dalam beberapa minggu, yang boleh melembutkan garis muka dari depan. Jika puncanya kebanyakan lemak, kulit kendur atau tulang, ia tidak akan berubah.",
        },
        {
          q: "Berapa lama sebelum saya nampak perbezaan?",
          a: "Otot mula kurang aktif dalam beberapa hari hingga kira-kira dua minggu. Sebarang perubahan pada kelebaran berlaku perlahan-lahan dalam minggu-minggu selepas itu, dan berbeza antara individu. Doktor menilai semula anda sebelum langkah seterusnya diputuskan.",
        },
        {
          q: "Berapa lama kesannya bertahan?",
          a: "Kesannya sementara. Dalam beberapa bulan berikutnya, isyarat saraf kembali perlahan-lahan dan otot kembali aktif seperti biasa, jadi rawatan ialah kitaran berulang. Kekerapannya bergantung pada dos dan tindak balas anda, dan diputuskan semasa temu janji susulan, bukan mengikut jadual tetap.",
        },
        {
          q: "Adakah ia menyebabkan muka kendur?",
          a: "Suntikan itu sendiri tidak mengendurkan kulit. Tetapi jika kulit kendur sudah sedia ada, otot di bawahnya yang mengecil boleh menjadikan kekenduran itu lebih ketara, dan itulah salah satu sebab doktor memeriksa kulit di sepanjang rahang dahulu.",
        },
        {
          q: "Adakah ia menjejaskan cara saya makan?",
          a: "Sesetengah orang rasa mengunyah makanan yang keras atau liat lebih memenatkan untuk seketika, atau rasa lenguh sedikit. Biasanya ia sementara. Jika anda sukar menelan, bercakap atau bernafas, hubungi klinik atau dapatkan rawatan perubatan dengan segera.",
        },
        {
          q: "Bolehkah ia membantu tabiat mengisar gigi?",
          a: "Ia mungkin mengurangkan kekuatan otot rahang mengetap selagi kesannya ada, dan sesetengah orang mendapati rahang yang tegang atau lenguh terasa lebih lega. Ia tidak menghentikan tabiat itu atau melindungi gigi dengan sendirinya, jadi sebarang punca pergigian dinilai serentak, biasanya bersama doktor gigi anda. Beritahu semasa konsultasi jika anda bangun dengan rahang sakit, kerap sakit kepala atau gigi yang haus.",
        },
      ],
    },
    {
      // kt108, see the English entry in content/data/blog.ts for sources. kt139, see the English
      // entry. Published 1 January 2027; doctor review pending.
      slug: "nasolabial-folds",
      image: "https://cdn.kaiteki.my/blog/nasolabial-folds/nasolabial-folds-cover.png",
      imageAlt:
        "Ilustrasi garis seorang wanita memegang cermin tangan dan menyentuh pipinya, dengan garis dari hidung ke hujung mulut diwarnakan merah jambu",
      title: "Cara hilangkan garis senyuman: punca, penjagaan di rumah dan rawatan",
      seoTitle: "Cara Hilangkan Garis Senyum di Pipi & Puncanya | Kaiteki",
      description: "Garis senyuman di pipi semakin dalam? Kenali puncanya dengan cermin, apa yang membantu di rumah, rawatan untuk setiap punca, dan risiko filler di kawasan ini.",
      category: "Skin Concerns",
      author: "",
      authorName: "Kaiteki Skin Aesthetic Clinic",
      reviewPending: true,
      publishedAt: "2026-11-09",
      updatedAt: "2027-01-01",
      readingMinutes: 4,
      leadAnswer: "Garis senyuman ialah lipatan normal tempat pipi bertemu bibir, jadi rawatan boleh melembutkan garis yang semakin dalam tetapi tidak menghilangkannya. Punca menentukan pelan: isipadu pipi berkurang, tisu turun atau kulit kendur. Pilihan termasuk filler, bio-stimulator dan rawatan tenaga, dan filler di kawasan ini ada risiko vaskular yang diketahui.",
      concerns: ["fine-lines-wrinkles", "face-lifting"],
      treatments: ["dermal-fillers", "bio-stimulator", "hifu", "ultherapy", "radiofrequency"],
      technology: ["sculptra", "radiesse"],
      faqs: [
        {
          q: "Bolehkah garis senyuman dihilangkan sepenuhnya?",
          a: "Tidak. Garis senyuman ialah struktur normal tempat pipi bertemu bibir. Rawatan bertujuan melembutkan garis yang semakin dalam, dan wajah tanpa garis langsung tidak akan kelihatan semula jadi.",
        },
        {
          q: "Adakah filler disuntik terus ke dalam garis senyuman?",
          a: "Tidak semestinya. Jika garis menjadi dalam kerana pipi di atasnya kehilangan isipadu, sokongan selalunya diletakkan di pipi, bukan dalam garis. Doktor memutuskan selepas menilai seluruh bahagian tengah muka.",
        },
        {
          q: "Selamatkah filler untuk garis senyuman?",
          a: "Kawasan ini diketahui berisiko lebih tinggi kerana saluran darah berada dekat. Komplikasi serius jarang berlaku, tetapi ia hanya patut dilakukan oleh doktor yang terlatih dalam anatomi muka dan pengurusan komplikasi.",
        },
        {
          q: "Bolehkah HIFU atau radiofrekuensi merawat garis senyuman?",
          a: "Ia digunakan untuk kulit kendur, iaitu salah satu punca garis menjadi dalam. Ia tidak menggantikan isipadu yang hilang, jadi kesesuaiannya bergantung pada punca garis anda.",
        },
        {
          q: "Umur berapa garis senyuman mula nampak?",
          a: "Tiada umur yang tetap. Lipatan ini ada sejak kecil. Pada mulanya ia nampak semasa anda senyum, dan lama-kelamaan ia kekal nampak walaupun anda tidak senyum. Matahari, merokok atau turun berat badan dengan banyak boleh mempercepatkannya. Bentuk muka yang diwarisi juga berperanan.",
        },
        {
          q: "Urutan muka boleh hilangkan garis senyuman?",
          a: "Urutan boleh mengurangkan sembap, jadi garis nampak lebih cetek untuk beberapa jam. Ia tidak mengembalikan isipadu yang hilang atau menegangkan kulit yang kendur.",
        },
      ],
    },
    {
      // kt128, the lead edition ("eyebag" 3,600/mo, "cara hilangkan eyebag" 480/mo);
      // see the English entry in content/data/blog.ts for sources.
      slug: "eye-bags",
      image:
        "https://cdn.kaiteki.my/blog/eye-bags/eye-bags-cover.png",
      imageAlt:
        "Ilustrasi garis seorang wanita dalam usia 40-an, dengan kawasan bawah kedua-dua mata berlorek",
      title: "Cara hilangkan eyebag: punca, jenis dan apa yang rawatan tanpa pembedahan boleh buat",
      seoTitle: "Cara Hilangkan Eyebag: Apa Rawatan Boleh Bantu? | Kaiteki",
      description: "Eyebag, lingkaran gelap atau lekuk? Punca eyebag, ujian mudah di rumah, rawatan tanpa pembedahan yang mungkin membantu, dan bila pembedahan lebih sesuai.",
      category: "Skin Concerns",
      author: "dr-chin-wei-horng",
      reviewedBy: "dr-jessie-lim",
      publishedAt: "2026-12-06",
      readingMinutes: 6,
      leadAnswer: "Eyebag biasanya bengkak akibat cecair, kantung daripada lemak yang melapik mata, atau kedua-duanya, selalunya di atas lekuk yang membuatkannya nampak lebih besar; lingkaran gelap pula ialah perubahan warna akibat pigmen, salur darah atau bayang. Penjagaan di rumah boleh mengurangkan sembap. Filler, skin booster atau radiofrekuensi mungkin memperbaiki rupa sesetengah eyebag tetapi tidak membuang lemak. Kantung lemak yang besar memerlukan pembedahan kelopak mata bawah.",
      concerns: ["dark-eye-circles"],
      treatments: ["panda-eye-treatment", "dermal-fillers", "skin-booster", "radiofrequency", "vascular-pigment-laser"],
      technology: ["deusaderm", "density"],
      faqs: [
        {
          q: "Bolehkah eyebag dihilangkan tanpa pembedahan?",
          a: "Sembap akibat cecair boleh berkurang dengan penjagaan di rumah. Rawatan tanpa pembedahan boleh memperbaiki rupa sesetengah eyebag dengan melembutkan lekuk di bawahnya atau memperbaiki kulit, tetapi ia tidak membuang lemak. Kantung lemak yang besar memerlukan pembedahan kelopak mata bawah.",
        },
        {
          q: "Apa beza eyebag dengan lingkaran gelap?",
          a: "Eyebag ialah kantung atau bengkak di bawah kelopak mata bawah. Lingkaran gelap ialah perubahan warna akibat pigmen, saluran darah yang kelihatan atau bayang. Ramai orang ada kedua-duanya, dan setiap satu dirawat dengan cara berbeza.",
        },
        {
          q: "Bolehkah filler membuatkan eyebag lebih teruk?",
          a: "Boleh. Jika kawasan itu mudah menakung cecair, atau kantung itu kebanyakannya lemak, filler mungkin membuatkannya nampak lebih sembap. Sebab itu doktor memeriksa punca eyebag anda dahulu sebelum mencadangkan sebarang suntikan.",
        },
        {
          q: "Bolehkah krim mata menghilangkan eyebag?",
          a: "Tidak. Krim yang mengandungi kafein mungkin mengurangkan sembap untuk beberapa jam, dan pelembap yang baik membantu kulit kelopak yang kering, tetapi tiada krim yang boleh mengalihkan lemak yang sudah tertolak ke depan.",
        },
        {
          q: "Kenapa eyebag lebih teruk pada waktu pagi?",
          a: "Cecair berkumpul di bawah mata semasa anda berbaring rata sepanjang malam, lebih-lebih lagi selepas makan malam yang masin, minum alkohol atau kurang tidur. Ia biasanya berkurang apabila anda mula bergerak. Kantung yang ada sepanjang hari lebih mungkin lemak.",
        },
      ],
    },
    {
      // kt147, see the English entry in content/data/blog.ts for sources. Keyword: facial lifting
      // ("facial lifting treatment" 390/mo in the Malay database). "Rawatan tegang muka" stays with
      // /ms/concerns/face-lifting. Not yet reviewed by a doctor (proposed: dr-chin-wei-horng).
      slug: "lifting-facial-vs-hifu-vs-rf",
      image: "https://cdn.kaiteki.my/blog/lifting-facial-vs-hifu-vs-rf/lifting-facial-vs-hifu-vs-rf-cover.png",
      imageAlt:
        "Ilustrasi garis seorang wanita dari sisi, dengan bahagian bawah pipi dan garis rahang diwarnakan merah jambu",
      title: "Facial lifting, HIFU atau RF: apa yang setiap satu boleh angkat",
      seoTitle: "Rawatan Facial Lifting, HIFU atau RF: Apa Beza? | Kaiteki",
      description:
        "Apa yang rawatan facial lifting boleh buat, apa beza HIFU dan RF, yang mana mungkin sesuai untuk pipi jatuh, dan bila pandangan pakar bedah lebih wajar.",
      category: "Treatments Explained",
      author: "dr-jacqueline-tan",
      publishedAt: "2026-12-16",
      readingMinutes: 9,
      leadAnswer:
        "Facial lifting bekerja di permukaan kulit. Ia boleh membersihkan dan melembapkan kulit serta mengurangkan sembap sementara, tetapi tidak mengangkat tisu yang kendur. HIFU memfokuskan ultrabunyi pada kedalaman tertentu, manakala RF memanaskan kulit dengan lebih meluas. Kedua-duanya mungkin membantu kekenduran awal hingga sederhana secara beransur-ansur. Kekenduran yang teruk memerlukan pandangan pakar bedah.",
      concerns: ["face-lifting", "face-contouring"],
      treatments: ["facial-treatments", "hifu", "radiofrequency", "ultherapy"],
      technology: ["hydrafacial", "silkpeel", "ultracel-q", "lifthera"],
      faqs: [
        {
          q: "Apa itu facial HIFU?",
          a: "Itu nama yang digunakan sesetengah tempat untuk HIFU pada muka. HIFU ialah ultrabunyi berfokus yang dihantar ke bawah kulit untuk menyokong ketegangan. Ia tidak membersihkan, mengeksfoliasi atau melembapkan kulit, jadi ia bukan facial biasa dan tidak menggantikannya.",
        },
        {
          q: "HIFU atau RF, mana lebih bagus?",
          a: "Tiada yang lebih bagus untuk semua orang. HIFU menyasarkan kedalaman tertentu dan sering dipertimbangkan untuk garis rahang yang mula kabur. RF memanaskan kawasan lebih luas dan sering dipertimbangkan untuk kulit yang longgar secara umum. Doktor memeriksa ketebalan kulit, kekenduran dan volum dahulu.",
        },
        {
          q: "Bolehkah HIFU angkat pipi jatuh?",
          a: "Ia mungkin membantu pipi jatuh tahap awal hingga sederhana apabila puncanya kulit kendur atau tisu yang mula turun. Ia tidak menggantikan volum pipi yang hilang atau membuang kulit berlebihan, jadi pipi jatuh yang teruk biasanya memerlukan pelan lain atau pandangan pakar bedah.",
        },
        {
          q: "Berapa lama kesan HIFU bertahan?",
          a: "Kesannya tidak kekal. Perubahan muncul dalam beberapa minggu hingga beberapa bulan, kemudian berkurangan apabila kulit terus menua. Tempohnya berbeza mengikut umur, kulit dan tahap kekenduran, jadi doktor merancang semakan dan bukan menjanjikan tarikh.",
        },
        {
          q: "Adakah urutan muka boleh menegangkan muka?",
          a: "Bukan secara berpanjangan. Urutan boleh menggerakkan cecair dan mengurangkan sembap, jadi muka mungkin nampak lebih kecil buat sementara. Ia tidak menegangkan kulit kendur atau mengalihkan tisu yang sudah turun.",
        },
        {
          q: "Boleh buat facial dan HIFU atau RF bersama?",
          a: "Boleh dirancang dalam pelan yang sama kerana lapisan yang dirawat berbeza. Doktor menentukan urutan dan jarak masa antara rawatan, dan akan menunggu jika kulit merah, luka atau terganggu.",
        },
      ],
    },
    {
      // kt109, see the English entry in content/data/blog.ts for sources.
      slug: "fat-freezing-aftercare",
      image: "https://cdn.kaiteki.my/blog/fat-freezing-aftercare/fat-freezing-aftercare-cover.png",
      imageAlt:
        "Ilustrasi garis seorang wanita berbaju sukan meletakkan sebelah tangan pada perut bawahnya, yang diwarnakan merah jambu",
      title: "Selepas fat freezing: apa yang normal, apa yang membantu dan bila perlu jumpa doktor",
      seoTitle: "Selepas Fat Freezing: Kesan Sampingan & Penjagaan | Kaiteki",
      description: "Apa yang normal selepas rawatan fat freezing, daripada kemerahan dan kebas hingga sakit lewat, apa yang membantu, kesan jarang PAH, dan bila perlu jumpa doktor.",
      category: "Treatments Explained",
      author: "dr-calvin-tan",
      reviewedBy: "dr-tim-chua",
      publishedAt: "2026-11-09",
      readingMinutes: 3,
      leadAnswer: "Selepas fat freezing, kemerahan, rasa keras, bengkak, kesemutan dan kebas di kawasan dirawat adalah dijangka dan biasanya reda dalam beberapa jam hingga beberapa minggu. Kebas boleh kekal lebih lama. Kesan lewat yang jarang, hiperplasia adipos paradoks, menyebabkan kawasan itu menjadi keras dan membesar, dan perlu dinilai doktor.",
      concerns: ["body-slimming"],
      treatments: ["fat-freezing"],
      technology: ["coolsculpting", "cooltech"],
      faqs: [
        {
          q: "Berapa lama kebas selepas fat freezing?",
          a: "Deria rasa yang berkurang di kawasan dirawat adalah biasa dan mungkin mengambil masa beberapa minggu untuk pulih. Beritahu doktor jika ia masih ada semasa semakan.",
        },
        {
          q: "Normalkah sakit bermula beberapa hari selepas fat freezing?",
          a: "Ada orang mengalami sakit yang lebih dalam atau kesemutan beberapa hari kemudian, dan ia biasanya reda sendiri. Maklumkan klinik supaya doktor boleh menasihati anda.",
        },
        {
          q: "Adakah perlu pantang makan selepas fat freezing?",
          a: "Tidak. Teruskan pemakanan dan aktiviti biasa, dan cuba kekalkan berat badan yang stabil.",
        },
        {
          q: "Apakah hiperplasia adipos paradoks?",
          a: "Kesan lewat yang jarang di mana lemak yang dirawat menjadi lebih keras dan besar, bukan berkurang. Ia tidak hilang sendiri, jadi jumpa doktor jika anda perasan.",
        },
      ],
    },
    {
      // kt133 · BM lead edition on "kulit kusam" (1,900/mo, SD 13; contoh kulit
      // kusam 210, kulit kusam in english 260, skincare untuk kulit kusam 110).
      // SERP 2026-12-06: DoctorOnCall, HelloDoktor, cliniccleo.com #3,
      // hellosehat.com (Indonesian) #4, drchongclinic.com #7, all 7-10 cause
      // listicles. No whitening wording (⚑Y). See the English entry for sources.
      slug: "dull-skin",
      image:
        "https://cdn.kaiteki.my/blog/dull-skin/dull-skin-cover.png",
      imageAlt:
        "Ilustrasi garis seorang lelaki yang kelihatan letih menyentuh pelipisnya, dengan dahi dan pipi berlorek",
      title: "Kulit kusam: punca dan cara membantu di rumah dan di klinik",
      seoTitle: "Kulit Kusam: Punca dan Rawatan di Klinik | Kaiteki",
      description:
        "Maksud kulit kusam, puncanya dalam cuaca Malaysia, penjagaan di rumah yang membantu, dan rawatan klinik yang mungkin dicadangkan doktor selepas punca jelas.",
      category: "Skin Concerns",
      author: "dr-teresa-tan",
      reviewedBy: "dr-jacqueline-tan",
      publishedAt: "2026-12-06",
      readingMinutes: 5,
      leadAnswer:
        "Kulit kusam ialah kulit yang memantulkan cahaya secara tidak sekata, jadi ia nampak hambar, kasar atau letih. Punca biasa ialah sel kulit mati yang terkumpul, kekurangan air, pendedahan matahari, pigmen tidak sekata dan kemerahan, selalunya serentak. Pelindung matahari setiap hari dan rutin yang lembut membantu kebanyakan orang. Jika berterusan, doktor menilai puncanya sebelum mencadangkan rawatan. Hasil berbeza bagi setiap individu.",
      concerns: ["pigmentation", "vascular-lesions", "melasma"],
      treatments: ["facial-treatments", "skin-booster", "pico-laser", "vascular-pigment-laser"],
      technology: ["hydrafacial", "silkpeel", "profhilo", "rejuran"],
      related: ["after-facial-laser-aftercare", "melasma-vs-pigmentation", "skin-booster-vs-microneedling"],
      faqs: [
        {
          q: "Apakah punca utama kulit kusam?",
          a: "Jarang hanya satu. Sel kulit mati yang terkumpul, kekurangan air akibat bilik berhawa dingin, pendedahan matahari setiap hari, pigmen tidak sekata dan kemerahan ialah yang paling biasa, dan selalunya bertindih. Sebab itu langkah pertama ialah mengenal pasti punca anda.",
        },
        {
          q: "Adakah kulit kusam sama dengan kulit gelap?",
          a: "Tidak. Kusam menggambarkan cara kulit memantulkan cahaya, bukan warnanya. Kulit apa-apa warna boleh nampak berseri atau kusam, dan tujuannya ialah kulit yang lebih sihat dan sekata dalam warna asal anda.",
        },
        {
          q: "Berapa lama untuk kulit kusam bertambah baik?",
          a: "Beri rutin yang ringkas dan konsisten beberapa minggu sebelum menilainya. Rawatan klinik seperti skin booster atau Pico Laser dibuat sebagai kursus, jadi sebarang perubahan berlaku secara beransur-ansur. Hasil berbeza bagi setiap individu.",
        },
        {
          q: "Rawatan klinik apa yang sesuai untuk kulit kusam?",
          a: "Bergantung pada punca. Facial sesuai untuk sel kulit mati dan pori tersumbat, skin booster untuk kulit kurang air, Pico Laser mungkin sesuai untuk pigmen tidak sekata, dan laser vaskular mungkin sesuai untuk kemerahan. Doktor menilai dahulu, dan kadangkala tiada rawatan diperlukan.",
        },
        {
          q: "Bolehkah kulit kusam menjadi tanda masalah kesihatan?",
          a: "Kadangkala. Pucat disertai rasa sangat letih atau sesak nafas boleh menjadi tanda anemia, dan kulit atau mata yang kekuningan perlu segera diperiksa doktor. Jumpa doktor am untuk keadaan ini sebelum mencuba penjagaan kulit.",
        },
      ],
    },
    {
      // kt158, see the English entry in content/data/blog.ts for sources. BM on
      // thermage vs ultherapy (170/mo, SD 8 in the BM set; kulit muka kendur 20/mo as
      // support; "beza ..." wordings return no volume; Ubersuggest MY, 2026-12-16).
      // Density and K Premium Lifting are draft in BM: named, not linked.
      slug: "thermage-vs-ultherapy",
      image: "https://cdn.kaiteki.my/blog/thermage-vs-ultherapy/thermage-vs-ultherapy-cover.png",
      imageAlt:
        "Ilustrasi garis seorang wanita berusia lima puluhan menyentuh dagunya, dengan pipi dan garis rahang diwarnakan merah jambu",
      title: "Thermage vs Ultherapy: apa bezanya, dan di mana kedudukan Oligio dan Density",
      seoTitle: "Thermage vs Ultherapy: Apa Bezanya | Kaiteki",
      description: "Thermage vs Ultherapy: satu guna radiofrekuensi, satu lagi ultrabunyi berfokus. Beza lapisan, rasa, siapa yang tidak sesuai, dan kedudukan Oligio.",
      category: "Device & Injectables",
      author: "dr-jade",
      publishedAt: "2026-12-16",
      readingMinutes: 7,
      leadAnswer: "Thermage menggunakan radiofrekuensi monopolar untuk memanaskan kawasan dermis yang luas, jadi ia dipertimbangkan untuk kulit longgar atau berkedut halus. Ultherapy memfokuskan ultrabunyi pada kedalaman tertentu hingga ke SMAS, dengan imej pada skrin, jadi ia dipertimbangkan untuk garis rahang, kening atau leher yang kendur. Doktor menilai lapisan yang kendur dahulu.",
      concerns: ["face-lifting", "aging"],
      treatments: ["ultherapy", "radiofrequency"],
      technology: ["ultherapy-system", "oligio", "xerf"],
      related: ["double-chin", "nasolabial-folds", "sculptra-vs-radiesse"],
      faqs: [
        {
          q: "Adakah Thermage sama dengan Ultherapy?",
          a: "Tidak. Thermage ialah peranti radiofrekuensi daripada Solta Medical yang memanaskan dermis. Ultherapy ialah peranti ultrabunyi berfokus daripada Merz Aesthetics yang boleh sampai ke SMAS, dengan imej secara langsung. Lapisan sasarannya berbeza.",
        },
        {
          q: "Mana lebih sakit, Thermage atau Ultherapy?",
          a: "Ia berbeza bagi setiap orang. Radiofrekuensi biasanya digambarkan sebagai haba yang datang sekejap-sekejap, manakala Ultherapy sebagai rasa mencucuk yang lebih kuat di kawasan bertulang. Tanya cara mengurangkan rasa tidak selesa sebelum sesi bermula. Semasa sesi, beritahu doktor jika terlalu panas atau sakit supaya tetapan boleh dilaraskan.",
        },
        {
          q: "Bolehkah Thermage atau Ultherapy dibuat di sekitar mata?",
          a: "Radiofrekuensi boleh digunakan pada kulit kelopak mata, tetapi hanya dengan hujung khas mata dan pelindung mata. Ultherapy digunakan di sekitar kening, bukan pada kelopak mata. Kelopak yang jatuh hingga menghalang penglihatan perlu dinilai secara berasingan.",
        },
        {
          q: "Apa beza Thermage dan HIFU?",
          a: "Thermage menggunakan radiofrekuensi dan memanaskan kawasan dermis yang luas. HIFU menggunakan ultrabunyi berfokus pada titik kecil di kedalaman tertentu. Ultherapy tergolong dalam kumpulan ultrabunyi berfokus, dengan tambahan imej yang tiada pada banyak mesin HIFU.",
        },
        {
          q: "Bolehkah Thermage menyebabkan muka hilang lemak?",
          a: "Mungkin, tetapi itu bukan tujuannya: Thermage disasarkan pada kulit, bukan lemak. Namun haba yang terlalu tinggi di tempat yang salah boleh menjejaskan lemak di bawahnya, sebab itu tetapan dan orang yang melakukannya penting. Jika muka anda sudah kurus atau cekung, beritahu doktor dahulu.",
        },
        {
          q: "Ultherapy atau Oligio X, apa bezanya?",
          a: "Ultherapy ialah ultrabunyi berfokus pada kedalaman yang dipilih, yang paling dalam pada SMAS. Oligio X ialah radiofrekuensi monopolar yang memanaskan dermis. Doktor mungkin mencadangkan salah satu, kedua-duanya atau tiada, bergantung pada lapisan yang kendur.",
        },
      ],
    },
    {
      // kt110, see the English entry in content/data/blog.ts for sources.
      slug: "skin-booster-vs-microneedling",
      image: "https://cdn.kaiteki.my/blog/skin-booster-vs-microneedling/skin-booster-vs-microneedling-cover.png",
      imageAlt:
        "Ilustrasi garis seorang lelaki menyentuh rahangnya, dengan pipinya diwarnakan merah jambu bertitik halus",
      title: "Skin booster vs microneedling: apa bezanya, dan mana sesuai untuk kulit anda",
      seoTitle: "Skin Booster vs Microneedling: Apa Bezanya | Kaiteki",
      description: "Skin booster vs microneedling: satu menyuntik bahan pelembap atau pemulih, satu lagi guna tenaga RF. Cara kerja, pemulihan dan siapa yang tidak sesuai.",
      category: "Treatments Explained",
      author: "dr-jeremy-low",
      reviewedBy: "dr-chang-chee-seong",
      publishedAt: "2026-11-09",
      readingMinutes: 4,
      leadAnswer: "Skin booster menyuntik bahan seperti asid hialuronik atau polinukleotida ke dalam kulit untuk menyokong kelembapan dan kualiti kulit. RF microneedling menggunakan jarum halus untuk menghantar tenaga radiofrekuensi yang merangsang pembaharuan kulit, dan lebih kerap dipertimbangkan untuk parut, tekstur dan liang pori. Masalah kulit anda menentukan pilihan.",
      concerns: ["acne-scars", "enlarged-pores", "aging"],
      treatments: ["skin-booster", "microneedling"],
      technology: ["profhilo", "rejuran", "juvelook", "potenza", "sylfirm-x"],
      faqs: [
        {
          q: "Skin booster atau dermapen, mana patut saya pilih?",
          a: "Bergantung pada masalah kulit anda. Dermapen ialah microneedling biasa, manakala skin booster ialah suntikan untuk kelembapan dan kualiti kulit. Doktor menilai masalah kulit anda dahulu.",
        },
        {
          q: "Bolehkah buat skin booster dan microneedling bersama?",
          a: "Kadangkala kedua-duanya dalam satu pelan, biasanya pada hari berasingan, dengan susunan dan jarak yang ditetapkan oleh doktor.",
        },
        {
          q: "Mana lebih lama tempoh pemulihan, skin booster atau RF microneedling?",
          a: "Halaman kami menyenaraikan 1 hingga 2 hari untuk skin booster dan 2 hingga 3 hari untuk RF microneedling. Ia berbeza mengikut produk, tetapan mesin dan kulit anda.",
        },
        {
          q: "Adakah Rejuran sesuai jika saya alah kepada ikan?",
          a: "Rejuran dan Plinest berasal daripada ikan, jadi alahan ikan atau makanan laut mesti dimaklumkan kepada doktor sebelum rawatan.",
        },
      ],
    },
    {
      // kt185, see the English entry in content/data/blog.ts for sources. BM on
      // "nctf atau rejuran" (autocomplete, also "bagus nctf atau rejuran"; no volume)
      // and "skin booster nctf untuk apa" (10/mo, SD 14); nctf skin booster is 170/mo,
      // SD 40 in the ms set. "Halal" FAQ: autocomplete "nctf 135ha halal", "rejuran skin
      // booster halal" (docs/24 N52): ingredient source only, never a ruling.
      // No link to /ms/technology/nctf: still a draft.
      slug: "nctf-vs-rejuran",
      image: "https://cdn.kaiteki.my/blog/nctf-vs-rejuran/nctf-vs-rejuran-cover.png",
      imageAlt:
        "Ilustrasi garis seorang wanita memegang rahangnya dengan kedua-dua tangan, dengan pipi dan bawah mata diwarnakan merah jambu",
      title: "NCTF atau Rejuran: skin booster mana sesuai untuk kulit anda?",
      seoTitle: "NCTF atau Rejuran: Skin Booster Mana Sesuai? | Kaiteki",
      description:
        "NCTF atau Rejuran? Satu asid hialuronik bersama nutrien, satu lagi polinukleotida salmon. Kulit yang sesuai, siapa perlu elak, dan bila tiada satu pun sesuai.",
      category: "Device & Injectables",
      author: "dr-lucas-chew",
      publishedAt: "2026-12-16",
      readingMinutes: 6,
      leadAnswer:
        "NCTF 135HA biasanya dipertimbangkan untuk kulit kusam dan kurang lembap: ia asid hialuronik ringan bersama vitamin dan asid amino. Rejuran biasanya untuk kulit sensitif, kasar atau mudah terganggu: ia polinukleotida daripada ikan salmon yang ditujukan kepada pemulihan. Kedua-duanya tidak menambah volum, dan doktor menentukan sama ada satu, kedua-duanya atau tiada yang sesuai.",
      concerns: ["aging", "fine-lines-wrinkles"],
      treatments: ["skin-booster"],
      technology: ["rejuran", "profhilo"],
      related: ["skin-booster-vs-microneedling", "dull-skin", "glowing-skin-before-chinese-new-year"],
      faqs: [
        {
          q: "Mana lebih bagus, NCTF atau Rejuran?",
          a: "Tiada satu yang lebih bagus secara keseluruhan, kerana tujuannya berbeza. NCTF 135HA biasanya dipertimbangkan untuk kulit kusam atau kurang lembap, dan Rejuran untuk kulit sensitif, lapisan pelindung yang terganggu atau tekstur kasar. Doktor memeriksa kulit anda dahulu sebelum mencadangkan mana-mana.",
        },
        {
          q: "Adakah NCTF sama dengan DNA salmon?",
          a: "Tidak. NCTF 135HA ialah larutan asid hialuronik dengan lima nukleosida, iaitu unit binaan tunggal DNA. Rejuran ialah polinukleotida: rantai DNA panjang yang ditulenkan daripada ikan salmon.",
        },
        {
          q: "Adakah NCTF atau Rejuran sejenis filler?",
          a: "Kedua-duanya tidak digunakan sebagai filler. Ia skin booster untuk kualiti kulit, dan tidak direka untuk memulihkan volum, mengisi lipatan dalam atau mengubah bentuk muka.",
        },
        {
          q: "NCTF atau Rejuran untuk bawah mata?",
          a: "Salah satu mungkin dipertimbangkan untuk garis halus di sekitar mata. NCTF 135HA ditujukan juga untuk kawasan itu, dan rangkaian Rejuran ada versi untuk mata. Cengkung, sembap dan pigmen mempunyai punca lain, jadi doktor memeriksanya dahulu.",
        },
        {
          q: "Berapa sesi NCTF atau Rejuran diperlukan?",
          a: "Protokol standard Fillmed untuk NCTF 135HA ialah tiga sesi, berselang tiga minggu. Rejuran juga dirancang sebagai beberapa sesi berselang beberapa minggu. Doktor menetapkan bilangannya mengikut kulit anda, dan sesi penyelenggaraan biasanya turut dirancang.",
        },
        {
          q: "Adakah NCTF dan Rejuran halal?",
          a: "Klinik tidak boleh memutuskan perkara itu; ia soalan untuk pihak berkuasa agama. Yang boleh kami nyatakan, polinukleotida Rejuran berasal daripada ikan salmon. Untuk NCTF 135HA, yang mempunyai 60 bahan, minta maklumat bahan daripada pengeluar semasa konsultasi sebelum membuat keputusan.",
        },
      ],
    },
    {
      // kt102, see the English entry in content/data/blog.ts for sources. BM on
      // parut jerawat ice pick (docs/19 acne-scars.md; autocomplete returns it, and
      // parut jerawat berlubang carries the demand, gl=my hl=ms, 2026-11-20).
      slug: "ice-pick-scars",
      title: "Parut jerawat ice pick: cara mengenal pasti dan rawatan yang sampai ke dasarnya",
      seoTitle: "Parut Jerawat Ice Pick: Cara Kenal & Rawatan | Kaiteki",
      description: "Cara membezakan parut jerawat ice pick daripada liang pori dan parut berlubang lain, kenapa laser sahaja jarang sampai, dan apa itu TCA CROSS serta punch excision.",
      category: "Skin Concerns",
      author: "dr-jen-meng",
      reviewedBy: "dr-yeong-bin",
      publishedAt: "2026-11-20",
      readingMinutes: 6,
      leadAnswer: "Parut jerawat ice pick ialah parut sempit dan dalam, biasanya kurang daripada 2mm lebar, yang menjunam terus ke dalam kulit. Laser dan microneedling membantu kulit di sekelilingnya tetapi jarang menyelesaikannya sendirian. Rawatan yang menyasarkannya merawat parut satu demi satu, seperti TCA CROSS atau punch excision, diikuti rawatan pelicin kulit.",
      concerns: ["acne-scars", "acne"],
      treatments: ["microneedling", "resurfacing-laser"],
      technology: ["fractional-co2", "potenza"],
      related: ["skin-booster-vs-microneedling"],
      faqs: [
        { q: "Bolehkah parut ice pick hilang sepenuhnya?", a: "Jarang sekali. Ia selalunya boleh diperbaiki tetapi tidak dihapuskan, dan perubahan berlaku dalam beberapa bulan apabila kolagen membentuk semula." },
        { q: "Bolehkah pico laser merawat parut ice pick?", a: "Pico laser kebanyakannya untuk kesan rata di sekeliling parut. Ia tidak sampai ke kedalaman parut ice pick dengan sendirinya." },
        { q: "Adakah parut ice pick bertambah teruk dengan usia?", a: "Ia boleh kelihatan lebih ketara apabila kulit kehilangan isi dan kekencangan, walaupun parut itu sendiri tidak berubah." },
        { q: "Berapa sesi TCA CROSS yang diperlukan?", a: "Ia biasanya diulang dalam beberapa sesi dengan jarak beberapa minggu. Bilangannya ditetapkan selepas doktor memeriksa setiap parut." },
      ],
    },
    {
      // kt125 · BM lead piece on "jerawat batu" (2,900/mo, SD 14; cara hilangkan
      // jerawat batu 210, jerawat batu di muka 140, punca jerawat batu 110,
      // Ubersuggest MY). SERP: Clinic Cleo #1, then HelloDoktor and Indonesian
      // health portals (Alodokter, Siloam, HelloSehat). See the English entry for
      // sources. "jerawat tiada mata" and "jerawat berdenyut" (GSC queries on
      // /ms/concerns/acne) are answered in the body.
      slug: "cystic-acne",
      image:
        "https://cdn.kaiteki.my/blog/cystic-acne/cystic-acne-cover.png",
      imageAlt:
        "Ilustrasi garis seorang lelaki muda dengan hujung jari dekat rahang, dengan kawasan bulat kecil di pipi bawah berlorek",
      title: "Jerawat batu: kenapa ia sakit dan bila perlu jumpa doktor",
      seoTitle: "Jerawat Batu: Kenapa Sakit & Bila Jumpa Doktor | Kaiteki",
      description: "Jerawat batu terbentuk jauh dalam kulit, jadi ia keras, sakit dan mudah berparut. Kenapa jangan picit, ubat yang doktor mungkin beri, dan bila jumpa doktor.",
      category: "Skin Concerns",
      author: "dr-jen-meng",
      // Text changed on 1 January 2027; doctor review pending, so no reviewer is shown.
      reviewPending: true,
      publishedAt: "2026-12-06",
      readingMinutes: 7,
      leadAnswer: "Jerawat batu sakit kerana keradangannya berlaku jauh di dalam kulit. Bengkaknya terperangkap tanpa jalan keluar, lalu menekan tisu dan saraf di sekelilingnya. Ketulan dalam ini jarang pulih dengan produk farmasi dan lebih mudah meninggalkan parut berbanding jerawat biasa. Jumpa doktor awal, terutamanya jika ia kerap berulang, sakit atau meninggalkan bekas.",
      concerns: ["acne", "acne-scars"],
      treatments: ["vascular-pigment-laser", "pico-laser", "microneedling", "facial-treatments", "resurfacing-laser"],
      technology: ["pro-yellow"],
      related: ["ice-pick-scars", "melasma-vs-pigmentation"],
      faqs: [
        {
          q: "Bagaimana cara hilangkan jerawat batu?",
          a: "Satu ketulan boleh reda sendiri, tetapi jerawat batu yang berulang biasanya perlu dinilai doktor, yang mungkin mempertimbangkan krim preskripsi, antibiotik oral atau rawatan lain. Jangan picit, dan elakkan petua rumah yang boleh merengsakan kulit. Hasilnya berbeza bagi setiap individu.",
        },
        { q: "Kenapa jerawat batu sangat sakit?", a: "Kerana keradangannya berlaku jauh di dalam kulit tanpa jalan keluar. Bengkak yang terperangkap menekan tisu dan saraf di sekelilingnya." },
        { q: "Bolehkah jerawat batu hilang sendiri?", a: "Kadangkala satu ketulan reda sendiri dalam beberapa minggu, tetapi jerawat batu yang kerap berulang biasanya memerlukan rawatan doktor. Lebih lama ia berterusan, lebih tinggi risiko parut." },
        { q: "Bolehkah saya picit jerawat batu?", a: "Tidak. Biasanya tiada apa-apa dekat permukaan untuk dikeluarkan, dan memicit menolak keradangan lebih dalam serta meningkatkan risiko parut." },
        { q: "Adakah ubat gigi boleh hilangkan jerawat batu?", a: "Tidak. Ubat gigi tidak sampai ke ketulan yang dalam dan boleh merengsakan kulit. Jika jerawat batu kerap berulang, jumpa doktor." },
        { q: "Adakah jerawat batu sentiasa meninggalkan parut?", a: "Tidak semestinya, tetapi risikonya lebih tinggi berbanding jerawat biasa, terutamanya jika ketulan itu dipicit. Rawatan awal boleh membantu mengurangkan risiko itu." },
      ],
    },
    {
      // kt104, see the English entry in content/data/blog.ts for sources. BM keeps
      // the English comparison query (sculptra vs radiesse returns under hl=ms;
      // Malay forms such as "beza sculptra" are empty, gl=my, 2026-11-20).
      slug: "sculptra-vs-radiesse",
      title: "Sculptra vs Radiesse: apa beza dua perangsang kolagen ini",
      seoTitle: "Sculptra vs Radiesse: Apa Bezanya? | Kaiteki",
      description: "Sculptra dan Radiesse kedua-duanya perangsang kolagen, tetapi berbeza dari segi bahan, masa dan kawasan. Cara setiap satu berfungsi, dan kenapa kedua-duanya tidak boleh dilarutkan.",
      category: "Device & Injectables",
      author: "dr-jamie-gan",
      reviewedBy: "dr-chin-wei-horng",
      publishedAt: "2026-11-20",
      readingMinutes: 5,
      leadAnswer: "Sculptra dan Radiesse kedua-duanya merangsang kolagen kulit sendiri, tetapi bertindak secara berbeza. Sculptra, daripada asid poli-L-laktik, berfungsi secara beransur-ansur melalui beberapa sesi. Radiesse, kalsium hidroksiapatit dalam gel, memberi sedikit sokongan pada hari itu, kemudian berfungsi secara beransur-ansur. Kedua-duanya tidak boleh dilarutkan, jadi doktor merancangnya dengan teliti.",
      concerns: ["face-lifting", "aging"],
      treatments: ["bio-stimulator", "dermal-fillers"],
      technology: ["sculptra", "radiesse", "ellanse"],
      related: ["nasolabial-folds"],
      faqs: [
        { q: "Adakah Sculptra sejenis filler?", a: "Bukan dalam erti kata biasa. Ia perangsang kolagen: hanya sedikit isi pada hari itu, dan ia bekerja dengan merangsang kolagen anda sendiri dari semasa ke semasa." },
        { q: "Mana tahan lebih lama, Sculptra atau Radiesse?", a: "Tempohnya berbeza antara individu, kerana bahan itu dikeluarkan oleh badan dan tisu anda terus menua. Doktor akan terangkan apa yang realistik untuk anda, bukan memberi satu angka." },
        { q: "Bolehkah Sculptra dan Radiesse digunakan bersama?", a: "Kadangkala, di kawasan berbeza atau pada peringkat berbeza dalam pelan. Sama ada ia sesuai untuk anda diputuskan semasa penilaian." },
        { q: "Adakah Sculptra dan Radiesse sesuai untuk kulit Asia?", a: "Kedua-duanya bekerja secara biologi, bukan dengan cahaya, jadi warna kulit bukan faktor pengehad seperti pada laser. Kesesuaian bergantung pada anatomi, kawasan dan sejarah perubatan anda." },
      ],
    },
    {
      // kt146, see the English entry for sources. Published 1 January 2027; doctor review
      // pending.
      slug: "tips-to-reduce-belly-fat-without-surgery",
      image: "https://cdn.kaiteki.my/blog/tips-to-reduce-belly-fat-without-surgery/belly-fat-cover.png",
      imageAlt:
        "Ilustrasi garis seorang lelaki mencubit lipatan lembut di perut bawahnya, dengan kawasan di bawah pusat diwarnakan merah jambu",
      title: "Perut buncit: kenapa ia degil dan pilihan tanpa pembedahan",
      seoTitle: "Perut Buncit: Punca, Jenis & Cara Kempiskan | Kaiteki",
      description:
        "Perut buncit kerana lemak, angin, otot terpisah atau kulit kendur? Cara kenal jenisnya, apa yang mengempiskannya, dan pilihan rawatan tanpa pembedahan.",
      category: "Weight & Wellness",
      author: "",
      authorName: "Kaiteki Skin Aesthetic Clinic",
      reviewPending: true,
      publishedAt: "2027-01-01",
      readingMinutes: 6,
      leadAnswer:
        "Perut buncit boleh berpunca daripada lemak bawah kulit, lemak dalam, angin, otot terpisah atau kulit kendur. Ia degil kerana genetik, jantina dan umur banyak menentukan tempat lemak disimpan. Lemak dalam berkurang dengan pemakanan, senaman dan tidur. Lemak yang boleh dicubit mungkin berkurang dengan fat freezing atau gelombang mikro apabila berat badan stabil. Hasil berbeza antara individu.",
      concerns: ["body-slimming"],
      treatments: ["fat-freezing", "microwave-contouring", "muscle-stimulation"],
      technology: ["coolsculpting", "cooltech", "onda-coolwaves", "schwarzy"],
      faqs: [
        {
          q: "Kenapa perut buncit walaupun badan kurus?",
          a: "Genetik, umur dan hormon menentukan tempat lemak disimpan, jadi orang kurus pun boleh ada lemak di perut. Ia juga mungkin kembung, otot perut yang terpisah selepas bersalin, atau postur. Ukur lilitan pinggang dan semak sama ada perut anda berubah sepanjang hari.",
        },
        {
          q: "Macam mana nak tahu perut buncit sebab angin atau lemak?",
          a: "Kembung berubah mengikut masa: kempis waktu pagi, ketat waktu malam atau selepas makan makanan tertentu. Lemak sama sahaja dari pagi hingga malam, dan lemak bawah kulit boleh dicubit.",
        },
        {
          q: "Boleh ke kempiskan perut dalam 3 hari?",
          a: "Tidak, jika yang dimaksudkan ialah lemak. Dalam tiga hari, yang berkurang hanyalah angin dan air. Lemak mengambil masa berminggu-minggu hingga berbulan-bulan untuk berkurang.",
        },
        {
          q: "Apa punca perut buncit di bawah pusat?",
          a: "Selalunya lemak bawah kulit yang memang disimpan di situ mengikut genetik, kadangkala bersama kulit yang meregang atau otot yang terpisah selepas bersalin. Ujian cubit oleh doktor membezakannya.",
        },
        {
          q: "Adakah fat freezing boleh menurunkan berat badan?",
          a: "Tidak. Ia mengurangkan satu kawasan lemak yang boleh dicubit, bukan berat badan keseluruhan. Ia dipertimbangkan apabila berat badan anda sudah stabil.",
        },
      ],
    },
    {
      // kt186, see the English entry for sources. Published 1 January 2027; doctor review
      // pending.
      slug: "love-handles",
      image: "https://cdn.kaiteki.my/blog/love-handles/love-handles-cover.png",
      imageAlt:
        "Ilustrasi garisan seorang wanita mengangkat sisi baju-T dan mencubit lipatan lembut di pinggangnya yang diwarnakan merah jambu",
      title: "Love handles atau lemak pinggang: punca dan cara mengurangkannya",
      seoTitle: "Love Handles (Lemak Pinggang): Cara Kurangkan | Kaiteki",
      description:
        "Love handles ialah lemak pinggang di atas tulang pinggul. Bezakannya daripada kulit kendur, ketahui kesan senaman, dan bila mesin atau doktor diperlukan.",
      category: "Weight & Wellness",
      author: "",
      authorName: "Kaiteki Skin Aesthetic Clinic",
      reviewPending: true,
      publishedAt: "2027-01-01",
      readingMinutes: 6,
      leadAnswer:
        "Love handles, atau lemak pinggang, ialah lemak lembut di atas tulang pinggul. Genetik dan hormon menentukan tempat lemak disimpan, jadi ia selalunya lambat mengecil walaupun berat badan turun. Jika berat sudah stabil dan lipatan itu boleh dicubit, fat freezing atau kontur gelombang mikro mungkin dapat mengurangkannya. Kulit kendur memerlukan jawapan lain. Hasil berbeza bagi setiap orang.",
      concerns: ["body-slimming"],
      treatments: ["fat-freezing", "microwave-contouring"],
      technology: ["coolsculpting", "cooltech", "onda-coolwaves"],
      faqs: [
        {
          q: "Apakah maksud love handles?",
          a: "Ia nama harian bagi lemak lembut di kiri dan kanan pinggang. Ia bukan istilah perubatan atau penyakit. Doktor biasanya memanggil kawasan ini flank.",
        },
        {
          q: "Adakah love handles hilang apabila berat badan turun?",
          a: "Selalunya ia mengecil, tetapi tepi pinggang boleh menjadi antara tempat terakhir yang berubah, dan anda tidak boleh memilih urutannya. Jika lipatan yang boleh dicubit masih ada selepas berat anda stabil beberapa bulan, doktor boleh memeriksa sama ada ia sesuai dirawat.",
        },
        {
          q: "Adakah love handles sama dengan hip dips?",
          a: "Tidak. Love handles menonjol keluar di atas tulang pinggul dan terdiri daripada lemak. Hip dips melengkung ke dalam di bawah tulang pinggul, dan kebanyakannya berpunca daripada bentuk tulang dan otot, jadi mengurangkan lemak tidak mengisinya.",
        },
        {
          q: "Kenapa sebelah pinggang lebih besar?",
          a: "Perbezaan kecil adalah normal dan boleh berpunca daripada cara berdiri, cara membawa beg atau bentuk badan. Jumpa doktor jika perbezaan itu baharu, semakin besar atau terasa seperti ketulan yang berasingan.",
        },
        {
          q: "Bolehkah love handles kembali selepas fat freezing?",
          a: "Boleh. Sel lemak yang tinggal masih boleh membesar, jadi tepi pinggang boleh berisi semula jika berat badan naik. Berat yang stabil sama penting selepas rawatan seperti sebelumnya.",
        },
      ],
    },
    {
      // kt145, see the English entry for sources. Published 1 January 2027; doctor review
      // pending.
      slug: "cellulite",
      image: "https://cdn.kaiteki.my/blog/cellulite/cellulite-cover.png",
      imageAlt:
        "Ilustrasi garis seorang wanita dari belakang memakai seluar pendek sukan, dengan bahagian belakang pahanya diwarnakan merah jambu",
      title: "Selulit: punca kulit berlekuk dan apa yang rawatan boleh ubah",
      seoTitle: "Selulit: Punca & Rawatan di Paha dan Punggung | Kaiteki",
      description:
        "Apa punca selulit di paha dan punggung, cara bezakan selulit dengan kulit kendur atau lemak, dan apa yang rawatan selulit boleh dan tidak boleh ubah.",
      category: "Weight & Wellness",
      author: "",
      authorName: "Kaiteki Skin Aesthetic Clinic",
      reviewPending: true,
      publishedAt: "2027-01-01",
      readingMinutes: 5,
      leadAnswer:
        "Selulit berlaku apabila jalur tisu menarik kulit ke bawah sementara lemak menolak ke atas di antaranya. Tiada rawatan yang membuangnya sepenuhnya. Rawatan haba seperti gelombang mikro mungkin menjadikan lekuk kurang ketara selepas beberapa sesi, dan membina otot juga membantu. Fat freezing tidak merawat selulit. Hasil berbeza antara individu.",
      concerns: ["body-slimming"],
      treatments: ["microwave-contouring", "fat-freezing"],
      technology: ["onda-coolwaves"],
      faqs: [
        {
          q: "Selulit boleh hilang ke?",
          a: "Tidak sepenuhnya. Rawatan boleh menjadikan lekuk kurang ketara untuk sementara, tetapi jalur tisu yang menyebabkannya ialah sebahagian daripada struktur kulit. Berhati-hati dengan sesiapa yang menjanjikan sebaliknya.",
        },
        {
          q: "Kenapa orang kurus pun ada selulit?",
          a: "Kerana ia bergantung pada susunan jalur tisu, lemak dan kulit, yang banyak ditentukan oleh genetik, jantina dan hormon. Orang kurus juga ada lemak di bawah kulit.",
        },
        {
          q: "Adakah turun berat badan menghilangkan selulit?",
          a: "Ia mungkin menjadi kurang ketara jika berat berlebihan membesarkan bonjolan. Jika kulit menjadi kendur, lekuk boleh nampak lebih jelas. Turunkan berat perlahan-lahan dan bina otot pada masa yang sama.",
        },
        {
          q: "Boleh ke fat freezing merawat selulit?",
          a: "Tidak. Fat freezing mengurangkan lemak setempat yang boleh dipegang aplikator. Ia tidak bertindak pada jalur tisu atau kulit. Untuk rupa selulit, doktor Kaiteki mungkin membincangkan gelombang mikro atau radiofrekuensi.",
        },
        {
          q: "Apa beza selulit dengan selulitis?",
          a: "Bunyinya hampir sama, tetapi puncanya lain. Selulit cuma rupa kulit yang berlekuk dan tidak memudaratkan. Selulitis pula berlaku apabila kuman menjangkiti kulit: kawasan itu panas, bengkak dan sakit, dan anda perlu berjumpa doktor pada hari yang sama.",
        },
      ],
    },
    {
      // kt140, see the English entry for sources. Published 1 January 2027; doctor review
      // pending.
      slug: "mounjaro-face",
      image: "https://cdn.kaiteki.my/blog/mounjaro-face/mounjaro-face-cover.png",
      imageAlt:
        "Ilustrasi garis seorang wanita berpipi kurus menyentuh mukanya, dengan pelipis dan lekuk di bawah tulang pipi diwarnakan merah jambu",
      title: "Muka cengkung selepas turun berat badan: punca dan apa yang membantu",
      seoTitle: "Muka Cengkung Selepas Turun Berat Badan | Kaiteki",
      description:
        "Kenapa muka cengkung dan pipi kempis selepas berat badan turun cepat, cara mengelaknya, dan rawatan yang sesuai untuk pipi cengkung atau kulit kendur.",
      category: "Weight & Wellness",
      author: "",
      authorName: "Kaiteki Skin Aesthetic Clinic",
      reviewPending: true,
      hideBooking: true,
      publishedAt: "2027-01-01",
      readingMinutes: 5,
      leadAnswer:
        "Muka cengkung selepas turun berat badan berlaku kerana lemak muka hilang dan kulit tidak sempat mengecut. Turunkan berat perlahan-lahan, ambil protein yang cukup dan bina otot untuk mengurangkan kemungkinannya. Apabila berat stabil, filler, bio-stimulator atau penegangan kulit mungkin membantu, bergantung pada puncanya. Hasil berbeza antara individu.",
      concerns: ["aging", "face-contouring"],
      treatments: ["dermal-fillers", "bio-stimulator", "skin-booster", "hifu", "radiofrequency"],
      technology: ["sculptra", "radiesse"],
      faqs: [
        {
          q: "Boleh ke muka cengkung kembali seperti biasa?",
          a: "Tidak sepenuhnya jika berat badan anda kekal rendah, kerana lemaknya sudah tiada. Kulit mungkin mengecut sedikit dalam beberapa bulan. Jika berat naik semula, muka biasanya berisi semula.",
        },
        {
          q: "Adakah semua orang yang guna Mounjaro akan dapat muka cengkung?",
          a: "Tidak. Ia lebih mungkin berlaku jika berat turun cepat atau banyak, jika anda lebih berusia, atau memang berwajah kurus. Apa-apa penurunan berat yang cepat boleh memberi kesan yang sama.",
        },
        {
          q: "Perlukah saya berhenti ambil ubat berat badan kerana muka cengkung?",
          a: "Jangan ubah atau hentikan ubat tanpa berbincang dengan doktor yang memberinya. Perubahan muka tidak berbahaya, dan mungkin ada cara selamat untuk memperlahankan penurunan berat. Sakit perut yang kuat dan berterusan pula berbeza: hentikan ubat dan dapatkan rawatan segera.",
        },
        {
          q: "Filler atau bio-stimulator, mana lebih sesuai untuk pipi cengkung?",
          a: "Bergantung pada kawasannya. Filler menambah isi serta-merta pada lekuk yang jelas, dan sesetengahnya boleh dilarutkan. Bio-stimulator membina sokongan perlahan-lahan di kawasan lebih luas dan tidak boleh dilarutkan. Doktor mungkin mencadangkan satu, kedua-duanya atau tiada.",
        },
        {
          q: "Makan apa untuk kurangkan muka cengkung?",
          a: "Tiada makanan yang mengisi pipi secara khusus. Protein yang cukup, makan secara teratur dan tidak menurunkan berat terlalu cepat membantu mengekalkan otot dan kulit.",
        },
      ],
    },
    {
      // kt142, see the English entry for sources. Published 1 January 2027; doctor review
      // pending.
      slug: "male-pattern-hair-loss",
      image: "https://cdn.kaiteki.my/blog/male-pattern-hair-loss/male-pattern-hair-loss-cover.png",
      imageAlt:
        "Ilustrasi garis seorang lelaki menundukkan kepala, dengan pelipis yang berundur dan tengah kepala diwarnakan merah jambu",
      title: "Rambut gugur lelaki dan botak tengah: peringkat, punca dan apa yang klinik boleh buat",
      seoTitle: "Rambut Gugur Lelaki & Botak Tengah: Punca | Kaiteki",
      description:
        "Pelipis semakin dalam atau botak tengah mula kelihatan? Kenali punca rambut gugur lelaki, peringkatnya, dan apa yang klinik boleh serta tidak boleh buat.",
      category: "Skin Concerns",
      author: "",
      authorName: "Kaiteki Skin Aesthetic Clinic",
      reviewPending: true,
      publishedAt: "2027-01-01",
      readingMinutes: 5,
      leadAnswer:
        "Rambut gugur lelaki yang bermula di pelipis atau tengah kepala biasanya kebotakan corak lelaki, yang berpunca daripada genetik dan hormon DHT. Ia tidak boleh disembuhkan. Ubat mungkin melambatkannya selagi digunakan, rawatan klinik hanya tambahan, dan pemindahan rambut mengalihkan rambut ke kawasan botak. Dapatkan pemeriksaan doktor untuk memastikan puncanya.",
      concerns: ["hair-loss"],
      treatments: ["exosome-therapy"],
      faqs: [
        {
          q: "Umur berapa rambut lelaki mula gugur?",
          a: "Bila-bila masa selepas akil baligh. Ada yang perasan pelipis berundur pada awal 20-an, ada yang selepas 50 tahun. Bermula muda selalunya bermakna ia pergi lebih jauh, tetapi kelajuannya berbeza.",
        },
        {
          q: "Botak tengah boleh tumbuh semula ke?",
          a: "Tidak sepenuhnya. Pada sesetengah lelaki, rambut yang sudah halus mungkin menebal dengan ubat. Kulit yang licin bertahun-tahun tidak akan menumbuhkan rambut tanpa pembedahan.",
        },
        {
          q: "Betul ke pakai topi atau helmet menyebabkan botak?",
          a: "Tidak. Folikel berada di bawah kulit dan tidak memerlukan udara dari luar. Ikatan atau penutup kepala yang terlalu ketat dan menarik rambut bertahun-tahun boleh menyebabkan jenis gugur yang lain.",
        },
        {
          q: "Adakah botak diwarisi daripada sebelah ibu?",
          a: "Boleh daripada sebelah ibu, bapa atau kedua-duanya. Banyak gen terlibat, jadi ia tidak boleh diramal daripada seorang datuk sahaja.",
        },
        {
          q: "Syampu boleh hentikan rambut gugur lelaki ke?",
          a: "Tiada syampu yang menghentikan kebotakan corak lelaki. Mencuci hanya menanggalkan rambut yang memang akan gugur. Syampu berubat berguna jika anda juga ada kelemumur atau kulit kepala gatal.",
        },
      ],
    },
    {
      // kt141, see the English entry for sources. Published 1 January 2027; doctor review
      // pending.
      slug: "hair-loss-which-doctor",
      image: "https://cdn.kaiteki.my/blog/hair-loss-which-doctor/hair-loss-which-doctor-cover.png",
      imageAlt:
        "Ilustrasi garis seorang wanita menundukkan kepala dan membelah rambutnya dengan kedua-dua tangan, dengan belahan tengah yang melebar diwarnakan merah jambu",
      title: "Rambut gugur: jumpa doktor am, pakar kulit atau doktor estetik dahulu?",
      seoTitle: "Rambut Gugur Perlu Jumpa Doktor Mana? | Kaiteki",
      description:
        "Rambut gugur perlu jumpa doktor mana? Apa yang doktor am, pakar kulit dan doktor estetik boleh buat, tanda yang perlukan pakar, dan cara semak pendaftaran.",
      category: "Skin Concerns",
      author: "",
      authorName: "Kaiteki Skin Aesthetic Clinic",
      reviewPending: true,
      publishedAt: "2027-01-01",
      readingMinutes: 4,
      leadAnswer:
        "Untuk kebanyakan kes rambut gugur, jumpa doktor am dahulu untuk pemeriksaan dan ujian darah. Jumpa pakar kulit jika ada tompok, kulit kepala sakit atau bersisik, atau kawasan licin berkilat. Doktor estetik sesuai apabila penipisan corak sudah dipastikan. Doktor Kaiteki ialah doktor estetik, bukan pakar dermatologi.",
      concerns: ["hair-loss"],
      treatments: ["exosome-therapy"],
      faqs: [
        {
          q: "Perlu surat rujukan ke untuk jumpa pakar kulit?",
          a: "Untuk hospital kerajaan, biasanya ya, daripada Klinik Kesihatan atau doktor am. Di swasta, anda biasanya boleh membuat temu janji terus. Surat dan keputusan darah terkini tetap membantu.",
        },
        {
          q: "Ujian darah apa untuk rambut gugur?",
          a: "Bergantung pada sejarah anda. Yang biasa ialah simpanan zat besi (ferritin), kiraan darah penuh dan fungsi tiroid. Ujian hormon mungkin ditambah bagi wanita yang haidnya tidak teratur, berjerawat atau tumbuh bulu di muka.",
        },
        {
          q: "Adakah trikologis seorang doktor?",
          a: "Gelaran itu sahaja tidak menjadikannya doktor. Trikologis mempelajari penjagaan rambut dan kulit kepala, tetapi bukan doktor perubatan kecuali memiliki ijazah perubatan dan berdaftar dengan Majlis Perubatan Malaysia.",
        },
        {
          q: "Berapa lama boleh tunggu sebelum jumpa doktor?",
          a: "Jika gugur sangat banyak, mendadak atau anda tidak sihat, jangan tunggu. Rambut gugur selepas bersalin, sakit atau tekanan selalunya reda dalam enam bulan. Jumpa doktor am jika lebih lama.",
        },
        {
          q: "Adakah doktor Kaiteki pakar dermatologi?",
          a: "Tidak. Mereka doktor berdaftar yang mengamalkan perubatan estetik. Jika kulit kepala anda memerlukan pakar dermatologi, kami akan meminta anda berjumpa pakar tersebut.",
        },
      ],
    },
    {
      // kt143, see the English entry for sources. Published 1 January 2027; doctor review
      // pending.
      slug: "tear-trough-filler",
      image: "https://cdn.kaiteki.my/blog/tear-trough-filler/tear-trough-filler-cover.png",
      imageAlt:
        "Ilustrasi garis seorang wanita dari sudut tiga suku, dengan alur dari sudut dalam setiap mata ke arah pipi diwarnakan merah jambu",
      title: "Filler bawah mata: siapa yang sesuai, risikonya dan pilihan lain",
      seoTitle: "Filler Bawah Mata: Siapa Sesuai & Risikonya | Kaiteki",
      description:
        "Filler bawah mata sesuai untuk lekuk sebenar, bukan eyebag atau kulit gelap. Siapa yang patut elak, risiko termasuk penglihatan, dan pilihan selain filler.",
      category: "Device & Injectables",
      author: "",
      authorName: "Kaiteki Skin Aesthetic Clinic",
      reviewPending: true,
      publishedAt: "2027-01-01",
      readingMinutes: 5,
      leadAnswer:
        "Filler bawah mata sesuai untuk orang yang benar-benar ada lekuk, kulitnya tegang dan matanya tidak mudah sembap. Ia tidak merawat eyebag, pigmen atau kulit kendur, dan boleh memburukkan sembap. Lebam dan bengkak biasa berlaku. Jarang-jarang, filler menyekat salur darah dan merosakkan kulit atau penglihatan, iaitu satu kecemasan.",
      concerns: ["dark-eye-circles"],
      treatments: ["dermal-fillers", "skin-booster", "panda-eye-treatment"],
      technology: ["restylane", "belotero", "deusaderm"],
      faqs: [
        {
          q: "Berapa lama filler bawah mata bertahan?",
          a: "Sangat berbeza. Pada sesetengah orang ia berkurang dalam kira-kira setahun, pada yang lain ia masih ada lama selepas itu. Sebab itu doktor memeriksa baki yang tinggal sebelum menambah.",
        },
        {
          q: "Bolehkah filler membuat eyebag lebih teruk?",
          a: "Boleh. Gel menarik air, jadi kawasan itu boleh nampak lebih sembap, kadangkala berminggu-minggu atau berbulan-bulan kemudian. Ia lebih mungkin jika kelopak anda memang bengkak waktu pagi. Filler asid hialuronik boleh dilarutkan jika ia berlaku.",
        },
        {
          q: "Adakah filler menghilangkan lingkaran gelap bawah mata?",
          a: "Hanya bahagian yang merupakan bayang daripada lekuk. Pigmen coklat dan salur darah kekal sama, dan mungkin lebih jelas apabila bayang sudah berkurang.",
        },
        {
          q: "Bolehkah filler bawah mata menyebabkan buta?",
          a: "Ia sangat jarang, tetapi pernah dilaporkan dengan filler di pelbagai bahagian muka. Sebarang perubahan penglihatan semasa atau selepas rawatan ialah kecemasan. Jika anda masih di klinik, beritahu doktor serta-merta. Jika sudah pulang, pergi ke jabatan kecemasan hospital serta-merta.",
        },
        {
          q: "Umur berapa sesuai untuk filler bawah mata?",
          a: "Ia untuk orang dewasa sahaja. Selepas itu, bentuk kawasan lebih penting daripada umur. Ada yang mewarisi lekuk sejak 20-an. Apabila usia meningkat, kulit kendur dan eyebag lebih biasa, jadi lebih sedikit orang yang sesuai.",
        },
      ],
    },
    {
      // kt149, see the English entry for sources. Published 1 January 2027; doctor review
      // pending.
      slug: "keloid-scar-treatment-malaysia",
      image: "https://cdn.kaiteki.my/blog/keloid-scar-treatment-malaysia/keloid-scar-cover.png",
      imageAlt:
        "Ilustrasi garis seorang lelaki memandang parut timbul di bahunya, dengan kawasan sekelilingnya diwarnakan merah jambu",
      title: "Parut keloid: kenapa ia tumbuh semula dan pilihan rawatan",
      seoTitle: "Parut Keloid: Punca & Pilihan Rawatan | Kaiteki",
      description:
        "Kenapa parut keloid tumbuh semula, cara bezakan keloid dengan parut timbul biasa, dan apa yang suntikan, silikon, laser dan pembedahan boleh lakukan.",
      category: "Skin Concerns",
      author: "",
      authorName: "Kaiteki Skin Aesthetic Clinic",
      reviewPending: true,
      publishedAt: "2027-01-01",
      readingMinutes: 4,
      leadAnswer:
        "Parut keloid tumbuh semula kerana kecenderungannya ada pada kulit, jadi luka baharu boleh memulakan keloid lain. Rawatan boleh meratakan dan mengurangkan gatal, tetapi tidak menjamin ia tidak kembali. Suntikan steroid selalunya dicuba dahulu, bersama silikon atau tekanan. Pembedahan sahaja berisiko tinggi tumbuh semula. Dapatkan pemeriksaan awal bagi keloid yang kecil dan baharu.",
      concerns: ["acne-scars", "skin-tags-moles"],
      faqs: [
        {
          q: "Parut keloid boleh hilang ke?",
          a: "Jarang hilang sendiri, dan tiada rawatan yang menjamin ia tidak kembali. Banyak keloid boleh diratakan dan dikurangkan gatalnya, dan ada yang kekal begitu bertahun-tahun.",
        },
        {
          q: "Bahaya ke kalau keloid dibiarkan?",
          a: "Keloid yang telah disahkan tidak berbahaya. Ia mungkin terus membesar berbulan-bulan atau bertahun-tahun, kemudian berhenti. Ada yang kekal gatal atau sakit, dan yang besar di atas sendi boleh menyukarkan pergerakan.",
        },
        {
          q: "Suntikan keloid sakit ke?",
          a: "Boleh terasa sakit kerana parutnya padat. Krim kebas atau penyejukan boleh digunakan dahulu. Biasanya beberapa suntikan dibuat selang beberapa minggu.",
        },
        {
          q: "Boleh ke tindik telinga semula jika pernah dapat keloid?",
          a: "Lebih baik tidak. Orang yang pernah mendapat keloid lebih mudah mendapat yang baharu, dan cuping telinga ialah tempat yang biasa.",
        },
        {
          q: "Adakah keloid sejenis kanser?",
          a: "Tidak. Namun beberapa ketumbuhan kulit boleh kelihatan sepertinya. Dapatkan pemeriksaan jika ia berdarah, menjadi luka, cepat membesar atau muncul tanpa kecederaan.",
        },
      ],
    },
    {
      // kt148, see the English entry for sources. Published 1 January 2027; doctor review
      // pending.
      slug: "botulinum-toxin-by-area",
      image: "https://cdn.kaiteki.my/blog/botulinum-toxin-by-area/upper-face-lines-cover.png",
      imageAlt:
        "Ilustrasi garis seorang wanita dengan kedut di dahi. Dahi, ruang antara kening dan hujung luar mata diwarnakan merah jambu",
      title: "Toksin botulinum mengikut kawasan: kedut dahi, antara kening dan hujung mata",
      seoTitle: "Toksin Botulinum: Kedut Dahi & Hujung Mata | Kaiteki",
      description:
        "Bagaimana toksin botulinum dirancang untuk kedut dahi, garis antara kening dan kedut hujung mata: otot yang terlibat, risikonya, dan bila ia tidak membantu.",
      category: "Device & Injectables",
      author: "",
      authorName: "Kaiteki Skin Aesthetic Clinic",
      reviewPending: true,
      publishedAt: "2027-01-01",
      readingMinutes: 4,
      leadAnswer:
        "Di bahagian atas muka, toksin botulinum digunakan untuk kedut dahi, garis antara kening dan kedut hujung mata. Ia melemahkan otot di sebaliknya, jadi ia sesuai untuk kedut yang muncul semasa bergerak. Doktor merancang kawasan ini bersama kerana merawat dahi sahaja boleh membuat kening terasa berat. Ia ubat preskripsi.",
      concerns: ["fine-lines-wrinkles"],
      treatments: ["botulinum-toxin", "dermal-fillers", "skin-booster"],
      faqs: [
        {
          q: "Boleh ke rawat kedut hujung mata sahaja?",
          a: "Selalunya boleh. Otot itu bekerja agak berasingan daripada dahi. Doktor melihat cara anda senyum dahulu, kerana rawatan yang terlalu rendah di pipi boleh mengubah senyuman.",
        },
        {
          q: "Adakah kening saya akan jatuh selepas rawatan dahi?",
          a: "Kening boleh terasa berat untuk seketika jika otot dahi dilemahkan terlalu banyak, atau jika kening anda memang rendah. Ia hilang dalam beberapa minggu. Merancang dahi dan kawasan antara kening bersama-sama mengurangkan kemungkinannya.",
        },
        {
          q: "Kedut jadi lebih teruk ke kalau berhenti?",
          a: "Tidak. Pergerakan kembali dan kedut menjadi seperti yang sepatutnya. Rawatan tidak menjadikannya lebih dalam.",
        },
        {
          q: "Berapa kerap bahagian atas muka boleh dirawat?",
          a: "Tidak lebih kerap daripada kira-kira setiap tiga bulan, dan ramai yang menunggu lebih lama. Doktor menentukan selepas melihat berapa banyak pergerakan sudah kembali.",
        },
        {
          q: "Apa beza toksin botulinum dengan filler untuk kedut?",
          a: "Toksin botulinum melemahkan otot, jadi ia untuk kedut yang muncul semasa bergerak. Filler ialah gel yang menambah isi, jadi ia untuk lekuk dan lipatan. Risikonya juga berbeza.",
        },
      ],
    },
    {
      // kt144 · BM on filler hidung (90/14), thread lift hidung, hidung mancung (1,600/20). Doctor
      // review pending. Notes and sources: see the English entry.
      slug: "nose-filler-vs-nose-thread-lift",
      image: "https://cdn.kaiteki.my/blog/nose-filler-vs-nose-thread-lift/nose-bridge-and-tip-cover.png",
      imageAlt:
        "Ilustrasi garis seorang wanita dari sisi, dengan batang hidung dan hujung hidung diwarnakan merah jambu sebagai dua kawasan berasingan",
      title: "Filler hidung atau thread lift hidung: yang mana sesuai dengan hidung anda?",
      seoTitle: "Filler Hidung atau Thread Lift Hidung? | Kaiteki",
      description:
        "Filler hidung atau thread lift hidung untuk hidung mancung? Apa yang setiap satu boleh ubah, yang mana boleh dilarutkan, dan risiko kepada kulit dan mata.",
      category: "Device & Injectables",
      author: "",
      authorName: "Kaiteki Skin Aesthetic Clinic",
      reviewPending: true,
      publishedAt: "2027-01-02",
      readingMinutes: 5,
      leadAnswer:
        "Filler hidung sesuai untuk batang hidung rendah atau lekuk kecil, dan mungkin boleh dilarutkan jika ia asid hialuronik. Thread lift hidung juga boleh menyokong hujung hidung, tetapi benang tidak boleh dilarutkan dan boleh menyebabkan jangkitan atau menembusi kulit. Kedua-duanya tidak mengecilkan hidung. Filler di hidung ada risiko yang jarang berlaku tetapi serius terhadap kulit dan penglihatan.",
      concerns: ["face-contouring"],
      treatments: ["nose-thread-lift", "dermal-fillers"],
      faqs: [
        {
          q: "Mana lebih tahan lama, filler hidung atau thread lift?",
          a: "Kedua-duanya tidak kekal dan sangat berbeza antara individu, jadi berhati-hati dengan sesiapa yang menjanjikan tempoh tertentu. Benang biasanya diserap dalam beberapa bulan, kadangkala lebih lama, dan perubahannya juga berkurang.",
        },
        {
          q: "Boleh ke filler atau thread mengecilkan hidung?",
          a: "Tidak. Kedua-duanya menambah bahan. Garis yang lebih lurus boleh membuat hidung nampak lebih kemas dari sisi, tetapi ia tidak lebih kecil. Hanya pembedahan mengecilkan hidung.",
        },
        {
          q: "Filler hidung lebih bahaya ke daripada filler di tempat lain?",
          a: "Hidung antara kawasan yang lebih berisiko kerana salur darahnya kecil dan bersambung dengan salur darah mata. Risikonya jarang tetapi serius, jadi tanya bagaimana klinik menguruskan salur tersumbat.",
        },
        {
          q: "Boleh pakai cermin mata selepas filler atau thread?",
          a: "Cermin mata yang berat boleh menekan batang hidung semasa ia menyesuaikan diri. Tanya doktor berapa lama perlu dielakkan, dan pertimbangkan kanta sentuh atau bingkai yang ringan.",
        },
        {
          q: "Boleh buat thread lift jika pernah buat filler hidung?",
          a: "Mungkin, selepas doktor memeriksa bakinya. Filler mungkin perlu dilarutkan dahulu. Beritahu apa yang digunakan dan bila.",
        },
      ],
    },
    {
      // kt152 · BM on "titanium lifting" (people search the English name; unmeasured). Information
      // only. Doctor review pending. Sources: see the English entry.
      slug: "alma-titanium-lifting",
      title: "Titanium lifting: cara ia berfungsi, risikonya dan apa yang perlu ditanya",
      seoTitle: "Titanium Lifting: Apa Itu, Sesi & Risikonya | Kaiteki",
      description:
        "Apa itu titanium lifting? Kaedah laser untuk pipi dan garis rahang yang mula kendur. Bilangan sesi, risiko, beza dengan HIFU dan soalan penting.",
      category: "Treatments Explained",
      author: "",
      authorName: "Kaiteki Skin Aesthetic Clinic",
      reviewPending: true,
      informationOnly: true,
      publishedAt: "2027-01-02",
      readingMinutes: 4,
      leadAnswer:
        "Seperti yang biasa diterangkan, titanium lifting memanaskan kulit dengan laser tiga gelombang, 755, 810 dan 1064 nm, dengan tujuan menegangkan pipi dan garis rahang yang mula kendur. Laser jenis ini direka untuk membuang bulu. Klinik selalunya menyebut tiga hingga enam sesi, selang dua hingga empat minggu. Ia tidak menggantikan facelift dan boleh menipiskan bulu muka. Hasil berbeza antara individu.",
      concerns: ["face-lifting", "aging", "face-contouring"],
      treatments: ["hifu", "ultherapy", "radiofrequency"],
      faqs: [
        {
          q: "Berapa lama titanium lifting bertahan?",
          a: "Berbeza-beza, dan ia tidak kekal. Klinik biasanya menyebut tempoh beberapa bulan, kerana kulit terus menua. Ada yang mencadangkan satu sesi ulangan selepas siri pertama.",
        },
        {
          q: "Sesuai ke titanium lifting untuk pipi yang kendur di rahang?",
          a: "Untuk kendur yang awal dan ringan, ia mungkin membantu. Untuk yang teruk, ia biasanya tidak mencukupi, dan elok bertanya kepada doktor tentang pilihan lain, termasuk pembedahan.",
        },
        {
          q: "Selamat ke titanium lifting untuk kulit Asia?",
          a: "Ia boleh digunakan pada kulit Asia dengan tetapan yang berhati-hati dan penyejukan. Kebimbangan utama ialah kulit menjadi gelap, yang lebih mungkin jika kulit anda baru gelap kerana matahari atau ada jeragat. Jika kulit baru gelap kerana matahari, rawatan ditangguhkan. Jika ada jeragat, rawatan lain mungkin lebih sesuai.",
        },
        {
          q: "Sama ke titanium lifting dengan HIFU?",
          a: "Tidak. Titanium lifting menggunakan cahaya laser dan memanaskan kulit serta lapisan betul-betul di bawahnya. HIFU menggunakan ultrasound berfokus pada titik yang lebih dalam.",
        },
        {
          q: "Boleh ke lelaki berjanggut buat titanium lifting?",
          a: "Boleh, tetapi laser ini boleh menipiskan atau membuang bulu di laluannya. Beritahu doktor jika anda mahu mengekalkan janggut supaya kawasan itu dielakkan atau rawatan lain dipilih.",
        },
      ],
    },
    {
      // kt151, see the English entry for sources. Published 1 January 2027; doctor review
      // pending.
      slug: "profhilo",
      title: "Profhilo: apa yang dijangka minggu demi minggu, dan beza dengan Structura",
      seoTitle: "Profhilo: Apa Itu, Hasil & Beza Structura | Kaiteki",
      description:
        "Apa itu suntikan Profhilo untuk kulit kering atau sedikit longgar, apa yang dijangka dari hari pertama hingga bulan ketiga, beza Structura dan risikonya.",
      category: "Device & Injectables",
      author: "",
      authorName: "Kaiteki Skin Aesthetic Clinic",
      reviewPending: true,
      publishedAt: "2027-01-01",
      readingMinutes: 4,
      leadAnswer:
        "Profhilo ialah suntikan asid hialuronik yang merebak di dalam kulit untuk kelembapan dan kulit yang sedikit longgar. Bonjol kecil reda dalam kira-kira sehari, kunjungan kedua selepas sebulan, dan perubahannya dinilai pada bulan kedua atau ketiga. Ia tidak mengisi lekuk atau mengangkat kulit kendur. Hasil berbeza antara individu.",
      concerns: ["fine-lines-wrinkles", "aging"],
      treatments: ["skin-booster"],
      technology: ["profhilo"],
      faqs: [
        {
          q: "Profhilo ialah filler ke?",
          a: "Bukan dalam erti kata biasa. Kedua-duanya asid hialuronik, tetapi filler ialah gel yang mengekalkan bentuk untuk menambah isi. Profhilo merebak dan digunakan untuk kualiti kulit.",
        },
        {
          q: "Sakit ke suntikan Profhilo?",
          a: "Kebanyakan orang berasa pedih sekejap di setiap titik, kira-kira lima di setiap belah. Krim kebas boleh disapu dahulu. Rasa sakit biasanya hilang dalam sehari dua.",
        },
        {
          q: "Boleh terus kerja selepas Profhilo?",
          a: "Biasanya boleh, jika anda tidak kisah dengan bonjol kecil dan mungkin lebam untuk sehari dua. Elakkan senaman berat, sauna dan menggosok muka mengikut tempoh yang doktor nasihatkan.",
        },
        {
          q: "Profhilo Structura untuk apa?",
          a: "Untuk sokongan yang mula berkurang di sisi muka, di hadapan telinga. Ia lebih pekat daripada Profhilo dan diletakkan lebih dalam. Ia bukan untuk lekuk yang dalam atau banyak kulit berlebihan.",
        },
        {
          q: "Boleh buat Profhilo jika sudah ada filler?",
          a: "Selalunya boleh, tetapi doktor perlu tahu di mana filler itu, jenisnya dan bila ia dibuat. Kedua-duanya biasanya dirancang untuk kawasan atau hari yang berbeza.",
        },
      ],
    },
    {
      // kt154, see the English entry for sources. Published 1 January 2027; doctor review
      // pending.
      slug: "skin-bumps",
      title: "Bintik kecil di muka tapi bukan jerawat: apa jenisnya?",
      seoTitle: "Bintik Kecil di Muka Bukan Jerawat: Apa Dia? | Kaiteki",
      description:
        "Bintik kecil di muka tapi bukan jerawat? Kenal pasti mengikut kawasan, rasa dan gatal: milia, liang tersumbat, yis, ruam panas, ketuat, dan bila perlu doktor.",
      category: "Skin Concerns",
      author: "",
      authorName: "Kaiteki Skin Aesthetic Clinic",
      reviewPending: true,
      publishedAt: "2027-01-01",
      readingMinutes: 5,
      leadAnswer:
        "Bintik kecil di muka yang bukan jerawat selalunya liang pori tersumbat, milia, ruam panas atau folikulitis yis. Titik putih yang keras di sekeliling mata biasanya milia. Bintik gatal yang sama saiz di dahi biasanya kerana yis. Jumpa doktor untuk mana-mana bintik yang membesar, berdarah, berkilat seperti mutiara atau tidak sembuh.",
      concerns: ["acne", "skin-tags-moles"],
      faqs: [
        {
          q: "Kenapa tiba-tiba banyak bintik kecil di muka?",
          a: "Biasanya ada pencetusnya: panas dan peluh, produk baharu, pelitup muka, antibiotik atau krim steroid. Kembali kepada rutin yang ringkas, dan jumpa doktor jika ia merebak, gatal atau tidak reda dalam dua minggu.",
        },
        {
          q: "Macam mana rupa fungal acne?",
          a: "Banyak bintik kecil yang hampir sama saiz, selalunya gatal, di dahi, garis rambut, dada atau belakang, dengan sedikit atau tiada blackhead. Ia berpunca daripada yis dalam folikel rambut dan memerlukan rawatan antikulat, bukan krim jerawat.",
        },
        {
          q: "Boleh picit bintik kecil di muka ke?",
          a: "Lebih baik jangan. Kebanyakannya tiada apa untuk dikeluarkan, dan memicit boleh menyebabkan jangkitan, parut atau kesan gelap yang kekal berbulan-bulan.",
        },
        {
          q: "Bintik kecil di muka boleh hilang sendiri?",
          a: "Ada yang boleh. Ruam panas hilang dalam beberapa hari apabila badan sejuk, dan milia mungkin hilang dalam beberapa minggu hingga bulan. Syringoma dan kelenjar minyak yang membesar biasanya kekal, manakala ketuat boleh hilang dengan masa.",
        },
        {
          q: "Bolehkah bintik kecil di muka menjadi tanda kanser kulit?",
          a: "Jarang, tetapi boleh. Perhatikan satu bintik yang berkilat seperti mutiara, membesar, mudah berdarah atau ada luka yang tidak sembuh, dan dapatkan pemeriksaan segera.",
        },
      ],
    },
    {
      // kt150, see the English entry for sources. Published 1 January 2027; doctor review
      // pending.
      slug: "mounjaro",
      title: "Mounjaro: apa itu, siapa yang tidak boleh guna, dan kesan sampingan",
      seoTitle: "Apa Itu Mounjaro? Kesan Sampingan dan Risiko | Kaiteki",
      description:
        "Maklumat tentang Mounjaro (tirzepatide) di Malaysia: cara ia berfungsi, siapa yang menentukan, siapa yang tidak boleh guna, kesan sampingan dan tanda kecemasan.",
      category: "Weight & Wellness",
      author: "",
      authorName: "Kaiteki Skin Aesthetic Clinic",
      reviewPending: true,
      hideBooking: true,
      publishedAt: "2027-01-01",
      readingMinutes: 4,
      leadAnswer:
        "Mounjaro ialah nama jenama tirzepatide, suntikan mingguan yang memerlukan preskripsi doktor. Ia digunakan untuk diabetes jenis 2 dan, bagi sesetengah orang dewasa, untuk pengurusan berat badan bersama perubahan pemakanan dan aktiviti. Ia tidak sesuai untuk semua orang. Kesan sampingan pada perut kerap berlaku, dan sakit perut teruk atau hilang penglihatan tiba-tiba memerlukan rawatan hospital.",
      faqs: [
        {
          q: "Adakah Mounjaro berdaftar di Malaysia?",
          a: "Ya. Ia ubat preskripsi, jadi doktor berdaftar perlu memeriksa anda dahulu. Anda boleh menyemak nombor MAL mana-mana produk di laman web NPRA.",
        },
        {
          q: "Mounjaro sama dengan insulin ke?",
          a: "Tidak. Kedua-duanya disuntik di bawah kulit, tetapi tirzepatide bertindak pada reseptor hormon usus. Jika digunakan bersama insulin atau sesetengah pil diabetes, risiko gula darah rendah lebih tinggi, jadi doktor mungkin perlu melaraskan ubat itu.",
        },
        {
          q: "Apakah kesan sampingan Mounjaro yang paling serius?",
          a: "Kesan serius jarang berlaku. Antaranya keradangan pankreas, masalah pundi hempedu, alahan teruk, kerosakan buah pinggang akibat kekurangan air, dan hilang penglihatan tiba-tiba. Sakit perut teruk, perubahan penglihatan mendadak atau sukar bernafas perlu rawatan kecemasan.",
        },
        {
          q: "Boleh guna Mounjaro kalau hanya mahu turun beberapa kilogram?",
          a: "Itu sahaja biasanya bukan alasan untuk memberi preskripsi. Doktor melihat berat, kesihatan dan risiko anda. Perubahan makanan, aktiviti atau tidur, atau tiada rawatan, mungkin lebih sesuai.",
        },
        {
          q: "Boleh ambil Mounjaro semasa mengandung atau menyusu?",
          a: "Ia tidak digunakan semasa mengandung, dan perlu dihentikan sekurang-kurangnya satu bulan sebelum cuba mengandung. Jika menyusu, tanya doktor dahulu. Jika anda mendapati diri mengandung semasa menggunakannya, hubungi doktor segera.",
        },
      ],
    },
    {
      // kt135, see the English entry for sources. Published 1 January 2027; doctor review
      // pending.
      slug: "rejuran-healer",
      title: "Apa itu Rejuran Healer? Fungsi, jenis dan siapa yang tidak sesuai",
      seoTitle: "Apa Itu Rejuran Healer? Fungsi dan Jenis | Kaiteki",
      description:
        "Apa itu Rejuran Healer? Fungsi suntikan DNA salmon, beza jenis Rejuran Healer, HB, i dan S, siapa yang perlu mengelaknya, serta keadaan kulit selepas suntikan.",
      category: "Device & Injectables",
      author: "",
      authorName: "Kaiteki Skin Aesthetic Clinic",
      reviewPending: true,
      publishedAt: "2027-01-01",
      readingMinutes: 4,
      leadAnswer:
        "Rejuran Healer ialah skin booster daripada DNA salmon yang ditulenkan, disuntik sedikit demi sedikit ke dalam kulit. Ia digunakan untuk garis halus, tekstur kasar dan pelindung kulit yang lemah, dan perubahannya perlahan. HB menambah asid hialuronik, i untuk kulit nipis dekat mata, dan S untuk parut jerawat yang cetek. Ia mungkin tidak sesuai jika anda alah kepada ikan atau mengandung.",
      concerns: ["fine-lines-wrinkles", "enlarged-pores", "acne-scars"],
      treatments: ["skin-booster"],
      technology: ["rejuran"],
      faqs: [
        {
          q: "Berapa lama kesan Rejuran bertahan?",
          a: "Tiada tempoh yang tetap. Perubahan muncul dalam beberapa minggu dan berkurang apabila kulit terus menua. Ramai orang membuat beberapa sesi, kemudian satu sesi ulangan setiap beberapa bulan jika doktor rasa berbaloi.",
        },
        {
          q: "Suntikan Rejuran sakit ke?",
          a: "Ia terasa pedih walaupun dengan krim kebas, kerana banyak suntikan kecil. Bawah mata dan atas bibir biasanya paling sensitif. HB mengandungi ubat bius setempat.",
        },
        {
          q: "Boleh buat Rejuran kalau alah makanan laut?",
          a: "Beritahu doktor dahulu. Rejuran berasal daripada salmon, jadi orang yang alah kepada ikan biasanya dinasihatkan supaya tidak menjalaninya. Alahan udang atau ketam ialah alahan yang berbeza, tetapi doktor mungkin tetap menasihatkan supaya tidak menjalaninya. Jangan teruskan sebelum hal ini dibincangkan.",
        },
        {
          q: "Rejuran boleh hilangkan parut jerawat?",
          a: "Ia mungkin melembutkan lekuk yang cetek, dan Rejuran S dibuat untuk tujuan itu. Parut dalam atau sempit biasanya memerlukan rawatan lain mengikut jenis parut.",
        },
        {
          q: "Rejuran sama dengan filler?",
          a: "Tidak. Filler menambah isi padu dan boleh mengubah bentuk. Rejuran bertujuan memperbaiki kulit itu sendiri dan tidak mengisi bahagian cengkung.",
        },
      ],
    },
    {
      // kt138, see the English entry for sources. Published 1 January 2027; doctor review
      // pending.
      slug: "accutane-malaysia",
      title: "Accutane di Malaysia: siapa boleh beri, kesan sampingan dan bahaya",
      seoTitle: "Accutane Malaysia: Kesan Sampingan & Preskripsi | Kaiteki",
      description:
        "Ubat jerawat Accutane (isotretinoin) di Malaysia: untuk jerawat jenis apa, kenapa hanya pakar kulit boleh memberinya, kesan sampingan dan larangan mengandung.",
      category: "Skin Concerns",
      author: "",
      authorName: "Kaiteki Skin Aesthetic Clinic",
      reviewPending: true,
      hideBooking: true,
      publishedAt: "2027-01-01",
      readingMinutes: 4,
      leadAnswer:
        "Accutane ialah jenama isotretinoin, kapsul preskripsi untuk jerawat teruk yang tidak reda dengan rawatan lain. Di Malaysia, hanya pakar kulit boleh memberi preskripsinya. Ia tidak boleh diambil semasa mengandung. Bibir dan kulit kering sangat biasa. Ujian darah, pemeriksaan emosi dan pencegahan kehamilan ialah sebahagian daripada rawatan.",
      concerns: ["acne", "acne-scars"],
      faqs: [
        {
          q: "Boleh beli Accutane tanpa preskripsi di Malaysia?",
          a: "Tidak boleh. Isotretinoin ialah ubat preskripsi, dan hanya pakar kulit boleh memberinya untuk penyakit kulit. Kapsul yang dijual dalam talian tanpa preskripsi mungkin palsu atau tidak selamat untuk anda.",
        },
        {
          q: "Berapa lama perlu makan Accutane?",
          a: "Biasanya beberapa bulan. Pakar kulit menentukan tempohnya mengikut keadaan kulit, kesan sampingan dan ujian darah. Kulit boleh terus bertambah baik beberapa minggu selepas kapsul terakhir.",
        },
        {
          q: "Jerawat boleh datang balik selepas Accutane?",
          a: "Boleh. Ramai orang bebas jerawat untuk tempoh yang lama, tetapi ada yang memerlukan rawatan lagi. Tanya pakar kulit apa yang perlu digunakan selepas itu.",
        },
        {
          q: "Selamatkah Accutane untuk lelaki yang mahu anak?",
          a: "Nasihat semasa menyatakan jumlahnya dalam air mani terlalu sedikit untuk membahayakan bayi. Jangan berkongsi kapsul atau menderma darah semasa rawatan dan sebulan selepasnya, dan tanya pakar kulit jika anda risau.",
        },
        {
          q: "Siapa yang boleh memberi preskripsi Accutane di Malaysia?",
          a: "Untuk penyakit kulit, hanya pakar kulit dalam Daftar Pakar Kebangsaan, atau pakar kulit di fasiliti kesihatan kerajaan. Semak nama pakar itu dalam daftar sebelum membuat temu janji. Doktor am boleh merujuk anda ke klinik kulit kerajaan.",
        },
      ],
    },
  ],
};

export function localePostBySlug(locale: NonDefaultLocale, slug: string): Post | undefined {
  return localePosts[locale].find((p) => p.slug === slug);
}
