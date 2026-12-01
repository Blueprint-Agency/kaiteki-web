"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowRight } from "@/components/icons";

type Item = { image: string; alt: string };

/**
 * The award showcase row in the Recognition section: composite images of
 * several awards each, too dense to read at a third of the page width, so each
 * opens full size in a native <dialog> (same pattern as ResultsGallery).
 * Three across from lg; below it a swipeable row, one image and a peek of the
 * next. Keyboard in the viewer: arrows page, Escape closes.
 */
export function AwardShowcase({
  items,
  labels,
}: {
  items: Item[];
  labels: { larger: string; prev: string; next: string; close: string };
}) {
  const [open, setOpen] = useState<number | null>(null);
  const ref = useRef<HTMLDialogElement>(null);

  const step = useCallback(
    (d: number) => setOpen((i) => (i === null ? i : (i + d + items.length) % items.length)),
    [items.length],
  );

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (open === null) el.close();
    else if (!el.open) el.showModal();
  }, [open]);

  const current = open === null ? null : items[open];

  return (
    <>
      {/* Below lg the row bleeds to the screen edge (the negative margins undo
          Container's gutters) so the next image peeks in as a swipe cue. */}
      <ul className="-mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-3 sm:-mx-6 sm:px-6 lg:mx-0 lg:grid lg:grid-cols-3 lg:gap-6 lg:overflow-visible lg:px-0 lg:pb-0">
        {items.map((a, i) => (
          <li key={a.image} className="w-[85%] shrink-0 snap-center sm:w-[62%] lg:w-auto">
            <button
              type="button"
              onClick={() => setOpen(i)}
              className="group block w-full cursor-zoom-in overflow-hidden rounded-xl border border-hairline bg-surface p-2 text-left shadow-[0_10px_30px_rgb(73_54_40/0.06)] transition-[border-color,box-shadow,transform] duration-300 ease-out hover:-translate-y-1 hover:border-mocha hover:shadow-[0_18px_40px_rgb(73_54_40/0.12)]"
            >
              <span className="relative block aspect-[3/2] overflow-hidden rounded-lg bg-tint">
                <Image
                  src={a.image}
                  alt={a.alt}
                  fill
                  sizes="(min-width: 1024px) 380px, (min-width: 640px) 62vw, 85vw"
                  className="object-cover transition-transform duration-[600ms] ease-out group-hover:scale-[1.03]"
                />
              </span>
              <span className="sr-only">{labels.larger}</span>
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={ref}
        onClose={() => setOpen(null)}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") step(1);
          if (e.key === "ArrowLeft") step(-1);
        }}
        onClick={(e) => {
          if (e.target === ref.current) setOpen(null);
        }}
        className="m-auto max-h-[96dvh] w-[min(96vw,1280px)] bg-transparent p-0 backdrop:bg-espresso/85"
      >
        {current && (
          <div className="flex flex-col items-center gap-4 p-3 sm:p-6">
            {/* Height-capped so the controls below stay on screen in landscape. */}
            <div className="relative aspect-[3/2] w-full max-w-[calc((96dvh-7rem)*1.5)]">
              <Image src={current.image} alt={current.alt} fill sizes="96vw" className="object-contain" />
            </div>
            <div className="flex items-center gap-4">
              <Pager label={labels.prev} onClick={() => step(-1)} back />
              <span className="ledger text-sm !text-ink-on-dark/70">
                {open! + 1} / {items.length}
              </span>
              <Pager label={labels.next} onClick={() => step(1)} />
              <button
                type="button"
                onClick={() => setOpen(null)}
                className="ml-2 min-h-[40px] rounded-full border border-ink-on-dark/40 px-4 py-2 text-[0.875rem] text-ink-on-dark hover:border-ink-on-dark sm:min-h-0 sm:text-sm"
              >
                {labels.close}
              </button>
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}

function Pager({ label, onClick, back = false }: { label: string; onClick: () => void; back?: boolean }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className="flex size-[44px] items-center justify-center rounded-full border border-ink-on-dark/40 text-ink-on-dark transition-colors hover:border-ink-on-dark"
    >
      <ArrowRight size={18} className={back ? "rotate-180" : undefined} />
    </button>
  );
}
