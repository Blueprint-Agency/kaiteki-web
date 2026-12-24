import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { ArrowRight, MapPin, WhatsApp } from "./icons";
import { BranchPhotoFallback } from "./BranchPhotoFallback";
import { ExpandableText } from "./ExpandableText";
import type { Treatment, Concern, Branch, Doctor, Product, Technology } from "@/lib/types";
import { treatmentHref } from "@/content/data/treatments";
import { treatmentsOfTechnology } from "@/content/data/relations";
import { waForProduct } from "@/lib/wa";

// Editorial tile (2026-07 redesign): the photograph is the object; the card no
// longer levitates on hover (that soft-shadow lift read as templated — DESIGN.md
// always held "cards never lift"). Hover instead zooms the image, underlines the
// title and warms the hairline to mocha — quieter, more magazine than dashboard.
const cardBase =
  "group flex flex-col overflow-hidden rounded-2xl bg-surface ring-1 ring-hairline transition-[box-shadow,transform,--tw-ring-color] duration-300 ease-out hover:z-10 hover:scale-[1.02] hover:ring-mocha/70 hover:shadow-[0_18px_44px_rgb(73_54_40/0.09)] focus-within:z-10 focus-within:scale-[1.02] focus-within:ring-mocha";

type Extra = { className?: string; style?: CSSProperties };

// Interim treatment-card visual (2026-07). Commissioned photography isn't shot
// yet, and the stand-in device product-shots carry other brands' logos
// (Cynosure, DEKA, Jeisys…) on cold white/black — a YMYL endorsement risk and
// off the "Warm Sanctuary" register. Until real imagery lands we render a warm,
// on-brand motif: a soft neutral field + concentric arcs that nod to a focused
// treatment without depicting a machine. Deterministic per-slug variation keeps
// the grid from reading as identical cards.
const MOTIF_FIELDS = [
  "linear-gradient(135deg, #efe7df 0%, #e0d1c3 100%)",
  "linear-gradient(140deg, #f1eae4 0%, #ddc9ba 100%)",
  "linear-gradient(120deg, #ece4db 0%, #e4d4c6 100%)",
  "linear-gradient(150deg, #f0e9e3 0%, #dbc8b9 100%)",
];

function motifHash(slug: string) {
  let h = 0;
  for (let i = 0; i < slug.length; i += 1) h = (h * 31 + slug.charCodeAt(i)) >>> 0;
  return h;
}

/** Warm placeholder art for a treatment card — see MOTIF_FIELDS note.
 *  `seed` varies the pattern when the same treatment needs more than one
 *  placeholder image on a page (e.g. hero vs. an in-body visual break). */
export function TreatmentMotif({
  t,
  seed = "",
  className = "",
}: {
  t: Treatment;
  seed?: string;
  className?: string;
}) {
  const h = motifHash(t.slug + seed);
  const field = MOTIF_FIELDS[h % MOTIF_FIELDS.length];
  const cx = (62 + (h % 3) * 12) * 3.2; // focal x within the 320-wide viewBox
  const cy = (30 + ((h >> 2) % 3) * 10) * 2; // focal y within the 200-tall viewBox
  const rings = 3 + (h % 3); // 3–5 arcs
  return (
    <div className={`relative overflow-hidden ${className}`} style={{ background: field }} aria-hidden>
      <svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 size-full">
        {Array.from({ length: rings }).map((_, i) => (
          <circle
            key={i}
            cx={cx}
            cy={cy}
            r={20 + i * 27}
            fill="none"
            stroke="#493628"
            strokeOpacity={0.12 - i * 0.017}
            strokeWidth={1.5}
          />
        ))}
      </svg>
    </div>
  );
}

export function TreatmentCard({
  t,
  reason,
  href = treatmentHref(t),
  name = t.name,
  summary = t.summary,
  learnMore = "Learn more",
  alt = `${name} treatment at Kaiteki Skin Aesthetic Clinic`,
  className = "",
  style,
}: {
  t: Treatment;
  /** Locale overrides. `summary: null` hides it (English-only data). */
  href?: string;
  name?: string;
  summary?: string | null;
  learnMore?: string;
  alt?: string;
  /** T-17. On a treatment page's "Where to go next", the card carries the
   *  authored reason for the link — framed around what the *current* treatment
   *  does not do — in place of the generic summary. That sentence is the whole
   *  point of the relationship, so it wins the slot where it exists. */
  reason?: string;
} & Extra) {
  return (
    <Link href={href} style={style} className={`${cardBase} overflow-hidden ${className}`}>
      {t.image ? (
        <div className="relative aspect-[16/10] overflow-hidden bg-tint">
          <Image
            src={t.image}
            alt={alt}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          />
        </div>
      ) : (
        <TreatmentMotif t={t} className="aspect-[16/10]" />
      )}
      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-display text-xl font-medium text-espresso decoration-mocha/50 underline-offset-[5px] group-hover:underline">
          {name}
        </h3>
        {(reason ?? summary) ? (
          <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-700">{reason ?? summary}</p>
        ) : (
          <span className="flex-1" />
        )}
        <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-accent">
          {learnMore} <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
        </span>
      </div>
    </Link>
  );
}

/** Image-forward concern tile for the homepage mosaic: an arch-topped photo with
 *  the concern name over a warm gradient. Less "boxed card", more editorial — the
 *  photograph carries it (docs/06 §5). `feature` makes it span & sit taller. */
export function ConcernTile({
  c,
  feature = false,
  className = "",
  style,
}: { c: Concern; feature?: boolean } & Extra) {
  return (
    <Link
      href={`/concerns/${c.slug}`}
      style={style}
      className={`group relative block overflow-hidden rounded-2xl rounded-t-[2.75rem] ring-1 ring-hairline transition-[box-shadow,transform] duration-300 ease-out hover:z-10 hover:scale-[1.02] hover:shadow-[0_18px_40px_rgb(73_54_40/0.14)] focus-visible:z-10 focus-visible:scale-[1.02] ${
        feature ? "aspect-[4/5] sm:aspect-auto" : "aspect-[4/5]"
      } ${className}`}
    >
      <Image
        src={c.image}
        alt={`${c.name}, skin concern treated at Kaiteki Skin Aesthetic Clinic`}
        fill
        sizes={feature ? "(max-width: 640px) 100vw, 40vw" : "(max-width: 640px) 50vw, 22vw"}
        className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
      />
      {/* Legibility scrim — espresso, bottom-weighted, so the white label clears AA */}
      <span
        aria-hidden
        className="absolute inset-0 bg-gradient-to-t from-espresso/80 via-espresso/15 to-transparent"
      />
      <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-4 sm:p-5">
        <h3 className={`font-display font-medium leading-tight text-white ${feature ? "text-2xl sm:text-3xl" : "text-lg sm:text-xl"}`}>
          {c.name}
        </h3>
        <ArrowRight
          size={feature ? 22 : 18}
          className="mb-0.5 shrink-0 text-white/85 transition-transform group-hover:translate-x-0.5"
        />
      </div>
    </Link>
  );
}

export function ConcernCard({
  c,
  priority = false,
  href = `/concerns/${c.slug}`,
  name = c.name,
  summary = c.summary,
  explore = "Explore options",
  alt = `${name}, skin concern treated at Kaiteki Skin Aesthetic Clinic`,
  className = "",
  style,
}: {
  c: Concern;
  priority?: boolean;
  /** Locale overrides. `summary: null` hides it (no translation yet). */
  href?: string;
  name?: string;
  summary?: string | null;
  explore?: string;
  alt?: string;
} & Extra) {
  return (
    <Link href={href} style={style} className={`${cardBase} overflow-hidden ${className}`}>
      <div className="relative aspect-[16/10] overflow-hidden bg-tint">
        <Image
          src={c.image}
          alt={alt}
          fill
          priority={priority}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover"
        />
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-display text-xl font-medium text-espresso decoration-mocha/50 underline-offset-[5px] group-hover:underline">
          {name}
        </h3>
        {summary ? (
          <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-700">{summary}</p>
        ) : (
          <span className="flex-1" />
        )}
        <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-accent">
          {explore} <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
        </span>
      </div>
    </Link>
  );
}

// Federal-territory branches store a city + state that repeat ("Kuala Lumpur" /
// "WP Kuala Lumpur"); collapse the redundant pair to one label.
function formatLocation(city: string, state: string) {
  return state.includes(city) ? city : `${city}, ${state}`;
}

export function BranchCard({
  b,
  href = `/locations/${b.slug}`,
  name = b.name,
  place,
  alt,
  className = "",
  style,
}: {
  b: Branch;
  href?: string;
  name?: string;
  /** Localized "city, state" and image alt; English derives both from `b`. */
  place?: string;
  alt?: string;
} & Extra) {
  const where = place ?? formatLocation(b.city, b.state);
  return (
    <Link href={href} style={style} className={`${cardBase} overflow-hidden ${className}`}>
      <div className="relative aspect-[3/2] overflow-hidden bg-tint">
        {b.photo ? (
          <Image
            src={b.photo}
            alt={alt ?? `Kaiteki Skin Aesthetic Clinic ${name}, ${where}`}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          />
        ) : (
          <BranchPhotoFallback />
        )}
      </div>
      <div className="flex flex-1 items-center justify-between gap-3 p-4">
        <div>
          <h3 className="font-display text-lg font-medium text-espresso">{name}</h3>
          <p className="mt-0.5 flex items-center gap-1 text-sm text-ink-500">
            <MapPin size={14} className="text-mocha" /> {where}
          </p>
        </div>
        <ArrowRight size={18} className="shrink-0 text-accent transition-transform group-hover:translate-x-0.5" />
      </div>
    </Link>
  );
}

/** Trailing "browse the full set" tile — closes a card grid and carries the
 *  section's "view all" link. Solid, not dashed (a dashed border reads as an
 *  empty/add-new slot). Shares the card hover so it sits naturally in the grid. */
export function SeeAllCard({
  href,
  label,
  className = "",
  style,
}: { href: string; label: string } & Extra) {
  return (
    <Link
      href={href}
      style={style}
      className={`group flex items-center justify-between gap-3 rounded-2xl bg-surface px-6 py-5 font-medium text-espresso ring-1 ring-hairline transition-[box-shadow,transform,--tw-ring-color] duration-300 ease-out hover:z-10 hover:scale-[1.02] hover:ring-mocha/70 hover:shadow-[0_18px_44px_rgb(73_54_40/0.09)] focus-visible:z-10 focus-visible:scale-[1.02] focus-visible:ring-mocha ${className}`}
    >
      <span>{label}</span>
      <ArrowRight size={18} className="shrink-0 text-accent transition-transform group-hover:translate-x-0.5" />
    </Link>
  );
}

export function DoctorCard({
  d,
  className = "",
  style,
  mediaClassName = "aspect-[2/3]",
  href = `/doctors/${d.slug}`,
  role = d.role,
  alt,
  viewProfile = "View profile",
}: {
  d: Doctor;
  mediaClassName?: string;
  /** Localized link, role, image alt and link label; English derives them from `d`. */
  href?: string;
  role?: string;
  alt?: string;
  viewProfile?: string;
} & Extra) {
  return (
    <Link href={href} style={style} className={`${cardBase} overflow-hidden ${className}`}>
      <div className={`relative ${mediaClassName} overflow-hidden bg-tint`}>
        <Image
          src={d.photo}
          alt={alt ?? `${d.fullName}, ${d.credentials}, aesthetic doctor at Kaiteki Skin Aesthetic Clinic`}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-105"
        />
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-display text-xl font-medium text-espresso decoration-mocha/50 underline-offset-[5px] group-hover:underline">
          {d.fullName}
        </h3>
        {role && <p className="mt-1 text-sm font-medium text-accent">{role}</p>}
        <p className="ledger mt-3 border-t border-hairline pt-3 !text-ink-500">
          {d.credentials}
          {d.mmc ? ` · ${d.mmc}` : ""}
        </p>
        <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-sm font-medium text-accent">
          {viewProfile} <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
        </span>
      </div>
    </Link>
  );
}

/** Warm placeholder art for a product card — a subtle bottle glyph on the same
 *  neutral field as the treatment motif, until real product photography lands.
 *  Deterministic per-slug field keeps the grid from reading as identical tiles. */
export function ProductMotif({ slug, className = "" }: { slug: string; className?: string }) {
  const h = motifHash(slug);
  const field = MOTIF_FIELDS[h % MOTIF_FIELDS.length];
  return (
    <div className={`relative overflow-hidden ${className}`} style={{ background: field }} aria-hidden>
      <svg viewBox="0 0 320 240" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 size-full">
        <g fill="none" stroke="#493628" strokeOpacity={0.16} strokeWidth={1.6} strokeLinejoin="round">
          <rect x={138} y={94} width={44} height={94} rx={12} />
          <rect x={150} y={74} width={20} height={22} rx={4} />
          <line x1={138} y1={122} x2={182} y2={122} />
        </g>
      </svg>
    </div>
  );
}

/** Skincare product tile. Not a link as a whole: the action is a WhatsApp order
 *  deep-link, plus a text link to the detail page (`detail`) for the few
 *  products that have one. Photo-led layout (2026-07): a prominent
 *  product-image band, then category, name, a chip row (a "best for" pill plus
 *  active-ingredient pills), a 2-line description that expands in place via
 *  ExpandableText, and a bold price above a full-width "Order Now" button. No
 *  ratings or units-sold — patient reviews of medical products are a YMYL /
 *  Malaysian-advertising risk (docs/02 §8). Price/CTA is pinned to the bottom so
 *  cards align regardless of copy length. */
/** A product card's copy in a non-English locale (built by ProductsHub). The
 *  product name, brand and price are never translated. */
export type ProductCardCopy = {
  category: string;
  summary: string;
  bestFor?: string;
  ingredients?: string[];
  highlights?: string[];
  priceNote?: string;
  alt: string;
  order: string;
  orderLabel: string;
  waHref: string;
  readMore: string;
  readLess: string;
};

/** A link through to a product's detail page, for the few products that have one. */
export type ProductCardDetail = { href: string; label: string; ariaLabel: string };

export function ProductCard({
  p,
  copy,
  detail,
  className = "",
  style,
}: { p: Product; copy?: ProductCardCopy; detail?: ProductCardDetail } & Extra) {
  const category = copy?.category ?? p.category;
  const bestFor = copy ? copy.bestFor : p.bestFor;
  const priceNote = copy ? copy.priceNote : p.priceNote;
  const ingredientChips = (copy ? copy.ingredients : p.ingredients)?.slice(0, 2) ?? [];
  const highlightList = copy ? copy.highlights : p.highlights;
  const highlights =
    highlightList && highlightList.length > 0 ? (
      <ul className="space-y-1.5">
        {highlightList.map((h) => (
          <li key={h} className="flex gap-2 text-xs leading-relaxed text-ink-700">
            <span className="mt-1.5 size-1 shrink-0 rounded-full bg-mocha" />
            <span>{h}</span>
          </li>
        ))}
      </ul>
    ) : undefined;

  return (
    // id doubles as the deep-link anchor the skincare Product schema points at.
    <div id={p.slug} style={style} className={`${cardBase} overflow-hidden ${className}`}>
      {p.image ? (
        <div className="relative aspect-square overflow-hidden bg-tint">
          <Image
            src={p.image}
            alt={copy?.alt ?? `${p.brand} ${p.name} ${p.category.toLowerCase()}, skincare at Kaiteki Skin Aesthetic Clinic`}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
          />
        </div>
      ) : (
        <ProductMotif slug={p.slug} className="aspect-square" />
      )}
      <div className="flex flex-1 flex-col p-5">
        <p className="text-[0.6875rem] font-semibold uppercase tracking-[0.12em] text-accent">
          {category}
        </p>
        <h3 className="mt-1.5 line-clamp-2 font-semibold leading-snug text-espresso">{p.name}</h3>

        {(bestFor || ingredientChips.length > 0) && (
          <ul className="mt-3 flex flex-wrap gap-1.5">
            {/* "Best for" — outline pill so "who it's for" reads apart from the
                filled "what's in it" ingredient pills. */}
            {bestFor && (
              <li className="rounded-full border border-mocha/40 px-2.5 py-1 text-xs font-medium text-mocha">
                {bestFor}
              </li>
            )}
            {ingredientChips.map((c) => (
              <li
                key={c}
                className="rounded-full bg-tint px-2.5 py-1 text-xs font-medium text-mocha"
              >
                {c}
              </li>
            ))}
          </ul>
        )}

        <div className="mt-3">
          <ExpandableText
            text={copy?.summary ?? p.summary}
            extra={highlights}
            {...(copy ? { labels: { more: copy.readMore, less: copy.readLess } } : {})}
          />
          {detail && (
            <Link
              href={detail.href}
              aria-label={detail.ariaLabel}
              className="group/detail mt-3 inline-flex min-h-[28px] items-center gap-1.5 text-sm font-medium text-accent hover:text-espresso sm:min-h-0"
            >
              {detail.label}
              <ArrowRight size={14} className="transition-transform group-hover/detail:translate-x-0.5" />
            </Link>
          )}
        </div>

        <div className="mt-auto pt-5">
          <div className="flex items-baseline gap-2">
            <p className="text-lg font-bold text-espresso">RM{p.price}</p>
            {priceNote && <p className="text-sm text-ink-500">{priceNote}</p>}
          </div>
          <a
            href={copy?.waHref ?? waForProduct(p.name)}
            target="_blank"
            rel="noopener"
            data-ga-cta_position="product"
            aria-label={copy?.orderLabel ?? `Order ${p.name} on WhatsApp`}
            className="mt-3 flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-cta px-4 py-2.5 text-base font-semibold text-white transition-colors hover:bg-cta-hover sm:min-h-0 sm:text-sm"
          >
            <WhatsApp size={16} className="size-[18px] sm:size-4" /> {copy?.order ?? "Order Now"}
          </a>
        </div>
      </div>
    </div>
  );
}

const TECH_TYPE_LABEL: Record<Technology["type"], string> = {
  device: "Device",
  injectable: "Injectable",
};

/** Photo-card for a device/injectable — mirrors TreatmentCard (image or motif
 *  fallback, type badge, name, summary, and the treatment(s) it powers). Links to
 *  the item's own /technology/[slug] page. `showUsedIn` is off on a treatment page,
 *  where every card would repeat the treatment you are already reading. */
export function TechnologyCard({
  x,
  showUsedIn = true,
  typeLabel,
  name = x.name,
  summary = x.summary,
  imageAlt = x.imageAlt,
  href = `/technology/${x.slug}`,
  learnMore = "Learn more",
  usedIn,
  className = "",
  style,
}: {
  learnMore?: string;
  /** Localized "Used in" line: label, separator and resolved treatment links.
   *  Defaults to the English label and the treatment data's own names. */
  usedIn?: { label: string; sep: string; end: string; links: { slug: string; href: string; name: string }[] };
  x: Technology;
  showUsedIn?: boolean;
  /** Localized badge; defaults to the English type label. */
  typeLabel?: string;
  name?: string;
  /** null hides it (locale pages: the summary is English-only data). */
  summary?: string | null;
  /** What the photo shows. Defaults to the record's own imageAlt (English when a
   *  locale's translation is not live), then to a generic alt built from the name. */
  imageAlt?: string;
  href?: string;
} & Extra) {
  const powers = treatmentsOfTechnology(x.slug);
  return (
    <div style={style} className={`${cardBase} overflow-hidden ${className}`}>
      <Link href={href} className="flex flex-1 flex-col">
        {x.image ? (
          <div className="relative aspect-[16/10] overflow-hidden bg-tint">
            <Image
              src={x.image}
              alt={imageAlt ?? `${name}${x.device ? ` (${x.device})` : ""}, aesthetic technology at Kaiteki Skin Aesthetic Clinic`}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
            />
          </div>
        ) : (
          <ProductMotif slug={x.slug} className="aspect-[16/10]" />
        )}
        <div className="flex flex-1 flex-col p-5 pb-0">
          <div className="flex items-center gap-2">
            <span className="rounded-full bg-tint px-2.5 py-1 text-[0.6875rem] font-semibold uppercase tracking-[0.12em] text-mocha">
              {typeLabel ?? TECH_TYPE_LABEL[x.type]}
            </span>
          </div>
          <h3 className="mt-3 font-display text-xl font-medium text-espresso decoration-mocha/50 underline-offset-[5px] group-hover:underline">
            {name}
          </h3>
          {summary ? (
            <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-700">{summary}</p>
          ) : (
            <span className="flex-1" />
          )}
        </div>
      </Link>
      <div className="p-5 pt-3">
        {showUsedIn && powers.length > 0 && (
          <p className="text-sm leading-relaxed text-ink-700">
            {usedIn ? usedIn.label : "Used in "}
            {(usedIn?.links ?? powers.map((t) => ({ slug: t.slug, href: treatmentHref(t), name: t.name }))).map(
              (t, i) => (
                <span key={t.slug}>
                  {i > 0 ? (usedIn?.sep ?? ", ") : ""}
                  <Link
                    href={t.href}
                    className="underline decoration-mocha/40 underline-offset-2 hover:text-accent"
                  >
                    {t.name}
                  </Link>
                </span>
              ),
            )}
            {usedIn?.end ?? "."}
          </p>
        )}
        <Link
          href={href}
          className="mt-4 inline-flex min-h-[28px] items-center gap-1.5 text-sm font-medium text-accent sm:min-h-0"
        >
          {learnMore} <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
        </Link>
      </div>
    </div>
  );
}
