"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

/** Product-card description with in-place "Read more". Shows the copy clamped to
 *  two lines by default; the toggle expands the full text (and any `extra` block,
 *  e.g. factual highlights) within the same card. The toggle only appears when
 *  there's actually more to reveal — a short summary with no extra shows nothing.
 *  Client component (needs state); rendered inside the server-rendered card. */
// Static class names — Tailwind can't see `line-clamp-${n}`.
const CLAMP = { 2: "line-clamp-2", 4: "line-clamp-4" } as const;

export function ExpandableText({
  text,
  extra,
  lines = 2,
  labels = { more: "Read more", less: "Read less" },
}: {
  text: string;
  extra?: ReactNode;
  /** Toggle labels in the page's language. */
  labels?: { more: string; less: string };
  /** Collapsed height. Product cards want 2; review cards want 4. */
  lines?: keyof typeof CLAMP;
}) {
  const [open, setOpen] = useState(false);
  const [overflows, setOverflows] = useState(false);
  const ref = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (el) setOverflows(el.scrollHeight > el.clientHeight + 1);
  }, [text]);

  const canExpand = overflows || Boolean(extra);

  return (
    <div className="text-sm leading-relaxed text-ink-700">
      <p ref={ref} className={open ? "" : CLAMP[lines]}>
        {text}
      </p>
      {open && extra ? <div className="mt-2">{extra}</div> : null}
      {canExpand && (
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          className="mt-1.5 inline-flex min-h-[28px] items-center font-medium text-accent sm:min-h-0 transition-colors hover:text-espresso"
        >
          {open ? labels.less : labels.more}
        </button>
      )}
    </div>
  );
}
