"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { waForPage } from "@/lib/wa";
import { ChevronDown, WhatsApp } from "./icons";
import { Container } from "./Container";
import { LanguageSwitcher } from "./LanguageSwitcher";
import type { HeaderModel } from "@/lib/site";
import { fmt, type Chrome } from "@/content/i18n/chrome";
import type { Locale, NonDefaultLocale } from "@/lib/i18n";

/** The menus arrive fully resolved for the locale (lib/site.ts headerModel), so
 *  this client component ships labels and hrefs, not the treatment/concern data. */
export function SiteHeader({
  locale,
  chrome,
  model,
  live,
  waHref,
}: {
  locale: Locale;
  chrome: Chrome;
  model: HeaderModel;
  live: Record<NonDefaultLocale, string[]>;
  waHref: string;
}) {
  const primaryNav = model.nav;
  const h = chrome.header;
  // A campaign page swaps in its own WhatsApp link (lib/wa.ts PAGE_WA).
  const wa = waForPage(usePathname(), waHref);
  // Malay labels run about twice the English length ("Teknologi & Suntikan");
  // locales other than English get tighter padding so the bar stays on one line.
  const dense = locale !== "en";
  const padL = dense ? "pl-2" : "pl-3";
  const padR = dense ? "pr-2" : "pr-3";
  // One piece of state drives every desktop dropdown (mega + compact), keyed by
  // the nav item's label. null = all closed. Same open/close model everywhere so
  // selecting any option (or leaving the header) closes whatever is open.
  const [open, setOpen] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(null);
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  // Transparent over the top of the page (the homepage hero runs underneath);
  // solid as soon as the user scrolls or any panel needs a surface behind it.
  const solid = scrolled || open !== null || mobileOpen;
  const openItem = primaryNav.find((i) => i.label === open) ?? null;

  return (
    <>
    <header
      className={`sticky top-0 z-50 border-b transition-[background-color,box-shadow,border-color] duration-200 ${
        solid
          ? "border-hairline bg-page/95 shadow-sm backdrop-blur"
          : "border-transparent bg-transparent"
      }`}
      onMouseLeave={() => setOpen(null)}
    >
      <Container>
        <div className="flex h-[var(--header-h)] items-center justify-between gap-6">
          <Link href={model.homeHref} className="shrink-0" aria-label={h.homeLabel}>
            <Image
              src="/brand/kaiteki-logo.png"
              alt={h.logoAlt}
              width={400}
              height={139}
              priority
              className="h-9 w-auto"
            />
          </Link>

          {/* Desktop nav */}
          <nav className="hidden items-center gap-1 lg:flex" aria-label="Primary">
            {primaryNav.map((item) =>
              item.mega ? (
                // Split control: the label is a real link to the hub page
                // (clickable + keyboard-focusable), while the chevron toggles the
                // mega panel. Hovering the group also opens it.
                <div
                  key={item.label}
                  className="static flex items-center"
                  onMouseEnter={() => setOpen(item.label)}
                >
                  <Link
                    href={item.href}
                    className={`whitespace-nowrap rounded-md py-2 ${padL} pr-1 text-sm font-medium transition-colors ${
                      open === item.label ? "text-espresso" : "text-ink-700 hover:text-espresso"
                    }`}
                    onFocus={() => setOpen(item.label)}
                    onClick={() => setOpen(null)}
                  >
                    {item.label}
                  </Link>
                  <button
                    type="button"
                    className={`rounded-md py-2 pl-1 ${padR} transition-colors ${
                      open === item.label ? "text-espresso" : "text-ink-700 hover:text-espresso"
                    }`}
                    aria-label={fmt(h.menuFor, { label: item.label })}
                    aria-expanded={open === item.label}
                    onClick={() =>
                      setOpen((o) => (o === item.label ? null : item.label))
                    }
                  >
                    <ChevronDown
                      size={16}
                      className={`text-accent transition-transform ${
                        open === item.label ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                </div>
              ) : item.dropdown ? (
                // Compact dropdown (e.g. Locations, About) — same state-driven
                // split control as the mega panels so open/close behaves identically.
                <div
                  key={item.label}
                  className="relative flex items-center"
                  onMouseEnter={() => setOpen(item.label)}
                >
                  <Link
                    href={item.href}
                    className={`whitespace-nowrap rounded-md py-2 ${padL} pr-1 text-sm font-medium transition-colors ${
                      open === item.label ? "text-espresso" : "text-ink-700 hover:text-espresso"
                    }`}
                    onFocus={() => setOpen(item.label)}
                    onClick={() => setOpen(null)}
                  >
                    {item.label}
                  </Link>
                  <button
                    type="button"
                    className={`rounded-md py-2 pl-1 ${padR} transition-colors ${
                      open === item.label ? "text-espresso" : "text-ink-700 hover:text-espresso"
                    }`}
                    aria-label={fmt(h.menuFor, { label: item.label })}
                    aria-expanded={open === item.label}
                    onClick={() =>
                      setOpen((o) => (o === item.label ? null : item.label))
                    }
                  >
                    <ChevronDown
                      size={16}
                      className={`text-accent transition-transform ${
                        open === item.label ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {open === item.label && (
                    <div
                      className={`mega-in absolute left-0 top-full max-h-[75vh] overflow-y-auto rounded-xl border border-hairline bg-surface p-1.5 shadow-lg ${
                        item.dropdown.length > 6 ? "grid w-[24rem] grid-cols-2 gap-x-1" : "w-52"
                      }`}
                    >
                      {item.dropdown.map((d) => (
                        <Link
                          key={d.href}
                          href={d.href}
                          onClick={() => setOpen(null)}
                          className="block rounded-lg px-3 py-2 text-sm text-ink-700 transition-colors hover:bg-tint hover:text-espresso"
                        >
                          {d.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  key={item.label}
                  href={item.href}
                  className={`whitespace-nowrap rounded-md ${padL} ${padR} py-2 text-sm font-medium text-ink-700 transition-colors hover:text-espresso`}
                  onMouseEnter={() => setOpen(null)}
                  {...(item.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                >
                  {item.label}
                </Link>
              )
            )}
          </nav>

          <div className="flex items-center gap-2">
            <LanguageSwitcher locale={locale} live={live} label={h.language} />
            <a
              href={wa}
              target="_blank"
              rel="noopener"
              data-ga-cta_position="header"
              // Between lg and xl the longer locales' nav needs this room; the sticky
              // WhatsApp button still carries the conversion there.
              className={`hidden items-center gap-2 rounded-full bg-cta px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-cta-hover sm:inline-flex ${
                dense ? "lg:hidden xl:inline-flex" : ""
              }`}
            >
              <WhatsApp size={16} /> WhatsApp
            </a>
            {/* Mobile hamburger */}
            <button
              type="button"
              // Pinned in px: the X's ±7px offsets assume a 16px-tall icon, and the
              // phone spacing scale would otherwise shrink the tap target to 32px.
              className="inline-flex size-[40px] items-center justify-center rounded-md text-espresso lg:hidden"
              aria-label={mobileOpen ? h.closeMenu : h.openMenu}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((o) => !o)}
            >
              <span className="relative flex h-[16px] w-[24px] flex-col justify-between">
                <span
                  className={`h-[2px] w-full bg-current transition-transform ${
                    mobileOpen ? "translate-y-[7px] rotate-45" : ""
                  }`}
                />
                <span
                  className={`h-[2px] w-full bg-current transition-opacity ${
                    mobileOpen ? "opacity-0" : ""
                  }`}
                />
                <span
                  className={`h-[2px] w-full bg-current transition-transform ${
                    mobileOpen ? "-translate-y-[7px] -rotate-45" : ""
                  }`}
                />
              </span>
            </button>
          </div>
        </div>
      </Container>

      {/* Mega panels (desktop) — links are in the server HTML, crawlable */}
      {openItem?.mega && (
        <div
          key={openItem.mega}
          className="mega-in absolute inset-x-0 top-full hidden border-b border-hairline bg-surface shadow-lg lg:block"
        >
          <Container>
            <div className="py-8">
              <div className="grid grid-cols-2 gap-x-8 gap-y-5 md:grid-cols-3 lg:grid-cols-5">
                {model.mega[openItem.mega].map((col) => (
                  <div key={col.title}>
                    <p className="mb-2.5 text-[0.6875rem] font-semibold uppercase tracking-[0.12em] text-accent">
                      {col.title}
                    </p>
                    <ul className="space-y-1.5">
                      {col.links.map((l) => (
                        <li key={l.href}>
                          <Link
                            href={l.href}
                            onClick={() => setOpen(null)}
                            className="text-sm text-ink-700 transition-colors hover:text-espresso"
                          >
                            {l.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
              <div className="mt-6 border-t border-hairline pt-4">
                <Link
                  href={model.allHref[openItem.mega]}
                  onClick={() => setOpen(null)}
                  className="text-sm font-medium text-accent hover:text-espresso"
                >
                  {openItem.mega === "treatments" ? h.viewAllTreatments : h.viewAllConcerns}
                </Link>
              </div>
            </div>
          </Container>
        </div>
      )}
    </header>

      {/* Mobile drawer — rendered OUTSIDE the backdrop-blur <header> so its
          position:fixed resolves against the viewport. A header with
          backdrop-filter becomes the containing block for its fixed descendants,
          which collapsed this drawer to 0px (inset-0/top resolved against the
          header box, not the screen). As a sibling it fills the viewport below
          the header. */}
      {mobileOpen && (
        <div className="fixed inset-0 top-[var(--header-h)] z-40 overflow-y-auto bg-page lg:hidden">
          <Container>
            {/* Full names in the drawer: the header pill keeps only short codes. */}
            <LanguageSwitcher
              locale={locale}
              live={live}
              label={h.language}
              variant="full"
              className="border-b border-hairline py-5"
            />
            <nav className="flex flex-col py-4" aria-label="Mobile">
              {(["treatments", "concerns"] as const).map((key) => (
                <MobileGroup
                  key={key}
                  title={primaryNav.find((i) => i.mega === key)?.label ?? key}
                  seeAll={model.allHref[key]}
                  seeAllLabel={key === "treatments" ? h.viewAllTreatments : h.viewAllConcerns}
                  onNavigate={() => setMobileOpen(false)}
                >
                  {model.mega[key].flatMap((col) => col.links)}
                </MobileGroup>
              ))}
              {primaryNav
                .filter((i) => !i.mega)
                .map((i) =>
                  i.dropdown ? (
                    <details key={i.label} className="group border-b border-hairline">
                      <summary className="flex cursor-pointer list-none items-center justify-between py-4 text-base font-medium text-espresso [&::-webkit-details-marker]:hidden">
                        {i.label}
                        <ChevronDown
                          size={20}
                          className="text-accent transition-transform group-open:rotate-180"
                        />
                      </summary>
                      <ul className="grid grid-cols-2 gap-x-4 gap-y-1 pb-3">
                        {i.dropdown.map((d) => (
                          <li key={d.href}>
                            <Link
                              href={d.href}
                              onClick={() => setMobileOpen(false)}
                              className="block py-2 text-sm text-ink-700"
                            >
                              {d.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </details>
                  ) : (
                    <Link
                      key={i.label}
                      href={i.href}
                      onClick={() => setMobileOpen(false)}
                      className="border-b border-hairline py-4 text-base font-medium text-espresso"
                      {...(i.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    >
                      {i.label}
                    </Link>
                  )
                )}
              {/* No CTA button here — the sticky WhatsApp bar already covers the
                  mobile conversion action, so a second one in the drawer is redundant. */}
            </nav>
          </Container>
        </div>
      )}
    </>
  );
}

function MobileGroup({
  title,
  seeAll,
  seeAllLabel,
  children,
  onNavigate,
}: {
  title: string;
  seeAll: string;
  seeAllLabel: string;
  children: { href: string; label: string }[];
  onNavigate: () => void;
}) {
  return (
    <details className="group border-b border-hairline">
      <summary className="flex cursor-pointer list-none items-center justify-between py-4 text-base font-medium text-espresso [&::-webkit-details-marker]:hidden">
        {title}
        <ChevronDown size={20} className="text-accent transition-transform group-open:rotate-180" />
      </summary>
      <ul className="grid grid-cols-2 gap-x-4 gap-y-0.5 pb-4 sm:gap-y-3">
        {children.map((l) => (
          <li key={l.href}>
            {/* Phone: the padding makes each row a ≥28px tap target, and the
                tighter row gap keeps the list the height it was. */}
            <Link href={l.href} onClick={onNavigate} className="block py-1.5 text-sm text-ink-700 sm:inline sm:py-0">
              {l.label}
            </Link>
          </li>
        ))}
        <li className="col-span-2">
          <Link href={seeAll} onClick={onNavigate} className="block py-1.5 text-sm font-medium text-accent sm:inline sm:py-0">
            {seeAllLabel}
          </Link>
        </li>
      </ul>
    </details>
  );
}
