// Lightweight content types for the style-approval sample.
// Zod-validated typed data + the full field contract land in docs/07 §3; these
// mirror docs/05 §9 closely enough to render the sample pages faithfully.

export type NavCategory =
  | "Lasers"
  | "Lifting & Tightening"
  | "Body & Slimming"
  | "Injectables"
  | "Facials"
  | "Hair Removal"
  | "Regenerative"
  | "Eyes";

export type Region = "Kuala Lumpur" | "Selangor" | "Johor" | "Sabah";

export interface Faq {
  q: string;
  a: string;
}

/** 2:1 photo, subject left. The caption carries the meaning, so alt is "" —
 *  shared by `Concern` and `Treatment` rather than declared twice: the sources
 *  are one family and the container is one component (docs/14). */
export interface Figure {
  src: string;
  caption: string;
}

/** A labelled zone photograph — a 1:1 transparent die-cut on page ground, never
 *  a tint band. The object half of the `Treatment.areas` union. */
export interface AreaZone {
  label: string;
  src: string;
}

/** A body section of a treatment/concern page (answer-first). */
export interface Section {
  heading: string;
  /** Paragraphs of body copy. */
  body: string[];
  /** Optional bullet list rendered after the paragraphs. */
  list?: string[];
}

export interface Treatment {
  slug: string;
  name: string;
  category: NavCategory;
  /** Hero + card photo, https://cdn.kaiteki.my/treatments/<slug>/hero.jpg (Media Sync).
   *  Optional — treatments without one fall back to the generated motif. */
  image?: string;
  /** Describes what the hero photograph shows. Falls back to a generic
   *  "<name> treatment at Kaiteki" alt when unset. */
  imageAlt?: string;
  /** One compliant sentence — used on cards, hubs and meta. */
  summary: string;
  /** Short duration/downtime tag shown on hub cards, e.g. "15-30 min · Minimal downtime (1-2 days)". */
  durationDowntime?: string;
  /** 40–60 word answer-first capsule (docs/05 §1.3). */
  leadAnswer: string;
  /** Related treatment slugs. */
  related: string[];
  /** Deep body — present for fully authored pages (e.g. pico-laser). */
  sections?: Section[];
  faqs?: Faq[];
  /** Device/brand name shown in the technology context. */
  device?: string;
  /** Typical number of sessions for a course, e.g. "4-6". Session time and
   *  downtime are already carried in `durationDowntime`. */
  typicalSessions?: string;
  /** Areas this treatment is commonly applied to. A string renders as a text
   *  chip, an object as a die-cut zone photograph with its label beneath — one
   *  concept, one field (docs/14). Mixing the two in one array fails Q-20. */
  areas?: (string | AreaZone)[];
  /** Who this treatment is generally appropriate for — paired with
   *  `notSuitableFor` as a scannable suitable/not-suitable checklist. */
  suitableFor?: string[];
  /** Contraindications / who should avoid this treatment (docs/05 §9) —
   *  paired with `suitableFor`. Before/after photography is authored on
   *  concerns only; a treatment page derives its concerns' set
   *  (docs/adr/0001-before-after-imagery.md §6). */
  notSuitableFor?: string[];
  /** Factual comparison vs alternative treatments for the same concerns. */
  comparisons?: { name: string; bestFor: string; downtime: string }[];
  /** Pre-treatment care bullets. */
  preCare?: string[];
  /** Post-treatment care bullets. */
  postCare?: string[];
  // ── Treatment-template v2 blocks (config/treatments.json). Every field is
  // optional: a block renders only when its data exists, so switching a block
  // off is a data edit, not a code edit. Block IDs match the spec.

  /** @deprecated No longer rendered: the fact strip was removed site-wide
   *  (2026-11). Kept only until the data is stripped from content/; then delete. */
  facts?: { value: string; label: string }[];
  /** T-03 jump nav. No longer rendered: the horizontal bar retired with the
   *  heading gutter (docs/14 §"The contents rail"), and the sticky contents
   *  rail derives its own list. Survives as the authored ordering hint. */
  jumpNav?: { id: string; label: string }[];
  /** T-06 routing module: sub-groups of the concern space, each linked out. */
  routes?: { title: string; body: string; links: { href: string; label: string }[] }[];
  /** T-06 closing note — one honest limit or sequencing caveat. */
  routesNote?: string;
  /** T-07 archetype variant module (Full depth only). Factual difference in
   *  delivery, never a ranking between devices (rule R-02). */
  variantModule?: {
    heading: string;
    intro: string;
    items: { eyebrow: string; title: string; body: string; href?: string; hrefLabel?: string }[];
    note?: string;
  };
  /** T-08 mid-page CTA. Heading authored per page, never hardcoded. */
  ctaMid?: { heading: string; body: string };
  /** T-09 "who should avoid it" — bold lead-in per bullet. */
  avoidIf?: { lead: string; body: string }[];
  /** T-09 closing paragraph on what to bring to consultation. */
  bringToConsult?: string;
  /** T-10 five steps. Step 1 must say the first visit is a consultation. */
  sessionSteps?: { title: string; body: string }[];
  /** T-11 recovery bands (archetype-specific) — physical healing only. */
  afterSession?: {
    intro: string;
    bands: { title: string; body: string }[];
    aftercare: string;
  };
  /** T-12 risks. `cannotDo` needs at least three real limits (rule R-05), and
   *  `pigmentNote` is mandatory on every energy-based treatment. */
  risks?: {
    intro: string;
    common: string;
    lessCommon: string;
    pigmentNote?: string;
    cannotDo: string[];
    disclose: string;
  };
  /** T-12b when to get help afterwards: emergency signs first, then same-day signs.
   *  General advice, for a procedure whose complications need fast treatment. */
  warningSigns?: {
    heading: string;
    intro: string;
    groups: { title: string; items: string[]; note: string }[];
  };
  /** T-13 cost factors. Factors only — no figures, no ranges, no "from RM".
   *  `heading` replaces the shared "What affects the number of sessions, and
   *  the cost" where a page has a price query worth naming in its H2 (kt112). */
  costFactors?: { heading?: string; intro: string; factors: string[]; outro?: string };
  /** T-14 manufacturer images (Full only). Labelled in four places or omitted
   *  entirely — never shipped half-labelled (rule R-07). */
  manufacturerImages?: { src: string; alt: string; caption: string }[];
  /** Photographs inside the reading column, placed one per two prose sections —
   *  so a treatment must not declare more than floor(sections / 2) of them, or
   *  the surplus is dropped silently (Q-23). */
  figures?: Figure[];
  /** An ordered procedure sequence. Numbered because the order is the
   *  information. Sources are 156×156 icons and the cell is capped there:
   *  upscaling an icon is visibly soft (Q-19). */
  steps?: { label: string; src: string; body: string }[];
  /** Kaiteki's own photos of this treatment being performed — the treatment
   *  twin of `Concern.visitImages`. A device in use, never an outcome. */
  procedureImages?: { src: string; caption: string }[];
  /** T-17 one-line reason per related treatment slug, framed around what this
   *  treatment does NOT do. */
  relatedReasons?: Record<string, string>;

  /** Compliance + review (placeholder values for the sample — docs/05 §9). */
  reviewedBy: string; // doctor slug
  lastReviewed: string; // ISO date
  /** SEO-optimized <title>, 50–60 chars, brand baked in (docs/10). */
  seoTitle?: string;
  /** SEO meta description, 140–160 chars (docs/10). */
  seoDescription?: string;
}

export type TechType = "device" | "injectable";

/** A technology page section. `links` render under its copy as contextual
 *  routes to related pages: `href` is fixed, `label` is translated copy. */
export interface TechSection extends Section {
  links?: { label: string; href: string }[];
}

/** A device or injectable that powers one or more treatments. Its link to a
 *  treatment is the ONLY authored edge (many-to-many); concerns are derived. */
export interface Technology {
  slug: string;
  name: string;
  /** Reuses the treatment NavCategory taxonomy (group of its primary treatment). */
  group: NavCategory;
  /** "device" (machine) or "injectable" (consumable). */
  type: TechType;
  /** Treatment slugs this powers — the ONLY authored edge. Many-to-many. */
  treatments: string[];
  /** Photo under https://cdn.kaiteki.my/images/technology/. Optional — items without one fall
   *  back to the generated motif until real product photography lands. */
  image?: string;
  /** Describes what the photograph shows. Falls back to a generic alt when unset. */
  imageAlt?: string;
  /** One compliant, factual sentence. */
  summary: string;
  /** Optional rich body — carried over for the 3 converted pages. */
  sections?: TechSection[];
  faqs?: Faq[];
  /**
   * 40-60 word answer-first capsule, as treatment and concern pages carry
   * (docs/02 §9.3). Optional while the 36 pages are authored one batch at a
   * time; `docs/15` item 2.3 fills every one. Write it for *this* device: a
   * capsule that would read the same with another brand name in it is the
   * sameness problem in miniature (docs/16 R4).
   */
  leadAnswer?: string;
  /** @deprecated No longer rendered: the fact strip was removed site-wide
   *  (2026-11). Kept only until the data is stripped from content/; then delete. */
  facts?: { value: string; label: string }[];
  /**
   * "What affects the cost" — factors only. **Never a figure, a range or a
   * currency string**: the client settled this on 2026-09-20 and
   * `docs/15` item 2.4 adds the lint that enforces it.
   */
  costFactors?: { intro: string; factors: string[]; outro?: string };
  /** Optional device-brand logo (existing /images/tech logos). */
  device?: string;
  /**
   * The clinic's own before/after photographs of this product, under the
   * conditions of ADR-0001 §3 (captioned, disclaimed, never schema). Unlike a
   * treatment page these are credited to the product, because the clinic
   * filed them by it (docs/adr/0001-before-after-imagery.md §7).
   */
  results?: Concern["results"];
  /**
   * Visual blocks rendered after `sections`, in order, each with its own h2 and
   * anchor (components/tech-blocks.tsx). For pages that read better scanned than
   * read: icon cards, a timeline, chips, a callout, paired checklists, or a
   * named diagram. Content stays here; the component only lays it out.
   */
  blocks?: TechBlock[];
  reviewedBy?: string;
  lastReviewed?: string;
  /** SEO-optimized <title>, 50–60 chars, brand baked in (docs/10). */
  seoTitle?: string;
  /** SEO meta description, 140–160 chars (docs/10). */
  seoDescription?: string;
}

/** Icon names a technology block may use (components/tech-blocks.tsx maps them). */
export type TechIcon =
  | "droplet" | "sparkle" | "layers" | "syringe" | "beaker" | "heart" | "eye" | "clock"
  | "shield" | "check" | "x" | "sun" | "tone" | "waves" | "texture" | "calendar" | "search" | "chat";

/** One visual block on a technology page. `heading` is the h2 and the anchor. */
export type TechBlock =
  | {
      kind: "cards";
      heading: string;
      intro?: string;
      items: { icon: TechIcon; eyebrow: string; title: string; body: string; highlight?: string }[];
    }
  | {
      kind: "diagram";
      heading: string;
      intro?: string;
      /** A named, hand-drawn SVG. `ecm-scaffold`: the dermal framework, intact,
       *  thinned with age, and with booster particles settling into the gaps. */
      diagram: "ecm-scaffold";
      panels: { title: string; body: string }[];
      caption: string;
    }
  | {
      kind: "steps";
      heading: string;
      intro?: string;
      items: { icon: TechIcon; title: string; body: string; tag?: string }[];
      note?: string;
    }
  | {
      kind: "chips";
      heading: string;
      intro?: string;
      items: { icon: TechIcon; label: string }[];
      note?: string;
    }
  | {
      kind: "callout";
      heading: string;
      badge: string;
      points: string[];
      note: string;
    }
  | {
      kind: "checklists";
      heading: string;
      intro?: string;
      columns: { title: string; tone: "avoid" | "neutral"; items: string[] }[];
      note?: string;
    };

/** A bold lead-in bullet: `lead` renders semibold, `body` plain after it. */
export interface LeadIn {
  lead: string;
  body: string;
}

/**
 * C-05 · the archetype differentiator — the one section that stops 14 concern
 * pages reading as one template repeated. Three presentations cover all five
 * archetypes: A/D/E are tab sets (3, 2 and 3 tabs), B is claim/reality pairs,
 * C is a response table.
 */
export type ConcernVariant =
  | {
      kind: "tabs";
      heading: string;
      intro: string;
      /** An illustrative diagram drawn beside the tabs, reacting to the active
       *  tab. `skin-depth` is the skin cross-section (pigment depth types),
       *  `under-eye` the dark-circle causes, `face-layers` the face's layers. */
      diagram?: "skin-depth" | "under-eye" | "face-layers";
      tabs: {
        /** Where the pigment sits, for the `skin-depth` diagram. */
        depth?: "epidermis" | "dermis" | "both";
        /** What the `under-eye` / `face-layers` diagram brings forward. */
        focus?: "pigment" | "vascular" | "structural" | "mixed" | "skin" | "volume" | "structure";
        /** Tab button text — short enough to sit three-across on mobile. */
        label: string;
        /** Second line inside the tab button, e.g. "Texture you can feel". */
        sub?: string;
        title: string;
        body: string;
        items?: LeadIn[];
        /** "Usually assessed for: …" — the routing line that makes the tab useful. */
        routing?: string;
      }[];
    }
  | {
      kind: "pairs";
      heading: string;
      intro: string;
      /** 4–6 claim/reality pairs (archetype B, myth correction). */
      pairs: { claim: string; reality: string }[];
    }
  | {
      kind: "table";
      heading: string;
      intro: string;
      columns: string[];
      rows: string[][];
      note?: string;
    };

export interface Concern {
  slug: string;
  name: string;
  group: "Skin" | "Face" | "Eyes" | "Hair & Body";
  /** Photo under https://cdn.kaiteki.my/images/concerns/. */
  image: string;
  summary: string;
  leadAnswer: string;
  /** Treatment slugs that may address this concern (hub role). */
  treatments: string[];
  sections?: Section[];
  faqs?: Faq[];
  /**
   * Bottom-CTA overrides (spec bugs B-03/B-04). The default heading assumes
   * something "causes" the concern and that a doctor assesses "your skin" —
   * both wrong on tattoo-removal, birthmark, hair-loss and excessive-sweating.
   */
  ctaHeading?: string;
  /** What the doctor actually assesses, e.g. "your scalp". Default "your skin". */
  ctaAssesses?: string;

  // ── Concern-template v1 blocks (config/concerns.json, 01…18). Every field is
  // optional: a block renders only when its data exists, so switching a block
  // off is a data edit, not a code branch. `archetype`/`depth` are injected from
  // config/concerns.json at module load — never authored here (spec §00).

  /** From config/concerns.json. Selects which variant blocks 04/05/06 use. */
  archetype?: "A" | "B" | "C" | "D" | "E";
  /** From config/concerns.json. `lite` omits block 10 and targets 8 FAQs. */
  depth?: "full" | "lite";

  /** @deprecated No longer rendered: the fact strip was removed site-wide
   *  (2026-11). Kept only until the data is stripped from content/; then delete. */
  facts?: { value: string; label: string }[];
  /** C-02b jump nav. Max 7; `id` must match a rendered block anchor (R-13). */
  jumpNav?: { id: string; label: string }[];
  /** C-04 · archetype-dependent heading — "Common causes" on A/D, "What makes
   *  it look this way" on B, "What affects your session count" on C, "What
   *  influences it" on E. Authored per concern so nothing is inferred. */
  drivers?: { heading: string; intro?: string; items: LeadIn[]; outro?: string };
  /** C-05 the differentiator — see ConcernVariant. */
  variant?: ConcernVariant;
  /** C-06 where it appears. Omitted on archetype B; becomes "Non-surgical vs
   *  surgical" on E and "Body location" on C. */
  locationBlock?: {
    heading: string;
    intro?: string;
    cards: { title: string; body: string }[];
    /** Closing differential card, e.g. "Not typical acne?". */
    note?: { title: string; body: string };
  };
  /** C-07 when to see a doctor. Carries extra weight on archetype D
   *  (`expandBlock07`) and becomes "what a doctor checks first" on C. */
  seeDoctor?: { heading?: string; intro: string; triggers: string[]; outro?: string };
  /** C-08 mid-page CTA — the primary of three permitted CTAs (rule R-06). */
  ctaMid?: { heading: string; body: string };
  /** C-09 lead sentence. Authored per concern because the generic template
   *  ("treatments for {name}-related concerns") produces "excessive
   *  sweating-related concerns" (spec bug B-05). */
  treatmentsIntro?: string;
  /** C-09 the mandatory concern-specific "why for X" line per treatment slug.
   *  Must be unique across all 14 concern pages (rule R-04) — enforced by
   *  scripts/validate-concerns.mjs, not by review. */
  treatmentWhy?: Record<string, { why: string; body: string }>;
  /** C-09 closing honesty note, e.g. "lasers are not first-line for active acne". */
  treatmentsNote?: string;
  /** C-10 comparison table (Full depth only — a table needs 4+ things to
   *  compare). Column headers must not rank: "Commonly considered", never
   *  "Best suited" (rule R-02). */
  compare?: {
    intro: string;
    columns: string[];
    rows: string[][];
    note?: string;
  };
  /** C-11 manufacturer images. Labelled in four places or omitted (rule R-07). */
  manufacturerImages?: { src: string; alt: string; caption: string }[];
  /** C-12 what the first visit involves. 4 numbered steps. */
  firstVisit?: { intro: string; steps: { title: string; body: string }[]; outro?: string };
  /** C-13 risks and realistic limits. `items` must include at least one thing
   *  treatment cannot do, and a pigment-change note where energy devices are
   *  listed (rule R-05). */
  risks?: { intro?: string; items: LeadIn[]; disclose: string };
  /** C-14 what affects cost — factors only, no figures (rule R-03). */
  costFactors?: { intro: string; factors: string[]; outro?: string };
  /** C-15 lead sentence above the technology chips. A bare logo wall says
   *  nothing; this frames multiple platforms as "the device is matched to you". */
  technologyIntro?: string;
  /** C-17 related concerns, each with a one-line reason for the relationship. */
  relatedConcerns?: { slug: string; reason: string }[];

  // ── Concern media (spec docs/12 "Data contract"). Optional like every other
  // block: omitting a field turns its section off, no code branch. Every `src`
  // must sit on the concerns CDN prefix and resolve to an entry in
  // config/concern-media.json — enforced by validate-concerns.mts Q-14…Q-18.

  /** C-01 responsive banner pair. The subject sits left in every source asset;
   *  the hero sets object-position:left and puts the H1 in the right half. */
  banner?: { src: string; sm: string; alt: string };
  /** 2:1 photo, subject left. Shared with `Treatment` (docs/14). Pairs with
   *  `drivers.items` by position; `null` holds the place of a cause that has
   *  no photograph, so the ones after it keep their pairing. */
  figures?: (Figure | null)[];
  /** 2:1 designed infographic — headline and body already in the artwork. No
   *  caption (it would double-label); alt transcribes the burned-in text. */
  slides?: { src: string; alt: string }[];
  /** 1:1 transparent PNG, scalloped die-cut. Page ground only, never a tint
   *  band. `group` splits sets on one page (active types vs scar types). */
  illustrations?: { src: string; label: string; sub: string; group?: string }[];
  /** Pre-composited before+after in one file — NOT a two-panel comparator.
   *  `nativeWidth` caps the cell: 74 of 111 sources are under 700px wide
   *  (docs/11 §1.2) and blowing one up misrepresents it (ADR-0001 §5).
   *  Declaring results obliges the page to render RESULTS_DISCLAIMER. */
  results?: {
    src: string;
    caption: string;
    nativeWidth: number;
    ratio: "1/1" | "5/4" | "1.71/1";
    /** A drawn explainer standing in where the clinic has no before-and-after
     *  of its own. When every item is one, the section stops calling itself
     *  patient results (see `resultsHeading`). */
    illustration?: true;
  }[];
  /** Treatment-in-progress photography for the first-visit block. Deliberately
   *  separate from `results` so a device photo is never shown as an outcome. */
  visitImages?: { src: string; caption: string }[];

  reviewedBy: string;
  lastReviewed: string;
  /** SEO-optimized <title>, 50–60 chars, brand baked in (docs/10). */
  seoTitle?: string;
  /** SEO meta description, 140–160 chars (docs/10). */
  seoDescription?: string;
}

export interface Branch {
  slug: string;
  name: string; // area name, e.g. "Mont Kiara"
  city: string;
  state: string;
  region: Region;
  /** Photo under https://cdn.kaiteki.my/images/branches/. Unset for a new branch
   *  the clinic has not photographed yet: the logo stands in (BranchPhotoFallback). */
  photo?: string;
  /** Extra branch photos (storefront, interior) shown after `photo` in the
   *  swipeable cover gallery. */
  photos?: string[];
  /** Full street address — migrated from the live site's published NAP. */
  address: string;
  /** Public branch phone, display format (e.g. "+6011-3332 5126"). */
  phone: string;
  /** Opening-hours lines, e.g. ["Mon–Fri: 10am–7pm", "Sat–Sun: 10:30am–6pm"]. */
  hours: string[];
  /** Google Maps share link. */
  mapUrl: string;
  /** Star rating + review count read off this branch's Google Business Profile
   *  (see GOOGLE_REVIEWS_READ_ON in branches.ts for the date). Rendered as a
   *  link-out trust signal only — deliberately NOT emitted as AggregateRating
   *  schema: docs/02 §5 says keep ratings on the GBP, and self-serving review
   *  markup is ineligible for rich results. */
  googleRating?: number;
  googleReviewCount?: number;
  /** Machine-readable hours mirroring `hours` — drives openingHoursSpecification.
   *  Day names are schema.org long form ("Monday"). */
  hoursSpec?: { days: string[]; opens: string; closes: string }[];
  /** Nearby areas this branch conveniently serves — nearby-suburb SEO + areaServed.
   *  Inferred from location; verify with the clinic before launch. */
  serves?: string[];
  /** Parking note shown under "Getting here" — inferred; verify before launch. */
  parking?: string;
  /** 1–2 sentence branch-specific intro (unique per branch; beats a templated line). */
  gettingHere?: string;
  /** Optional branch-specific section under "Find us": its own H2 and a few
   *  paragraphs, for a branch whose page needs local copy beyond the template
   *  (kt115). Facts already in this file only, nothing inferred. */
  about?: { heading: string; body: string[] };
  /** Geo coordinates — enable schema `geo` + map pack. Client data (docs/05 §9);
   *  left undefined until verified so no wrong coordinates ship. */
  lat?: number;
  lng?: number;
  /** Sub-brand / trading name this branch also operates under (e.g. a co-located
   *  concept clinic). Surfaced for search + disambiguation. */
  alsoKnownAs?: string;
  /** SEO-optimized <title>, 50–60 chars, brand baked in (docs/10). */
  seoTitle?: string;
  /** SEO meta description, 140–160 chars (docs/10). */
  seoDescription?: string;
}

export interface GoogleReview {
  /** Reviewer's public Google display name, as shown on the profile. */
  author: string;
  rating: number;
  /** Month posted, e.g. "Jul 2026". Absolute on purpose: a statically built
   *  page cannot keep a "3 weeks ago" relative date honest. */
  posted: string;
  /** Verbatim review text — never reworded or paraphrased. Excerpts of longer
   *  reviews are cut at a sentence boundary and end in "…"; the card links to
   *  the full review on Google. */
  text: string;
}

export interface Doctor {
  slug: string;
  fullName: string;
  credentials: string; // e.g. "MBBS (Malaya), LCP"
  /** MMC registration — a client data dependency (docs/05 §9), not yet available. */
  mmc?: string;
  /** Title/role, e.g. "Founder & CEO", "Partner", "Aesthetic Physician". */
  role?: string;
  /** Photo under https://cdn.kaiteki.my/images/doctors/. */
  photo: string;
  branches: string[];
  /** Optional authored bio paragraphs for the profile page. Sourced verbatim
   *  from the clinic's published "Meet the Experts" copy (legacy aboutus.html). */
  bio?: string[];
  /** SEO-optimized <title>, 50–60 chars, brand baked in (docs/10). */
  seoTitle?: string;
  /** SEO meta description, 140–160 chars (docs/10). */
  seoDescription?: string;
}

/** Grouping for the skincare (cosmeceuticals) product hub — Kaiteki's own
 *  medical-grade line vs. resold partner brands. */
export type ProductGroup = "Kaiteki® Cosmeceuticals" | "Partner Brands";

/** A retail skincare/cosmeceutical product (legacy /skincare.html → /skincare).
 *  Conversion is WhatsApp-only, consistent with the rest of the site — no cart. */
export interface Product {
  slug: string;
  name: string;
  /** Manufacturer/brand, e.g. "Kaiteki", "Heliocare". */
  brand: string;
  group: ProductGroup;
  /** Packshot under https://cdn.kaiteki.my/images/skincare/ (migrated from the legacy catalogue).
   *  Optional — cards fall back to the generated motif when absent. */
  image?: string;
  /** Product type shown as the card eyebrow, e.g. "Serum", "Sunscreen". */
  category: string;
  /** Price in Malaysian Ringgit (MYR). */
  price: number;
  /** Optional secondary price line, e.g. a bundle ("3 for RM1,200"). */
  priceNote?: string;
  /** Description — factual, purchase-useful copy adapted from the legacy page
   *  with hard efficacy/outcome claims softened for compliance (docs/02 §8).
   *  Pending final approved marketing copy. */
  summary: string;
  /** Key active ingredients, surfaced on the card to aid the decision. */
  ingredients?: string[];
  /** Who or what it's for — skin type or intended use. */
  bestFor?: string;
  /** Short factual highlights (format, SPF, pack size, usage, "free-from").
   *  Product facts only — not efficacy/outcome claims. */
  highlights?: string[];
  /** Concern slugs this product relates to — drives internal cross-linking. */
  concerns?: string[];
  /** Rich detail-page content. Only products that carry it get a
   *  `/products/[slug]` page: the route's generateStaticParams lists exactly
   *  the products with this field and every other slug 404s, so a catalogue
   *  card never gets a thin page (docs/02 §8.3, §8.8). */
  page?: ProductPage;
}

/** A section of a product detail page: a heading, prose paragraphs and an
 *  optional rule-divided list. */
export interface ProductSection {
  heading: string;
  body: string[];
  list?: string[];
}

/** The authored content of a `/products/[slug]` page. Product facts only: no
 *  efficacy or outcome claims, no ingredient, test result or rating that the
 *  product record does not carry. Translated per locale as
 *  content/i18n/products/<locale>.json → <slug>.page. */
export interface ProductPage {
  /** <title>, brand baked in. */
  seoTitle: string;
  /** Meta description, 140–160 chars. */
  seoDescription: string;
  /** Answer-first capsule under the hero (rendered with LeadAnswer). */
  leadAnswer: string;
  /** What it is, then who it suits: rendered in that order and anchored
   *  #what-it-is and #who-it-suits. */
  sections: ProductSection[];
  howToUse: {
    heading: string;
    intro: string;
    steps: { title: string; body: string }[];
    /** Closing paragraph under the steps. */
    note: string;
  };
  /** How it fits around clinic treatments; the product's `concerns` render as
   *  cards beneath it. */
  withTreatments: { heading: string; body: string[]; concernsHeading: string };
  faqs: Faq[];
}

/**
 * Blog taxonomy. Deliberately a short, closed list rather than the legacy
 * WordPress blog's ~20 overlapping categories (Acne / Acne Scars / Aging /
 * Pigmentation … duplicated the /concerns hub and split link equity across
 * near-empty archives). Concern- and treatment-level topicality is carried by
 * `concerns[]` / `treatments[]` below, which cross-link to the real hub pages
 * instead of minting a parallel taxonomy (docs/02 §4, docs/04 §3).
 */
export type PostCategory =
  | "Treatments Explained"
  | "Skin Concerns"
  | "Device & Injectables"
  | "Weight & Wellness"
  | "Skincare";

/**
 * A /blog article. Metadata lives here (typed, validated, feeds the hub, the
 * sitemap and the JSON-LD); the body lives beside it as `content/blog/<slug>.mdx`
 * so long-form prose keeps inline links, tables and emphasis.
 *
 * YMYL note: `author` and `reviewedBy` are doctor slugs from content/data/doctors.
 * A post no doctor has agreed to put their name to carries `authorName`, the clinic.
 */
export interface Post {
  slug: string;
  /** Visible H1. */
  title: string;
  /** Full <title> if it should differ from the H1 (50–60 chars). */
  seoTitle?: string;
  /** Meta description + card/summary copy, 140–160 chars. */
  description: string;
  category: PostCategory;
  /** Hero + share image: a full https://cdn.kaiteki.my/blog/... URL, staged for
   *  upload under content/blog/media/ (AUTHORING.md §3). Optional: posts without
   *  commissioned photography fall back to a warm generated motif (BlogMotif),
   *  the same approach treatments take. 65 of the legacy posts have no featured
   *  image, so this is the norm during the migration, not the exception. */
  image?: string;
  /** Descriptive alt for the hero image. Required whenever `image` is set. */
  imageAlt?: string;
  /** Doctor slug — the byline. Empty only on a legacy post whose author has no
   *  profile on this site, which carries `authorName` instead. */
  author: string;
  /** Byline for a legacy author with no doctor profile (e.g. "Dr Lee Jin").
   *  Shown as plain text: no profile link, photo or MMC number to show. */
  authorName?: string;
  /** Doctor slug of the medical reviewer. Unset means nobody has reviewed the post, and
   *  the page shows no reviewer: the author is never shown as one. */
  reviewedBy?: string;
  /** No doctor has read this text yet. The page then shows "Written by", and neither
   *  the byline, the ledger nor the JSON-LD claims a medical review, even once the
   *  locale ledger is signed for publication. Remove it, and set `reviewedBy`, when a
   *  doctor has read the post. */
  reviewPending?: boolean;
  /** Information only: leave out the "Book a free consultation" block and its WhatsApp
   *  message. For a page on a prescription medicine, which a clinic may not advertise to
   *  the public, a booking prompt under the article reads as an offer of the medicine. */
  hideBooking?: boolean;
  /** General information only: leave out the booking block, as `hideBooking` does, but keep
   *  the standing disclaimer. For a page whose clinic details (machine, branches, plan) are
   *  not confirmed. */
  informationOnly?: boolean;
  /** ISO date first published. */
  publishedAt: string;
  /** ISO date last substantively updated / medically re-reviewed. */
  updatedAt?: string;
  /** Estimated read time in minutes (shown on cards and the byline). */
  readingMinutes: number;
  /** 40–60 word answer-first capsule, mirrors treatment/concern pages (docs/05 §1.3).
   *  Required on every new post (`pnpm check:blog`); legacy posts never had one. */
  leadAnswer?: string;
  /** Concern slugs this post relates to — drives blog → /concerns internal links. */
  concerns?: string[];
  /** Treatment slugs this post relates to — drives blog → /treatments links. */
  treatments?: string[];
  /** Technology slugs this post relates to — drives blog → /technology links. */
  technology?: string[];
  /** Related post slugs. Falls back to same-category posts when unset. */
  related?: string[];
  /** Surfaced first on the hub. At most one post should carry this. */
  featured?: boolean;
  /** End-of-article Q and A, rendered with the shared accordion. Visible only:
   *  we never emit FAQPage JSON-LD (see lib/schema.ts). */
  faqs?: Faq[];
  /** Legacy blog.kaiteki.my path this post replaces, e.g. "/discovery-pico-vs-picosure/".
   *  Collected here so the subdomain-level 301 map can be generated from the data. */
  legacyPath?: string;
  /** Moved verbatim from blog.kaiteki.my by scripts/blog-migrate-legacy.mjs.
   *  Published copy, moved rather than re-edited, so `pnpm check:blog` skips its
   *  house-style rules (em-dashes, meta lengths, lead answer, section count). */
  legacy?: boolean;
  /** The post's original WordPress category names, kept when it moved into one
   *  of our five categories. Shown on the article; no archive pages. */
  tags?: string[];
}

/** Device/brand-partner performance award — substantiated by the naming
 *  manufacturer, not a general "best clinic" superlative (docs/02 §5). */
export interface Award {
  /** The recognition as it reads on the plaque, e.g. "Ultherapy — Top 10 Transducer Sales". */
  title: string;
  /** The manufacturer / treatment partner that issued it, e.g. "Merz Aesthetics". */
  issuer: string;
  /** Year or year range, e.g. "2023–2024". Empty if the source didn't date it. */
  period: string;
  /** Photograph of the physical award, served from https://cdn.kaiteki.my/awards/. */
  image: string;
  /** Descriptive alt text for the award photo. */
  alt: string;
}
