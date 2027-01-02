# Publishing a post to kaiteki.my/blog

Everything a post needs, and nothing it does not. Two files, one command.

```
content/data/blog.ts        ← append the metadata entry
content/blog/<slug>.mdx     ← the body
pnpm check:blog             ← the gate (must pass before merge)
```

There is no CMS and no admin UI. A post is code, so it goes through a normal
change: branch → the two files above → `pnpm check:blog` → PR → merge to `main`
(which builds and deploys to kaiteki.my).

**Branch is `content/<slug>`, and a post never gets committed to `main`.** Merge
is the publish event; branch commits and open PRs publish nothing, so iterate as
long as you like. To see it rendered before merge, merge the branch into
`staging` (deploys to staging.kaiteki.my, which is noindexed) — one shared
environment, so only one post at a time sits there.

Two checks bracket the writing: read the results page before the first word
(§0), and have a fresh session review the staged post before the merge (§6).

---

## 0. Before writing: read the results page

The schedule row gives the keyword. The results page tells you what shape the post
has to be, and most weak posts were the wrong shape before a word was written.

Search the primary keyword as a reader in Malaysia would: Google set to Malaysia, in
the post's language. Ubersuggest's SERP analysis (Malaysia) gives the same list with
volumes. Open the top three to five results and note:

- **Format.** What ranks: a short answer, a treatment page, a long guide, a forum
  thread. Match it. If the top five are 600-word answers, a 2,500-word guide is the
  wrong post.
- **AI Overview, featured snippet, People Also Ask.** Whether each appears, and what
  the AI Overview already says. A post that only repeats it earns no click, so note
  what it leaves out. The People Also Ask questions are the `faqs` first candidates.
- **What every result covers.** The reader expects it. Cover it.
- **What is stale or missing.** Superseded devices, old guidance, no Malaysian detail.
- **What only Kaiteki can add.** The doctor's own assessment and review, the devices
  the clinic actually runs (`content/data/technology.ts`), the ten branches.

**Each language gets its own read.** The Chinese and Malay results pages differ from
the English one, so search each edition's own keyword, not a translation.

**For a refresh of a post that already ranks, start from Search Console**: its
queries over the last 28 days, and its title and description beside the results above
it. Impressions with a CTR under 1% usually need a better title, description or
`leadAnswer`, not a longer body.

Put the notes in the PR description under **Results page**, five bullets per
language. The §6 review checks the post against them.

---

## 1. Metadata

Append one object to the `posts` array in `content/data/blog.ts`. Order in the
array does not matter; every page sorts by `publishedAt`.

```ts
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
  reviewedBy: "dr-chew-yuhhui",
  publishedAt: "2026-08-13",
  readingMinutes: 8,
  leadAnswer:
    "Melasma is a chronic pigmentation disorder causing symmetrical brown or grey patches on the face, driven by UV exposure, hormones and genetics. Daily broad-spectrum SPF 50+ is the foundation of every plan. Where that is not enough, doctors add topical brighteners, oral tranexamic acid or low-energy Pico Laser.",
  concerns: ["pigmentation"],
  treatments: ["pico-laser"],
  technology: ["picosure"],
  related: ["how-to-reduce-facial-redness-causes-treatment"],
  faqs: [{ q: "Does melasma come back?", a: "It can, and the usual reason is stopping sun protection." }],
}
```

| Field | Required | Rule |
|---|---|---|
| `slug` | yes | lowercase-kebab, unique, matches the `.mdx` filename. Include the head keyword; never change it after publish (it is the URL). |
| `title` | yes | The visible H1. Sentence case, written for a human. No brand suffix. |
| `seoTitle` | recommended | The `<title>`. **Max 60 characters including `\| Kaiteki`.** Title Case, head keyword first. Omit only when `title` is already under 60. |
| `description` | yes | Meta description, **140–160 characters** (the gate errors outside 120–170). Describes what the reader gets. No "Learn more", no clickbait. |
| `category` | yes | Exactly one of: `Treatments Explained`, `Skin Concerns`, `Device & Injectables`, `Weight & Wellness`, `Skincare`. |
| `image` / `imageAlt` | optional pair | 1440×1080 (4:3). Always a `https://cdn.kaiteki.my/blog/...` URL with the file staged under `content/blog/media/` (§3). Alt describes the picture for someone who cannot see it. Omit both and the post renders a generated motif instead, which is fine. |
| `author` | yes | Doctor slug from `content/data/doctors.ts`, and only if that doctor has agreed to it. Otherwise `""`, with `authorName: "Kaiteki Skin Aesthetic Clinic"`. |
| `reviewPending` | until reviewed | `true` while no doctor has read the text. The page then shows no reviewer and no review date. |
| `hideBooking` | medicine pages | `true` on an information-only page about a prescription medicine: no booking block. |
| `informationOnly` | general-information pages | `true` leaves out the booking block. Put no `AskCta` in the body either. |
| `reviewedBy` | after the review | The slug of the doctor who read it. Never the author by default. Spread reviews across the panel rather than piling them on one name. |
| `publishedAt` | yes | `YYYY-MM-DD`. |
| `updatedAt` | on rewrite | `YYYY-MM-DD` of a substantive edit or medical re-review. Bumping this is what tells Google the post is maintained; do not bump it for a typo. |
| `readingMinutes` | yes | Body words ÷ 225, rounded. The gate warns if it is off by more than 3. |
| `leadAnswer` | yes | **40–60 words** answering the title's question outright, above the fold. This is the block answer engines quote, so it must stand alone. |
| `concerns` / `treatments` / `technology` | at least one | Slugs from the matching data file. These render the "Related pages on our site" links; this is the whole SEO reason /blog exists. |
| `related` | optional | Post slugs. Defaults to same-category posts when omitted. |
| `faqs` | optional | `{ q, a }` pairs shown as an accordion after the article. Questions end in `?`. Visible only, no FAQPage schema (house rule). |
| `featured` | at most one post | Pins the post to the top of the hub. |
| `legacyPath` | migration only | The old `blog.kaiteki.my` path this replaces, e.g. `/discovery-pico-vs-picosure/`. Feeds the 301 map. |

## 2. Body

`content/blog/<slug>.mdx` is plain Markdown. No frontmatter, no imports, no H1
(the title is the H1). Start with one or two orienting paragraphs, then `##`
sections.

Structure that works for these posts:

```md
One paragraph that restates the answer with a little more room than leadAnswer had.

A second paragraph saying what the guide covers.

## Key takeaways

- **Bolded question or label:** the answer in one or two sentences.

## What is <thing>?
## What causes it in Malaysia?
## Daily care
## Professional options
### One option
### Another option
## When to see a doctor
```

Rules the gate enforces:

- **At least two `##` sections.** `###` may only appear under a `##`.
- **At least two internal links**, and every one must resolve to a real page.
  Write them as root-relative Markdown: `[Pico Laser](/treatments/pico-laser)`.
  Valid shapes: `/concerns/<slug>`, `/treatments/<slug>`, `/technology/<slug>`,
  `/locations/<slug>`, `/doctors/<slug>`, `/blog/<slug>`, `/products`, `/`.
  Link on descriptive text, never "click here".
- **No em-dashes** anywhere a reader can see (`—`). Use a comma, colon, bracket
  or full stop. En-dashes in ranges (`10–15%`) are correct and stay.
- **Tables** are Markdown (GFM) and scroll on their own on mobile. Use them for
  real comparisons.

## 3. Media: R2, and nothing under `public/`

**Every image a blog post serves lives in Cloudflare R2** (bucket
`kaiteki-web-prod`, served from `https://cdn.kaiteki.my`). `public/` is for the
rest of the site only; there is no blog media there and none should return.

You do not upload anything by hand. The publish is git-based, so the git push
does it:

1. Put the file at **`content/blog/media/<post-slug>/<descriptive-name>.png`**.
   That directory is not served by Next, it is the upload queue. Descriptive
   filenames are image SEO, so name the file what the picture is, not
   `img-2.jpg`.
2. Reference it as the full CDN URL, mirroring that path exactly:
   `https://cdn.kaiteki.my/blog/<post-slug>/<descriptive-name>.png`.
3. Merge to `staging` or `main`. The deploy workflow syncs
   `content/blog/media/` into the bucket's `blog/` prefix before it builds the
   image, using credentials held in the repo's GitHub secrets. Nothing is
   hardcoded and no author needs the keys.

`pnpm check:blog` fails the PR if a post points anywhere but that host, or if a
CDN URL has no matching file staged for upload, which is the 404 that would
otherwise only show up in production.

`next/image` optimizes an R2 URL exactly like a local file (`next.config.ts`
allows the host), and the JSON-LD passes it through absolute.

The sync only ever adds; it never deletes. Removing a file from git leaves the
old URL serving, deliberately, because it may already be indexed. To retire an
object, delete it from the bucket yourself.

### House illustration style

In-body illustrations share one look, so the blog reads as one publication.
The reference is
`content/blog/media/chin-filler-before-and-after/chin-and-tear-trough-zones.png`.

- Single-weight terracotta line art (`#C8705F`) on warm cream (`#FBF8F3`),
  fine sketch-like hatching in the hair, generous negative space.
- One calm adult figure, neutral expression. East Asian features by default
  (the audience is Malaysian); vary age and sex to fit the topic.
- Treatment zones or features of interest: soft translucent blush-pink fill
  with a thin dotted outline. Nothing else coloured.
- Guide lines, where a diagram needs one: thin dotted charcoal.
- **No text, labels, numbers or arrows in the image.** Words a reader needs go
  in the caption or the body, where search engines can read them (§4,
  `Timeline`).
- No needles, syringes or devices on skin, no patient likeness, never two
  faces side by side (that reads as a before/after, §5).

Generated with GPT Image (Higgsfield `gpt_image_2_5`), 16:9 or 4:3 to match
the `Figure` ratio. Prompt template, filling the bracketed part:

```
Minimal medical editorial illustration on a warm cream background (#FBF8F3).
Elegant single-weight terracotta (#C8705F) line drawing of [subject, view and
pose]. [What is highlighted, as soft translucent blush-pink shaded areas
outlined by thin dotted lines.] Clean, airy, lots of negative space, refined
anatomical sketch style like a premium clinic brochure. No text, no letters,
no labels, no numbers, no arrows, no needles or syringes, single figure only.
```

Look at every result before staging it: check the anatomy, and that the
highlighted zone is where the copy says it is.

**Video is never in the repo and never raw in R2.** R2 serves flat files with
no transcoding or adaptive streaming. Default to a YouTube embed.

## 4. Blocks

Available in any `.mdx` body with no import line (`components/blog/blocks.tsx`):

```mdx
<Figure
  src="https://cdn.kaiteki.my/blog/melasma-treatment-malaysia-causes-skincare/melasma-depth-diagram.png"
  alt="Cross-section showing epidermal, dermal and mixed melasma depths"
  caption="Epidermal pigment sits shallow; dermal pigment sits deeper and needs a different plan."
  ratio="16/9"
/>

<Timeline
  steps={[
    { when: "Day 0", label: "Injection", body: "Some change is visible at once.", mark: true },
    { when: "Days 3–14", label: "Settling", body: "Swelling eases and the shape softens." },
  ]}
  caption="Typical timings. They vary between individuals."
/>

<AskCta
  heading="Not sure which type you have?"
  body="A doctor can tell epidermal from dermal melasma at the consultation, which decides the plan."
  topic="melasma"
/>
```

- `Figure` — in-body imagery. Use this rather than `![]()`: it goes through
  `next/image` (AVIF/WebP, lazy, no layout shift). `alt` is mandatory.
- `Figure` `labels` — name parts of a diagram without putting words in the
  image: `labels={[{ text: "Pico laser", x: 28, y: 91 }]}`, where x and y are
  the label's centre as a percentage of the image. Rendered as HTML over the
  picture, so it is crawlable. Check the positions against the image.
- `Timeline` — a staged sequence (recovery, a course of sessions) as real
  text in an `<ol>`. Never put words a reader needs inside an image: Google and
  answer engines cannot read them. `mark: true` fills a milestone's dot.
- `AskCta` — one mid-article WhatsApp CTA for long posts. At most one; the
  closing CTA is rendered by the page already.

### Visual blocks (`components/blog/visual-blocks.tsx`)

They make a post scannable without putting a single word inside an image:
every one renders as real HTML (a list, a table, a paragraph), so it counts
for SEO and answer engines exactly like prose. Reference post:
`content/blog/sculptra-vs-radiesse.mdx`.

```mdx
## Key takeaways

<Takeaways
  items={[
    { icon: "clock", lead: "Timing is the main difference", body: "One gives some support on the day; the other builds over weeks." },
    { icon: "lock", lead: "Neither can be dissolved", body: "So careful assessment beforehand matters more." },
  ]}
/>

<StageTimeline
  options={["Option A", "Option B"]}
  stages={[
    { stage: "On the day", cells: [{ notice: "little", text: "..." }, { notice: "some", text: "..." }] },
    { stage: "The months after", cells: [{ notice: "main", text: "..." }, { notice: "main", text: "..." }] },
  ]}
  caption="Timing only, not the size of a result. How much change you see, and when, varies between individuals."
/>

<Note icon="shield" title="Who should not have either" body="..." />

<Checklist items={["A question to ask at consultation.", "Another one."]} />

| | <ProductImage src="https://cdn.kaiteki.my/blog/<slug>/<product>.jpg" alt="..." /> Product A | ... |
```

- `Takeaways` — the key points as an annotated list (icon, bold lead, a
  sentence), two columns on wide screens. Keep the `## Key takeaways` heading
  above it in markdown, so it stays a real H2. Two to six items.
- `StageTimeline` — two options compared over stages, as a real table.
  `notice` is `little`, `some` or `main`: **timing, never the size of a
  result**, and never a figure (house rule, §5). Always keep the caption that
  says so. Use it only where the copy already says the same thing in words.
- `Note` — one point the reader must not miss (who should not have it, a
  safety point). Once or twice a post at most.
- `Checklist` — things to do or to ask, each with a check mark.
- `ProductImage` — a small packshot inside a table header cell. Same rules
  as `Figure`: staged under `content/blog/media/`, `alt` mandatory.
- Icons, named as strings: `layers`, `clock`, `lock`, `tone`, `shield`,
  `badge`, `check`, `eye`, `search`, `sparkle`, `sun`, `droplet`.
- **No charts of outcomes.** A curve of "improvement over time" reads as a
  results claim under MAB rules even with no numbers on it. Use
  `StageTimeline` instead.

Everything else the page renders for you from metadata: breadcrumbs, byline and
reviewer line, hero image, lead answer, table of contents, FAQ accordion,
related-pages links, author card, medical disclaimer, closing CTA, JSON-LD.
Do not hand-write any of those in the body.

## 5. Compliance (YMYL, Malaysian medical advertising)

Non-negotiable, and no regex catches these. `docs/02` §8 is the full rule set.

- No outcome or efficacy guarantees. Hedge with "may improve" or "can help";
  never "removes", "cures", "permanent", "guaranteed".
- No before/after imagery, no patient photos, no testimonials, no reviews.
- No superlatives about the clinic ("best", "leading", "number one").
- No prices, no "from RM", no promotional discounts in editorial copy.
- **No study citations on the page** (client decision, December 2026). No "a 2024
  study in *Journal*…", no "a review in…", no research or evidence sections, and
  no figures that only a study could back (rates, durations, patient counts).
  State well-established clinical points plainly and hedged; cut anything that
  needs a study to stand. Regulator facts (an FDA or MDA approval) and
  clinical-body guidance are fine. Keep the sources you checked in a code
  comment beside the post's metadata, for reviewers, never in the body. No
  evidence caveats either ("the evidence is still developing", "has the most
  evidence", "there is no evidence that…"): say what is true plainly, or leave
  it out. Say that results vary between individuals.
- Say plainly when something is not suitable, and that a doctor assesses first.

## 6. Before you merge

```bash
pnpm check:blog    # the contract above, machine-checked
pnpm typecheck     # the metadata object is typed; this catches a bad field
pnpm build         # optional locally; Vercel builds it on deploy
```

`check:blog` prints warnings (thin description, few internal links, reading time
drift) and errors (anything that would ship broken). Warnings are a judgement
call. Errors block.

### A fresh session reviews the staged post

`check:blog` proves the post is well formed, not that it is right. The session
that wrote the post is the worst judge of that: it remembers what it meant to
write, not what shipped. Give the review to a new Claude session, or a subagent,
that has only the schedule row, the PR description and the staging URL. Not the
drafting conversation.

It reads the post on staging, every language edition, and checks:

1. `leadAnswer` answers the title's question on its own, in 40 to 60 words.
2. No study or journal citations, research sections or study-only figures in
   the body, FAQs or lead answer (§5). Every clinical claim is well established
   and hedged.
3. Nothing from §5: no outcome guarantees, before/after, testimonials,
   superlatives about the clinic, prices or promotions.
4. Every device or treatment named is one the clinic runs, linked to its page.
5. It covers what the **Results page** notes say every result covers, and has the
   thing only Kaiteki can add.
6. The `faqs` answer real People Also Ask questions where there are any.
7. Where the post exists in more than one language, each edition has the same
   blocks as the English: every table, visual block, image and FAQ. Compare block
   by block. A dropped block raises no error and only shows on the page.

It returns defects, each naming the section, what is wrong and the fix, and
posts them as a PR comment. "Make it more authoritative" is not a defect. "What
causes it: the 70% recurrence figure only stands with a study behind it. Cut it" is.

Fix only the sections it names, then review those sections again. **Two rounds
at most.** Whatever is still open goes in the PR description under **Open**, for
the person who merges. The human merge stays: the reviewer has already done the
checklist, so the person merging spends their time on the medical judgement.
