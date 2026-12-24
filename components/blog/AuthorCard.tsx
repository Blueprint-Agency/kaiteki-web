import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "@/components/icons";
import type { Doctor } from "@/lib/types";

/**
 * "About the author" block at the foot of an article. This is the post's main
 * E-E-A-T payload: a named, MMC-registered doctor with credentials and a link to
 * a full profile page (docs/02 §5) — not a generic "Kaiteki team" byline.
 */
export function AuthorCard({
  doctor,
  label = "About the author",
  viewProfile = "View full profile",
  compact = false,
}: {
  doctor: Doctor;
  /** Concern and treatment pages reuse the card for the medical reviewer. */
  label?: string;
  viewProfile?: string;
  /** Name, credentials and MMC only: role and bio are English-only data, so
   *  locale pages leave them out rather than show English under a prefix. */
  compact?: boolean;
}) {
  return (
    <section className="rounded-2xl border border-hairline bg-surface p-6 sm:p-8">
      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-mocha">{label}</p>
      <div className="mt-5 flex flex-col gap-5 sm:flex-row">
        <Link
          href={`/doctors/${doctor.slug}`}
          className="relative size-24 shrink-0 overflow-hidden rounded-2xl bg-tint"
        >
          <Image
            src={doctor.photo}
            alt={`${doctor.fullName}, ${doctor.credentials}, aesthetic doctor at Kaiteki Skin Aesthetic Clinic`}
            fill
            sizes="96px"
            className="object-cover object-top"
          />
        </Link>
        <div className="min-w-0">
          <h2 className="font-display text-xl font-medium text-espresso">
            <Link
              href={`/doctors/${doctor.slug}`}
              className="decoration-mocha/50 underline-offset-[5px] hover:underline"
            >
              {doctor.fullName}
            </Link>
          </h2>
          {!compact && doctor.role && <p className="mt-1 text-sm font-medium text-accent">{doctor.role}</p>}
          <p className="ledger mt-2">
            {doctor.credentials}
            {doctor.mmc ? ` · ${doctor.mmc}` : ""}
          </p>
          {!compact && doctor.bio?.[0] && (
            <p className="mt-3 text-sm leading-relaxed text-ink-700">{doctor.bio[0]}</p>
          )}
          <Link
            href={`/doctors/${doctor.slug}`}
            className="mt-4 inline-flex min-h-[28px] items-center gap-1.5 text-sm font-medium text-accent hover:text-espresso sm:min-h-0"
          >
            {viewProfile} <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  );
}
