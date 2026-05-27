import { useRef } from "react";
import { cn } from "@/lib/utils";
import type { MenuCategory } from "./menuData";

interface MenuCategoryTabsProps {
  categories: MenuCategory[];
  active: MenuCategory;
  onChange: (category: MenuCategory) => void;
}

const CATEGORY_EMOJI: Record<MenuCategory, string> = {
  Starters: "🍟",
  Mains: "🍔",
  Pizza: "🍕",
  Mocktails: "🧋",
  Desserts: "🍫",
  Beverages: "☕",
};

export function MenuCategoryTabs({
  categories,
  active,
  onChange,
}: MenuCategoryTabsProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  const handleClick = (category: MenuCategory) => {
    onChange(category);
    // Auto-scroll active tab into view on mobile
    const el = scrollRef.current?.querySelector(
      `[data-category="${category}"]`
    ) as HTMLElement | null;
    el?.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
  };

  return (
    <div
      ref={scrollRef}
      role="tablist"
      aria-label="Menu categories"
      className="flex gap-2 overflow-x-auto py-1"
      style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
    >
      {categories.map((cat) => {
        const isActive = cat === active;
        return (
          <button
            key={cat}
            role="tab"
            aria-selected={isActive}
            data-category={cat}
            data-testid={`menu-tab-${cat.toLowerCase()}`}
            onClick={() => handleClick(cat)}
            className={cn(
              "flex items-center gap-1.5 shrink-0 px-4 py-2.5 rounded-full text-sm font-medium",
              "transition-all duration-200 focus:outline-none border",
              "min-h-[42px]", // thumb-friendly height
              isActive
                ? "bg-primary text-primary-foreground border-primary shadow-sm shadow-primary/20"
                : "bg-card/60 text-muted-foreground border-border/40 hover:border-primary/30 hover:text-foreground"
            )}
          >
            <span aria-hidden="true">{CATEGORY_EMOJI[cat]}</span>
            {cat}
          </button>
        );
      })}
    </div>
  );
}
