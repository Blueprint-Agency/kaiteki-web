"use client";

import { useMemo, useRef, useState } from "react";
import { TechnologyCard } from "./cards";
import { CardRow } from "./CardRow";
import { alignFilterRow } from "./FilterTabs";
import { Search, X } from "./icons";
import { technology } from "@/content/data/technology";
import type { Technology, TechType } from "@/lib/types";
import type { TechnologyUi } from "@/content/i18n/technology-ui";
import type { TechCardProps } from "@/content/i18n/tech-cards";

const TYPE_LABEL: Record<TechType, string> = { device: "Devices", injectable: "Injectables" };

// Injectables share one NavCategory group but are three distinct product types
// (docs/05) — split for display only, so the shared taxonomy stays untouched.
const INJECTABLE_SECTION: Record<string, string> = {
  "skin-booster": "Skin Boosters",
  "bio-stimulator": "Bio-stimulators",
  "dermal-fillers": "Dermal Fillers",
  "botulinum-toxin": "Botulinum Toxin",
};

/** Display-only section for a catalog item — sub-splits Injectables and merges
 *  Facials/Hair Removal into one section, without changing the underlying
 *  NavCategory taxonomy shared with treatments. */
function sectionOf(x: Technology): string {
  if (x.group === "Injectables") {
    return x.treatments.map((t) => INJECTABLE_SECTION[t]).find(Boolean) ?? "Injectables";
  }
  if (x.group === "Facials" || x.group === "Hair Removal") return "Facials & Hair Removal";
  return x.group;
}

// Display order only — NOT a whitelist. A section missing from this list sorts
// last rather than disappearing, so adding a catalog item can never silently
// drop it from the hub.
const SECTION_ORDER = [
  "Lasers",
  "Lifting & Tightening",
  "Body & Slimming",
  "Skin Boosters",
  "Bio-stimulators",
  "Dermal Fillers",
  "Botulinum Toxin",
  "Facials & Hair Removal",
];

const sectionRank = (s: string) => {
  const i = SECTION_ORDER.indexOf(s);
  return i === -1 ? SECTION_ORDER.length : i;
};

/** Every section present in the catalog, in display order. */
const orderSections = (present: string[]) =>
  [...new Set(present)].sort((a, b) => sectionRank(a) - sectionRank(b) || a.localeCompare(b));

const types: TechType[] = ["device", "injectable"];

/** Search + filter over the Device & Injectables catalog, grouped under
 *  visible section headings so the page carries real H2 structure for crawlers
 *  even though the filters can hide/show individual sections. */
export function TechnologyExplorer({
  ui,
  cards,
}: {
  /** Localized labels and section names; English by default. Filtering still
   *  keys on the English section names, so only the display text changes. */
  ui?: TechnologyUi;
  /** Localized card fields per device slug, resolved on the server. */
  cards?: Record<string, TechCardProps>;
} = {}) {
  const sectionLabel = (s: string) => ui?.sections[s] ?? s;
  const [query, setQuery] = useState("");
  const [section, setSection] = useState<string | "All">("All");
  const [type, setType] = useState<TechType | "All">("All");

  // Category chips follow the type filter — a "Devices" filter only offers
  // device categories, so the two levels never contradict each other.
  const sections = useMemo(
    () =>
      orderSections(
        technology.filter((x) => type === "All" || x.type === type).map(sectionOf),
      ),
    [type],
  );

  const rowRef = useRef<HTMLDivElement>(null);

  const selectType = (t: TechType | "All") => {
    setType(t);
    setSection("All");
    alignFilterRow(rowRef.current);
  };

  const selectSection = (s: string | "All") => {
    setSection(s);
    alignFilterRow(rowRef.current);
  };

  const shown = useMemo(() => {
    const q = query.trim().toLowerCase();
    return technology.filter(
      (x) =>
        (section === "All" || sectionOf(x) === section) &&
        (type === "All" || x.type === type) &&
        (q === "" ||
          x.name.toLowerCase().includes(q) ||
          (cards?.[x.slug]?.name ?? "").toLowerCase().includes(q)),
    );
  }, [query, section, type, cards]);

  const grouped = useMemo(() => {
    const bySection = new Map<string, Technology[]>();
    for (const x of shown) {
      const s = sectionOf(x);
      bySection.set(s, [...(bySection.get(s) ?? []), x]);
    }
    return orderSections([...bySection.keys()]).map((s) => [s, bySection.get(s)!] as const);
  }, [shown]);

  const categoryChip = (active: boolean) =>
    `min-h-[36px] flex-none rounded-full border px-3.5 py-1.5 text-sm font-medium transition-colors sm:min-h-0 ${
      active
        ? "border-espresso bg-espresso text-ink-on-dark"
        : "border-hairline bg-surface text-ink-700 hover:border-mocha"
    }`;

  const segment = (active: boolean) =>
    `min-h-[36px] flex-1 rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors sm:min-h-0 sm:flex-none ${
      active ? "bg-espresso text-ink-on-dark" : "text-ink-700 hover:text-espresso"
    }`;

  return (
    <div>
      <div
        ref={rowRef}
        className="sticky top-[var(--header-h)] z-30 -mx-5 border-b border-hairline bg-page px-5 pb-4 pt-2 sm:mx-0 sm:px-0"
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-ink-500" size={18} />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={ui?.searchPlaceholder ?? "Search devices & injectables…"}
              aria-label={ui?.searchAria ?? "Search technology by name"}
              className="w-full appearance-none rounded-full border border-hairline bg-surface min-h-[40px] py-2.5 pl-11 pr-[44px] text-sm sm:pr-10 text-espresso outline-none sm:min-h-0 transition-colors placeholder:text-ink-500 focus:border-mocha [&::-webkit-search-cancel-button]:hidden"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label={ui?.clearSearch ?? "Clear search"}
                className="absolute right-1 top-1/2 grid size-[40px] -translate-y-1/2 place-items-center text-ink-500 hover:text-espresso sm:right-3 sm:size-auto"
              >
                <X size={16} className="size-[18px] sm:size-4" />
              </button>
            )}
          </div>

          <div className="flex w-full gap-1 rounded-full border border-hairline bg-surface p-1 sm:w-auto">
            <button type="button" onClick={() => selectType("All")} className={segment(type === "All")}>
              {ui?.all ?? "All"}
            </button>
            {types.map((t) => (
              <button key={t} type="button" onClick={() => selectType(t)} className={segment(type === t)}>
                {ui?.typePlural[t] ?? TYPE_LABEL[t]}
              </button>
            ))}
          </div>
        </div>

        <div className="scrollbar-none mt-3 flex gap-2 overflow-x-auto">
          <button
            type="button"
            onClick={() => selectSection("All")}
            className={categoryChip(section === "All")}
          >
            {ui?.allCategories ?? "All categories"}
          </button>
          {sections.map((s) => (
            <button key={s} type="button" onClick={() => selectSection(s)} className={categoryChip(section === s)}>
              {sectionLabel(s)}
            </button>
          ))}
        </div>
      </div>

      {grouped.length > 0 ? (
        <div className="mt-10 space-y-12">
          {grouped.map(([s, items]) => (
            <section key={s}>
              <h2 className="font-serif text-2xl font-semibold text-espresso">{sectionLabel(s)}</h2>
              <CardRow className="mt-5">
                {items.map((x) => (
                  <TechnologyCard key={x.slug} x={x} {...(cards?.[x.slug] ?? {})} />
                ))}
              </CardRow>
            </section>
          ))}
        </div>
      ) : (
        <p className="mt-10 text-ink-500">{ui?.empty ?? "No matching devices or injectables."}</p>
      )}
    </div>
  );
}
