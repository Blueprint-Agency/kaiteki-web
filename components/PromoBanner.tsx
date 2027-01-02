"use client";

import { useSyncExternalStore } from "react";
import Image from "next/image";
import { waLink } from "@/lib/wa";
import type { HomeCopy } from "@/content/i18n/home";

// Mix & Match campaign, 4 January to 4 February 2027 (dates as printed on the
// artwork). To run another campaign, change these three values and
// homeCopy[locale].banner.
const SRC = "https://cdn.kaiteki.my/images/promos/cny-2027-mix-match.webp";
const STARTS_AT = Date.parse("2027-01-04T00:00:00+08:00");
/** Exclusive end: midnight after 4 February, Malaysia time. */
const ENDS_AT = Date.parse("2027-02-05T00:00:00+08:00");

/** Local preview outside the dates: `pnpm dev`, then /?promo=preview. NODE_ENV is
 *  inlined at build time, so a production build drops this branch and the query
 *  string does nothing on the live site. */
const isPreview = () =>
  process.env.NODE_ENV !== "production" &&
  new URLSearchParams(window.location.search).get("promo") === "preview";

// The homepage is prerendered once per deploy, so the dates are checked in the
// visitor's browser: the server renders nothing, and a tab left open across the
// start or end switches by itself.
const subscribe = (tick: () => void) => {
  const id = setInterval(tick, 30_000);
  return () => clearInterval(id);
};
const isRunning = () => {
  const now = Date.now();
  return (now >= STARTS_AT && now < ENDS_AT) || isPreview();
};
const serverIsRunning = () => false;

/** Wide campaign banner under the homepage hero. Tapping it opens WhatsApp with
 *  the campaign named. Edge to edge on phones, where the 3:1 artwork needs every
 *  pixel; in the page column from `sm`. No `reveal` class: it mounts after
 *  ScrollReveal has collected its elements, so it would stay hidden. */
export function PromoBanner({ copy }: { copy: HomeCopy["banner"] }) {
  const running = useSyncExternalStore(subscribe, isRunning, serverIsRunning);
  if (!running) return null;

  return (
    <section aria-label={copy.label} className="bg-page">
      <div className="mx-auto w-full max-w-[1200px] sm:px-6 sm:py-10 lg:px-8">
        <a
          href={waLink(copy.waMessage)}
          target="_blank"
          rel="noopener"
          data-ga-cta_position="promo_banner"
          className="block overflow-hidden focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-espresso sm:rounded-2xl"
        >
          <Image
            src={SRC}
            alt={copy.imageAlt}
            width={1920}
            height={640}
            sizes="(max-width: 1200px) 100vw, 1136px"
            className="h-auto w-full"
          />
        </a>
      </div>
    </section>
  );
}
