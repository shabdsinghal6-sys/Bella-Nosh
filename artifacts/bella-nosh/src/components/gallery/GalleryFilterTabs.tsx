import { useRef } from "react";
import { cn } from "@/lib/utils";
import type { GalleryCategory } from "@/content/types";

export type GalleryFilter = GalleryCategory | "all";

export const FILTER_OPTIONS: { key: GalleryFilter; label: string }[] = [
  { key: "all",         label: "All" },
  { key: "food",        label: "Food & Dining" },
  { key: "ambience",    label: "Night Ambience" },
  { key: "drinks",      label: "Drinks" },
  { key: "celebration", label: "Celebrations" },
  { key: "couple",      label: "Couples" },
  { key: "wedding",     label: "Weddings" },
  { key: "corporate",   label: "Corporate" },
  { key: "family",      label: "Family" },
  { key: "property",    label: "Property" },
  { key: "crowd",       label: "Crowd" },
];

interface GalleryFilterTabsProps {
  active: GalleryFilter;
  onChange: (filter: GalleryFilter) => void;
  counts: Partial<Record<GalleryFilter, number>>;
}

export function GalleryFilterTabs({ active, onChange, counts }: GalleryFilterTabsProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  return (
    <div
      ref={scrollRef}
      className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-hide px-5 sm:px-8"
      style={{ scrollbarWidth: "none" }}
    >
      {FILTER_OPTIONS.map(({ key, label }) => {
        const count = counts[key] ?? 0;
        const isActive = active === key;

        return (
          <button
            key={key}
            onClick={() => onChange(key)}
            className={cn(
              "flex-shrink-0 flex items-center gap-1.5 px-4 py-2 rounded-full text-[12px] font-medium transition-all duration-200 focus:outline-none",
              isActive
                ? "bg-primary text-background"
                : "bg-card/60 text-muted-foreground hover:text-foreground hover:bg-card border border-border/40"
            )}
          >
            {label}
            <span
              className={cn(
                "text-[10px] font-semibold tabular-nums",
                isActive ? "text-background/70" : "text-muted-foreground/50"
              )}
            >
              {count}
            </span>
          </button>
        );
      })}
    </div>
  );
}
