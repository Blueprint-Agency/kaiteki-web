import { WhatsApp } from "./icons";
import { waGeneric } from "@/lib/wa";

type Size = "md" | "lg";

/**
 * Inline WhatsApp CTA — a server-rendered <a>, the one saturated element
 * (docs/06 §4.5). Solid owns the brightest pixel on the surface.
 *
 * `outline` is the ghost variant the treatment template requires for the hero
 * and cost-section CTAs: a medical page must not open as a sales page, and the
 * cost CTA is a secondary variant of the same destination rather than a fourth
 * CTA (spec rule R-06).
 *
 * The ghost carries a solid surface fill and a soft shadow rather than a
 * transparent one: on a concern banner the photograph runs behind it (an arm,
 * a shoulder), and a see-through button disappeared into the image. On page
 * ground it still reads as an outline, the surface being one step lighter.
 */
export function WhatsAppButton({
  href = waGeneric,
  label = "Book a free consultation on WhatsApp",
  size = "md",
  variant = "solid",
  position = "inline",
  className = "",
}: {
  href?: string;
  label?: string;
  size?: Size;
  variant?: "solid" | "outline";
  /** GA4 `whatsapp_click.cta_position` (rule R-14) — "hero" | "mid" | "bottom" | "cost". */
  position?: string;
  className?: string;
}) {
  // Phone: every WhatsApp CTA is a 15px label (text-base) on a 44px+ pill;
  // md steps back to its 14px label from `sm` up.
  // Full-width on a phone, so a long label ("Book a free consultation on
  // WhatsApp") never wraps raggedly inside a shrink-wrapped pill; natural width
  // from `sm`. Tighter side padding on phone gives the label the room.
  const sizing =
    size === "lg"
      ? "w-full px-5 py-3.5 text-base sm:w-auto sm:px-7"
      : "w-full px-4 py-3 text-base sm:w-auto sm:px-5 sm:text-sm";
  const skin =
    variant === "outline"
      ? "border border-cta bg-surface text-cta shadow-[0_6px_18px_-8px_rgb(73_54_40/0.35)] hover:bg-tint"
      : "bg-cta text-white shadow-sm hover:bg-cta-hover";
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener"
      data-ga-cta_position={position}
      className={`inline-flex min-h-[44px] items-center justify-center gap-2.5 rounded-full font-semibold transition-[transform,background-color] duration-150 active:scale-[0.98] ${skin} ${sizing} ${className}`}
    >
      <WhatsApp size={size === "lg" ? 20 : 18} />
      <span>{label}</span>
    </a>
  );
}

/** Persistent conversion CTA — desktop floating pill, mobile full-width bar (docs/06 §4.5). */
export function StickyWhatsApp({
  href = waGeneric,
  label = "Book a free consultation",
  hoverLabel = "Free consultation",
  ariaLabel = "Book a free consultation on WhatsApp",
}: {
  href?: string;
  /** Mobile bar text (also the desktop pill's accessible name). */
  label?: string;
  /** Desktop pill text revealed on hover. */
  hoverLabel?: string;
  /** Desktop pill's accessible name (it shows only an icon at rest). */
  ariaLabel?: string;
}) {
  return (
    <>
      {/* Desktop floating FAB — icon at rest, expands on hover (no rail collision) */}
      <a
        href={href}
        target="_blank"
        rel="noopener"
        data-ga-cta_position="sticky"
        aria-label={ariaLabel}
        className="cta-glow group fixed bottom-6 right-6 z-40 hidden items-center rounded-full bg-cta p-3.5 font-semibold text-white ring-1 ring-black/5 transition-colors hover:bg-cta-hover md:inline-flex"
      >
        <WhatsApp size={24} />
        <span className="max-w-0 overflow-hidden whitespace-nowrap text-sm opacity-0 transition-all duration-200 group-hover:ml-2.5 group-hover:max-w-[14rem] group-hover:opacity-100">
          {hoverLabel}
        </span>
      </a>
      {/* Mobile bottom bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-hairline bg-page/95 p-2.5 pb-[calc(0.625rem+env(safe-area-inset-bottom))] backdrop-blur md:hidden">
        <a
          href={href}
          target="_blank"
          rel="noopener"
          data-ga-cta_position="sticky"
          // 44px is the floor for the page's main tap target, in px so the phone
          // spacing scale can't shrink it.
          className="flex min-h-[44px] w-full items-center justify-center gap-2.5 rounded-full bg-cta px-5 py-2 text-base font-semibold text-white shadow-sm sm:text-sm transition-colors hover:bg-cta-hover"
        >
          <WhatsApp size={18} />
          <span>{label}</span>
        </a>
      </div>
    </>
  );
}
