// Which locale URLs exist right now. Every surface that points at a locale page
// (hreflang, the sitemap, the header switcher, in-page links) asks here, so a
// page cannot be linked in one place and missing in another.

import { localePages, type LocalePageEntry } from "@/content/i18n/pages";
import { postBySlug } from "@/content/data/blog";
import { doctorBySlug } from "@/content/data/doctors";
import { technologyBySlug } from "@/content/data/technology";
import { treatmentBySlug } from "@/content/data/treatments";
import { concernSignoff } from "@/lib/signoff";
import {
  defaultLocale,
  localeMeta,
  localePath,
  locales,
  nonDefaultLocales,
  type Locale,
  type NonDefaultLocale,
} from "@/lib/i18n";

/** Drafts are visible in dev and on the noindexed staging host, never on production.
 *  Reads the env directly rather than NOINDEX_SITE: lib/seo imports this module. */
export const LOCALE_PREVIEW =
  process.env.NODE_ENV !== "production" || process.env.NEXT_PUBLIC_NOINDEX === "1";

/** The doctor who reviews the English page at `path`, who also signs its
 *  translations unless the ledger entry names someone else. */
function englishReviewer(path: string): string | undefined {
  const [, kind, slug] = path.split("/");
  if (kind === "concerns" && slug) return concernSignoff(slug)?.doctor;
  if (kind === "treatments" && slug) return treatmentBySlug(slug)?.reviewedBy;
  if (kind === "technology" && slug) return technologyBySlug(slug)?.reviewedBy;
  if (kind === "blog" && slug) {
    const post = postBySlug(slug);
    return post ? (post.reviewedBy ?? post.author) || undefined : undefined;
  }
  return undefined;
}

function signer(path: string, entry: LocalePageEntry | undefined) {
  if (entry?.status !== "signed") return undefined;
  const slug = entry.doctor ?? englishReviewer(path);
  return slug ? doctorBySlug(slug) : undefined;
}

/** Is `path` live in `locale`? English is the source tree and always is. */
export function isLive(locale: Locale, path: string): boolean {
  if (locale === defaultLocale) return true;
  const entry = localePages[locale][path];
  if (!entry) return false;
  if (entry.status === "signed") return signer(path, entry) !== undefined;
  if (entry.status === "published") return true;
  return LOCALE_PREVIEW;
}

/** Live locale paths, for the client-side switcher. */
export function liveLocalePaths(): Record<NonDefaultLocale, string[]> {
  return Object.fromEntries(
    nonDefaultLocales.map((l) => [l, Object.keys(localePages[l]).filter((p) => isLive(l, p))]),
  ) as Record<NonDefaultLocale, string[]>;
}

/** Every live non-English (locale, path) pair for the sitemap, with the date
 *  its doctor signed it or it was published (drafts have none). */
export function liveLocaleEntries(): { locale: NonDefaultLocale; path: string; signed?: string }[] {
  return nonDefaultLocales.flatMap((locale) =>
    Object.entries(localePages[locale])
      .filter(([path]) => isLive(locale, path))
      .map(([path, e]) => ({ locale, path, signed: e.status === "draft" ? undefined : e.date })),
  );
}

/**
 * Reciprocal hreflang set for a locale-neutral path, or undefined while only
 * English exists (a set of one is noise, and a partial set is worse than none:
 * every member must list every sibling and itself, plus one x-default).
 */
export function hreflangFor(path: string): Record<string, string> | undefined {
  const live = locales.filter((l) => isLive(l, path));
  if (live.length < 2) return undefined;
  return {
    ...Object.fromEntries(live.map((l) => [localeMeta[l].hreflang, localePath(l, path)])),
    "x-default": localePath(defaultLocale, path),
  };
}

/** The doctor who signed a locale page, and when. A draft or an unread `published`
 *  page has none, so neither shows a reviewer byline or a review date. */
export function localeReviewer(locale: NonDefaultLocale, path: string) {
  const entry = localePages[locale][path];
  if (entry?.status !== "signed") return undefined;
  const doctor = signer(path, entry);
  return doctor ? { doctor, date: entry.date } : undefined;
}

/** Internal link from a `locale` page: the locale version when it is live, else English. */
export function lhref(locale: Locale, path: string): string {
  return isLive(locale, path) ? localePath(locale, path) : path;
}
