// Structured-data (JSON-LD) builders. One graph per route, nodes wired by stable
// @id (docs/02 §3). Emit ONLY visible content; never Review/AggregateRating,
// FAQPage or HowTo (self-serving + MY medical-ad rules + deprecated rich results).
import { site } from "@/lib/site";
import { WHATSAPP_NUMBER } from "@/lib/wa";
import type { Branch, Doctor } from "@/lib/types";
import { defaultLocale, localeMeta, localePath, type Locale } from "@/lib/i18n";

// Stable identity anchors other nodes reference by @id.
export const orgId = `${site.url}/#organization`;
export const websiteId = `${site.url}/#website`;

// Root-relative path → absolute URL. Media already on an absolute host
// (cdn.kaiteki.my, the R2 bucket) passes through untouched.
const abs = (path: string) =>
  path.startsWith("https://") ? path : `${site.url}${path === "/" ? "" : path}`;

/** Site-wide brand entity — Organization typed MedicalBusiness (docs/02 §3). */
export function organizationNode() {
  return {
    "@type": ["Organization", "MedicalBusiness"],
    "@id": orgId,
    name: site.name,
    alternateName: site.shortName,
    url: site.url,
    logo: `${site.url}/brand/kaiteki-logo.png`,
    image: `${site.url}/images/hero/hero-subject.png`,
    description: site.positioning,
    // docs/02 §3 lists telephone as a P1 Organization property. The clinic is
    // WhatsApp-only, so the WhatsApp line IS the published contact number.
    telephone: `+${WHATSAPP_NUMBER}`,
    areaServed: { "@type": "Country", name: "Malaysia" },
    address: { "@type": "PostalAddress", addressCountry: "MY" },
    sameAs: [site.instagram, site.facebook],
  };
}

/** WebSite node for site-name signals. NO SearchAction (retired 21 Nov 2024). */
export function websiteNode() {
  return {
    "@type": "WebSite",
    "@id": websiteId,
    name: site.name,
    alternateName: site.shortName,
    url: site.url,
    publisher: { "@id": orgId },
    inLanguage: "en-MY",
  };
}

/** The site-wide graph emitted once in the root layout. */
export function siteGraph() {
  return {
    "@context": "https://schema.org",
    "@graph": [organizationNode(), websiteNode()],
  };
}

/** Per-branch MedicalClinic (LocalBusiness) — NAP, geo, hours, wired to the org. */
export function medicalClinicNode(b: Branch) {
  return {
    "@context": "https://schema.org",
    "@type": "MedicalClinic",
    "@id": `${site.url}/locations/${b.slug}#clinic`,
    name: `Kaiteki ${b.name}`,
    ...(b.photo ? { image: abs(b.photo) } : {}),
    url: `${site.url}/locations/${b.slug}`,
    telephone: b.phone,
    hasMap: b.mapUrl,
    priceRange: "$$",
    isPartOf: { "@id": websiteId },
    parentOrganization: { "@id": orgId },
    address: {
      "@type": "PostalAddress",
      streetAddress: b.address,
      addressLocality: b.city,
      addressRegion: b.state,
      addressCountry: "MY",
    },
    ...(b.lat != null && b.lng != null
      ? { geo: { "@type": "GeoCoordinates", latitude: b.lat, longitude: b.lng } }
      : {}),
    ...(b.hoursSpec
      ? {
          openingHoursSpecification: b.hoursSpec.map((h) => ({
            "@type": "OpeningHoursSpecification",
            dayOfWeek: h.days,
            opens: h.opens,
            closes: h.closes,
          })),
        }
      : {}),
    ...(b.serves ? { areaServed: b.serves } : {}),
  };
}

/** Per-doctor node. GOTCHA: schema.org `Physician` is a MedicalOrganization type,
 *  NOT a Person subtype — so it lacks `worksFor`/`jobTitle` and loses the E-E-A-T
 *  author properties Google's author guidance leans on. Model the individual as
 *  `Person` + `additionalType: Physician` (schema-spec §6). */
export function physicianNode(d: Doctor, branchNames: string[]) {
  const role = d.role ?? "Aesthetic Physician";
  const suffix = [d.credentials, d.mmc].filter(Boolean).join(" · ");
  return {
    "@type": "Person",
    additionalType: "https://schema.org/Physician",
    "@id": `${site.url}/doctors/${d.slug}#person`,
    name: d.fullName,
    image: abs(d.photo),
    url: `${site.url}/doctors/${d.slug}`,
    jobTitle: role,
    ...(suffix ? { honorificSuffix: suffix } : {}),
    ...(branchNames.length > 0
      ? { workLocation: branchNames.map((n) => ({ "@type": "MedicalClinic", name: `Kaiteki ${n}` })) }
      : {}),
    worksFor: { "@id": orgId },
  };
}

/** Doctor profile route: ProfilePage + the Person it is about, in one graph so the
 *  @id ref resolves in a single parse (Google's profile-page guidance). */
export function profilePageGraph(d: Doctor, branchNames: string[]) {
  const url = `${site.url}/doctors/${d.slug}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfilePage",
        "@id": `${url}#webpage`,
        url,
        name: d.fullName,
        inLanguage: "en-MY",
        isPartOf: { "@id": websiteId },
        mainEntity: { "@id": `${url}#person` },
        primaryImageOfPage: abs(d.photo),
      },
      physicianNode(d, branchNames),
    ],
  };
}

/** /technology pages describe a product, not a procedure. Botulinum toxin brands
 *  are prescription medicines → Drug; every other device/injectable on the shelf
 *  (lasers, fillers, biostimulators, skinboosters) is MDA device-regulated. Add
 *  new toxin brands to TOXINS. */
const TOXINS = new Set(["botox"]);
export const techEntityType = (slug: string): "Drug" | "MedicalDevice" =>
  TOXINS.has(slug) ? "Drug" : "MedicalDevice";

export interface ListItemInput {
  name: string;
  /** Absolute path of the child page. */
  path: string;
  /** Image path — emitted only when the item is typed. */
  image?: string;
  /** schema.org type for a nested `item` node (e.g. "Person", "MedicalProcedure").
   *  Omit for a bare name+url ListItem, which is all a plain hub needs. */
  type?: string;
  /** Reference an existing node by @id instead of restating it — used by the
   *  locations hub to point at each branch page's MedicalClinic node. */
  refId?: string;
}

/** Hub/index pages: a CollectionPage whose mainEntity is an ItemList of its
 *  children. Gives crawlers and AI answer engines the hub→children edge
 *  explicitly instead of leaving it to link discovery. */
export function collectionPageNode({
  path,
  name,
  description,
  items,
  locale = defaultLocale,
}: {
  /** Already locale-prefixed by the caller (items' paths are too). */
  path: string;
  name: string;
  description: string;
  items: ListItemInput[];
  locale?: Locale;
}) {
  const url = abs(path);
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${url}#webpage`,
    url,
    name,
    description,
    inLanguage: localeMeta[locale].bcp47,
    isPartOf: { "@id": websiteId },
    mainEntity: {
      "@type": "ItemList",
      name,
      numberOfItems: items.length,
      itemListElement: items.map((it, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: it.name,
        ...(it.refId
          ? { url: abs(it.path), item: { "@id": it.refId } }
          : it.type
            ? {
                item: {
                  "@type": it.type,
                  name: it.name,
                  url: abs(it.path),
                  ...(it.image ? { image: abs(it.image) } : {}),
                },
              }
            : { url: abs(it.path) }),
      })),
    },
  };
}

/** Non-medical pages (home, about). `type` narrows to AboutPage/ContactPage etc. */
export function webPageNode({
  path,
  name,
  description,
  type = "WebPage",
  image,
  locale = defaultLocale,
}: {
  path: string;
  name: string;
  description: string;
  type?: "WebPage" | "AboutPage" | "ContactPage";
  image?: string;
  /** Locale of this render; `path` stays locale-neutral. */
  locale?: Locale;
}) {
  const url = abs(localePath(locale, path));
  return {
    "@context": "https://schema.org",
    "@type": type,
    "@id": `${url}#webpage`,
    url,
    name,
    description,
    inLanguage: localeMeta[locale].bcp47,
    isPartOf: { "@id": websiteId },
    about: { "@id": orgId },
    ...(image ? { primaryImageOfPage: abs(image) } : {}),
  };
}

/**
 * A /products/[slug] page: an ItemPage whose main entity is a schema.org
 * Product (brand, image, description, category) with an Offer. The Offer is
 * marked up because the price is rendered on the page, exactly as the /products
 * hub marks up the same price on its cards (only visible content is marked up).
 * Never Review/AggregateRating, FAQPage or HowTo (see the note at the top of
 * this file). `path` is locale-neutral, as everywhere else.
 */
export function productPageGraph({
  path,
  name,
  pageName = name,
  description,
  pageDescription = description,
  image,
  brand,
  category,
  price,
  locale = defaultLocale,
}: {
  path: string;
  /** The product's name. */
  name: string;
  /** The page's title, when it differs (the SEO title). */
  pageName?: string;
  /** The product's description. */
  description: string;
  /** The page's meta description, when it differs. */
  pageDescription?: string;
  image?: string;
  brand: string;
  category: string;
  /** MYR, as shown on the page. */
  price: number;
  locale?: Locale;
}) {
  const url = abs(localePath(locale, path));
  const productId = `${url}#product`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ItemPage",
        "@id": `${url}#webpage`,
        url,
        name: pageName,
        description: pageDescription,
        inLanguage: localeMeta[locale].bcp47,
        isPartOf: { "@id": websiteId },
        mainEntity: { "@id": productId },
        ...(image ? { primaryImageOfPage: abs(image) } : {}),
      },
      {
        "@type": "Product",
        "@id": productId,
        name,
        url,
        description,
        ...(image ? { image: abs(image) } : {}),
        brand: { "@type": "Brand", name: brand },
        category,
        offers: {
          "@type": "Offer",
          price,
          priceCurrency: "MYR",
          url,
          seller: { "@id": orgId },
        },
      },
    ],
  };
}

/** Author/reviewer identity for a blog post — a credentialed Person, inlined
 *  rather than referenced, because cross-page @id refs don't resolve reliably in
 *  Google's parser (same reasoning as medicalWebPageNode's `reviewer`). */
function personNode(d: { fullName: string; slug?: string; credentials?: string; mmc?: string; photo?: string }) {
  const suffix = [d.credentials, d.mmc].filter(Boolean).join(" · ");
  return {
    "@type": "Person",
    additionalType: "https://schema.org/Physician",
    name: d.fullName,
    // No slug: a legacy author with no profile page here, so no URL to give.
    ...(d.slug ? { url: `${site.url}/doctors/${d.slug}` } : {}),
    ...(suffix ? { honorificSuffix: suffix } : {}),
    ...(d.photo ? { image: abs(d.photo) } : {}),
    worksFor: { "@id": orgId },
  };
}

type PostPerson = Parameters<typeof personNode>[0];

/** Byline of a post the clinic publishes in its own name (Post.authorName). */
export const CLINIC_AUTHOR = "Kaiteki Skin Aesthetic Clinic";

/** The clinic is an organisation, never a Person with a medical type. */
function authorNode(a: PostPerson) {
  return a.fullName === CLINIC_AUTHOR
    ? { "@type": "Organization", "@id": orgId, name: CLINIC_AUTHOR, url: site.url }
    : personNode(a);
}

/**
 * A /blog article. Typed BlogPosting *and* MedicalWebPage: the content is
 * editorial (BlogPosting is what Google's article guidance reads) but the
 * subject matter is YMYL health, so the medical typing plus a named author,
 * reviewer and `lastReviewed` carry the E-E-A-T signal (docs/02 §3, §5).
 *
 * Deliberately omits FAQPage/HowTo and any Review/AggregateRating — see the
 * note at the top of this file.
 */
export function blogPostingGraph({
  path,
  headline,
  description,
  image,
  datePublished,
  dateModified,
  author,
  reviewer,
  reviewPending,
  section,
  inLanguage = "en-MY",
  blogPath = "/blog",
}: {
  /** Already locale-prefixed for a /zh or /ms post. */
  path: string;
  headline: string;
  description: string;
  /** Omitted for posts rendering the generated motif — better to emit no
   *  `image` than to point Google at a decorative placeholder. */
  image?: string;
  datePublished: string;
  dateModified?: string;
  author: PostPerson;
  reviewer?: PostPerson;
  /** No doctor has read the text yet: emit no review date (Post.reviewPending). */
  reviewPending?: boolean;
  /** Blog category, emitted as articleSection. */
  section: string;
  /** BCP 47 language of this render (lib/i18n localeMeta.bcp47). */
  inLanguage?: string;
  /** The blog hub this post belongs to: "/zh/blog" for a Chinese post. */
  blogPath?: string;
}) {
  const url = abs(path);
  const modified = dateModified ?? datePublished;
  return {
    "@context": "https://schema.org",
    "@type": ["BlogPosting", "MedicalWebPage"],
    "@id": `${url}#article`,
    url,
    mainEntityOfPage: url,
    headline,
    description,
    ...(image
      ? { image: abs(image), primaryImageOfPage: abs(image) }
      : {}),
    articleSection: section,
    inLanguage,
    isPartOf: { "@id": `${site.url}${blogPath}#blog` },
    datePublished,
    dateModified: modified,
    ...(reviewPending ? {} : { lastReviewed: modified }),
    author: authorNode(author),
    ...(reviewer ? { reviewedBy: personNode(reviewer) } : {}),
    publisher: { "@id": orgId },
  };
}

/** The /blog hub — a Blog node whose posts are listed as BlogPosting stubs, so
 *  crawlers and answer engines get the hub→post edges without a second fetch. */
export function blogNode({
  description,
  items,
  path = "/blog",
  name = `${site.name}: Skin & Aesthetic Blog`,
  inLanguage = "en-MY",
}: {
  description: string;
  items: { name: string; path: string; image?: string; datePublished: string }[];
  /** "/zh/blog" for the Chinese hub. */
  path?: string;
  name?: string;
  inLanguage?: string;
}) {
  const url = `${site.url}${path}`;
  return {
    "@context": "https://schema.org",
    "@type": "Blog",
    "@id": `${url}#blog`,
    url,
    name,
    description,
    inLanguage,
    isPartOf: { "@id": websiteId },
    publisher: { "@id": orgId },
    blogPost: items.map((it) => ({
      "@type": "BlogPosting",
      "@id": `${abs(it.path)}#article`,
      headline: it.name,
      url: abs(it.path),
      ...(it.image ? { image: abs(it.image) } : {}),
      datePublished: it.datePublished,
    })),
  };
}

interface MedicalPageInput {
  /** Absolute path, e.g. "/treatments/pico-laser". */
  path: string;
  /** Page title (the visible H1 / seoTitle). */
  name: string;
  description: string;
  /** The medical entity this page is about. */
  about?: {
    type: "MedicalProcedure" | "MedicalCondition" | "MedicalDevice" | "Drug";
    name: string;
    /** Concern pages (spec R-09): the treatments block, machine-readable. Only
     *  ever names treatments the page itself lists. */
    possibleTreatment?: string[];
  };
  /** ISO date of last medical review (YMYL freshness signal). Omit unless a
   *  doctor really reviewed the page — it is a claim, not a timestamp. Doubles
   *  as `dateModified` when no separate one is given. */
  lastReviewed?: string;
  /** ISO date the content itself last changed. Split from `lastReviewed` so a
   *  page awaiting sign-off still carries the freshness signal crawlers read
   *  without claiming a review that has not happened. */
  dateModified?: string;
  /** Hero image path — becomes primaryImageOfPage. */
  image?: string;
  /** Reviewing doctor — inlined as a credentialed Person (cross-page @id refs
   *  don't resolve reliably in Google's parser, so we self-contain it). */
  reviewer?: { name: string; slug: string; credentials?: string };
}

/** MedicalWebPage for treatment / concern / device pages, wired to the site graph.
 *  `about` carries the MedicalProcedure/MedicalCondition/MedicalDevice entity. */
export function medicalWebPageNode({
  path,
  name,
  description,
  about,
  lastReviewed,
  dateModified,
  image,
  reviewer,
  locale = defaultLocale,
}: MedicalPageInput & { locale?: Locale }) {
  const url = abs(localePath(locale, path));
  return {
    "@context": "https://schema.org",
    "@type": "MedicalWebPage",
    "@id": `${url}#webpage`,
    url,
    name,
    description,
    inLanguage: localeMeta[locale].bcp47,
    isPartOf: { "@id": websiteId },
    ...(about
      ? {
          about: {
            "@type": about.type,
            name: about.name,
            // provider belongs on the procedure/entity, not the WebPage (spec §7).
            ...(about.type === "MedicalProcedure" ? { provider: { "@id": orgId } } : {}),
            ...(about.possibleTreatment?.length
              ? {
                  possibleTreatment: about.possibleTreatment.map((n) => ({
                    "@type": "MedicalTherapy",
                    name: n,
                  })),
                }
              : {}),
          },
        }
      : {}),
    ...(lastReviewed ? { lastReviewed } : {}),
    ...(dateModified ?? lastReviewed ? { dateModified: dateModified ?? lastReviewed } : {}),
    ...(image ? { primaryImageOfPage: abs(image) } : {}),
    ...(reviewer
      ? {
          reviewedBy: {
            "@type": "Person",
            additionalType: "https://schema.org/Physician",
            name: reviewer.name,
            url: `${site.url}/doctors/${reviewer.slug}`,
            ...(reviewer.credentials ? { honorificSuffix: reviewer.credentials } : {}),
          },
        }
      : {}),
  };
}
