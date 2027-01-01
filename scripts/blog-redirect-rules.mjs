// Where every URL of the legacy blog.kaiteki.my goes. Shared by
// scripts/blog-migrate-legacy.mjs (to re-point in-body links) and
// scripts/blog-redirects.mts (to build the 301 map), so the two never disagree.

export const SITE = "https://kaiteki.my";

/** Legacy posts already ported by hand to a rewritten post under a new slug.
 *  Not migrated again; links to them point at the rewrite. */
export const MOVED = {
  "alma-titanium-lifting-is-this-non-surgical-facelift-worth-it": "/blog/alma-titanium-lifting",
  "discovery-pico-vs-picosure": "/blog/picocare-vs-picosure",
  "wegovy-vs-mounjaro-which-is-better-for-you": "/blog/wegovy-vs-mounjaro",
  // Consolidated into the concern page, not a post (kt101, 2026-11-09).
  "skin-tag-removal-malaysia": "/concerns/skin-tags-moles",
  // Consolidated into the signed concern page (kt113 follow-up, 2026-11-18).
  "dark-eye-circles": "/concerns/dark-eye-circles",
  // Consolidated into the signed treatment page (kt103, 2026-11-20).
  "nose-thread-lift": "/treatments/nose-thread-lift",
  "rhinoplasty-vs-nose-thread-lift": "/treatments/nose-thread-lift",
  // Consolidated into the three-device comparison (2026-11-20).
  "oligio-vs-density": "/blog/xerf-vs-oligio-vs-density",
  // Rewritten in place under the same slug, now an authored post (kt133, 2026-12-06).
  "dull-skin": "/blog/dull-skin",
  // Rewritten in place under the same slug in the January 2027 batch.
  "tips-to-reduce-belly-fat-without-surgery": "/blog/tips-to-reduce-belly-fat-without-surgery", // kt146
  "keloid-scar-treatment-malaysia": "/blog/keloid-scar-treatment-malaysia", // kt149
  "profhilo": "/blog/profhilo", // kt151
  "skin-bumps": "/blog/skin-bumps", // kt154
  "mounjaro": "/blog/mounjaro", // kt150
  "rejuran-healer": "/blog/rejuran-healer", // kt135
  "accutane-malaysia": "/blog/accutane-malaysia", // kt138
  // Consolidated into the page that covers the topic (January 2027).
  "profhilo-before-and-after": "/blog/profhilo",
  "profhilo-structura": "/blog/profhilo",
  "rejuran-hb-the-skin-booster-for-sensitive-and-dry-skin": "/blog/rejuran-healer",
  "rejuran-i-vs-rejuran-s": "/blog/rejuran-healer",
  "pico-laser": "/treatments/pico-laser",
  "hifu": "/treatments/hifu",
  "drastic-weight-loss-effects-on-facial-and-body-aesthetics": "/blog/mounjaro-face",
  // Malay posts whose topic now has a signed BM edition (kt128, kt133, 2026-12-07).
  "cara-hilangkan-eyebag": "/ms/blog/eye-bags",
  "kulit-muka-kusam": "/ms/blog/dull-skin",
  "punca-rambut-gugur-kenali-sebab-dan-cara-mengatasinya": "/ms/concerns/hair-loss",
};

/** Old slugs that posts still link to. WordPress 301s the first three; the rest
 *  already 404 on the old host (their redirect was lost when the post was
 *  renamed), so the link goes to the post that took the name. */
export const RENAMED = {
  "fotona-laser-what-does-it-do": "fotona-4d-laser",
  "sylfirm-x-what-does-it-do": "sylfirm-x-price-malaysia",
  ultherapy: "ultherapy-malaysia",
  "fotona-4d-laser-what-does-it-do": "fotona-4d-laser",
  "kaitekis-onda-coolwave-treatment-5-things-to-know-about": "onda-coolwave-treatment",
  "a-beginners-guide-to-dermal-fillers": "dermal-fillers",
  "whats-the-best-pico-laser-for-the-skin": "pico-laser",
};

/** WP category slug → our PostCategory. First match in the post's own
 *  category order wins; the WP names themselves are kept as `tags`. */
export const CATEGORIES = {
  lasers: "Device & Injectables",
  injectables: "Device & Injectables",
  "skin-boosters": "Device & Injectables",
  rejuran: "Device & Injectables",
  "fotona-tightsculpting": "Device & Injectables",
  microneedling: "Treatments Explained",
  lifting: "Treatments Explained",
  "medical-facial": "Treatments Explained",
  "chemical-peels": "Treatments Explained",
  "minor-surgery": "Treatments Explained",
  hydrafacial: "Treatments Explained",
  "platelet-rich-plasma-prp": "Treatments Explained",
  "laser-hair-removal-vs-ipl": "Treatments Explained",
  "treatment-vs-treatment": "Treatments Explained",
  "botox-vs-dermal-filler": "Treatments Explained",
  "chemical-peel-vs-microneedling": "Treatments Explained",
  "picosure-laser-vs-picolaser": "Treatments Explained",
  "skin-rejuvenation": "Treatments Explained",
  acne: "Skin Concerns",
  "acne-scars": "Skin Concerns",
  aging: "Skin Concerns",
  sagging: "Skin Concerns",
  pigmentation: "Skin Concerns",
  wrinkles: "Skin Concerns",
  pores: "Skin Concerns",
  "dark-eye-circles": "Skin Concerns",
  "uneven-skin-tone": "Skin Concerns",
  "sensitive-skin": "Skin Concerns",
  "skin-bumps": "Skin Concerns",
  "skin-texture-elasticity": "Skin Concerns",
  "tattoo-removal": "Skin Concerns",
  birthmark: "Skin Concerns",
  blackhead: "Skin Concerns",
  hair: "Skin Concerns",
  slimming: "Weight & Wellness",
  "slimming-body-contouring": "Weight & Wellness",
  coolsculpting: "Weight & Wellness",
  "coolsculpting-slimming-body-contouring": "Weight & Wellness",
  "coolsculpting-vs-body-contouring": "Weight & Wellness",
  "healthy-living": "Weight & Wellness",
  "skin-care": "Skincare",
  "skincare-tips": "Skincare",
  sunburn: "Skincare",
  athletes: "Skincare",
  "busy-parents": "Skincare",
  "night-owls": "Skincare",
  "humid-climates": "Skincare",
};
export const FALLBACK_CATEGORY = "Treatments Explained";

/** Same as categorySlug() in content/data/blog.ts. */
export function categorySlug(category) {
  return category
    .toLowerCase()
    .replace(/&/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

/**
 * Doorway-page area → branch slug. These 51 pages ("skin-specialist-in-cheras",
 * "dermatologist-in-puchong", …) are near-duplicates of each other, which is
 * what Google's spam policy calls a doorway. They are NOT migrated; the local
 * intent is folded into the nine real branch pages.
 *
 * Derived from each branch's `serves` list in content/data/branches.ts, then
 * hand-checked. Areas with no sensible branch go to the /locations hub.
 */
export const AREA_TO_BRANCH = {
  // Kuala Lumpur
  "mont-kiara": "mont-kiara",
  cheras: "cheras",
  "bukit-jalil": "bukit-jalil",
  "sri-petaling": "bukit-jalil",
  puchong: "bukit-jalil",
  "bukit-bintang": "four-seasons-kl",
  ampang: "four-seasons-kl",
  "kuala-lumpur": "four-seasons-kl",
  "mid-valley": "four-seasons-kl",
  bangsar: "four-seasons-kl",
  kepong: "mont-kiara",
  // Selangor
  "petaling-jaya": "petaling-jaya",
  ss2: "petaling-jaya",
  damansara: "petaling-jaya",
  "kota-damansara": "kota-damansara",
  ttdi: "petaling-jaya",
  "subang-jaya": "petaling-jaya",
  "shah-alam": "kota-kemuning",
  "kota-kemuning": "kota-kemuning",
  klang: "kota-kemuning",
  "setia-alam": "kota-kemuning",
  // Johor
  "johor-bahru": "southkey-johor-bahru",
};

export const DOORWAY_RE = /^(skin-specialist|skin-clinic|dermatologist|aesthetic-clinic)-in-(.+)$/;

/** Site-relative destination for a legacy WP *page* slug: a doorway goes to
 *  its branch (or the locations hub), anything else to the blog hub. */
export function doorwayDestination(slug) {
  const m = DOORWAY_RE.exec(slug);
  if (!m) return "/blog";
  const branch = AREA_TO_BRANCH[m[2]];
  return branch ? `/locations/${branch}` : "/locations";
}

/** Injected piracy spam from a compromised WordPress. 410 Gone, never a 301:
 *  a redirect would pass its toxic signals onto the main domain. */
export const SPAM = ["kmspico-download-for-windows-10", "microsoft-office-activator-download"];

/** Malay posts. Not migrated (decision 2026-10-11); they 301 to the blog hub
 *  until a /ms locale exists to give them a real home. */
export const MALAY = [
  "apakah-itu-post-inflammatory-hyperpigmentation-pih-parut-jerawat-hitam",
  "jeragat-muka-punca-jenis-cara-hilangkan-degan-selamat",
  "kulit-muka-kering-punca-cara-rawatan-berkesan",
  "muka-breakout-punca-cara-atasi-dan-bila-perlu-rawatan-klinik",
  "pigmentasi-vs-jeragat-punca-ciri-pilihan-rawatan",
  "punca-rambut-gugur-kenali-sebab-dan-cara-mengatasinya",
];
