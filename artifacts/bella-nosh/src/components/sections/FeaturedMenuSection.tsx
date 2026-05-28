import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { MenuFeaturedHero } from "@/components/menu/MenuFeaturedHero";
import { MenuCategoryTabs } from "@/components/menu/MenuCategoryTabs";
import { MenuFoodCard } from "@/components/menu/MenuFoodCard";
import { MENU_ITEMS, MENU_CATEGORIES, type MenuCategory } from "@/components/menu/menuData";
import { BellaButton } from "@/components/bella/BellaButton";
import { BellaSectionHeader } from "@/components/bella/BellaSectionHeader";
import { scrollToSection } from "@/lib/scroll";
import { WA_PRESETS, buildPresetUrl, trackWAClick } from "@/components/whatsapp/whatsappPresets";

export function FeaturedMenuSection() {
  const [activeCategory, setActiveCategory] = useState<MenuCategory>("Appetizers");

  const filteredItems = useMemo(
    () => MENU_ITEMS.filter((item) => item.category === activeCategory),
    [activeCategory]
  );

  return (
    <section
      id="menu"
      data-testid="section-menu"
      className="py-20 md:py-28 bg-card/20"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8">

        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 md:mb-12"
        >
          <BellaSectionHeader
            eyebrow="The Menu"
            headline={
              <>
                Food worth
                <br />
                <em className="text-primary not-italic">coming back for.</em>
              </>
            }
          />

          <BellaButton
            variant="ghost"
            className="self-start sm:self-auto shrink-0"
            data-testid="menu-view-all"
          >
            Full Menu →
          </BellaButton>
        </motion.div>

        {/* Featured hero image strip */}
        <MenuFeaturedHero
          onCtaClick={() => scrollToSection("menu")}
        />

        {/* Sticky-ish category tab strip */}
        <div className="mb-7 md:mb-9">
          <MenuCategoryTabs
            categories={MENU_CATEGORIES}
            active={activeCategory}
            onChange={setActiveCategory}
          />
        </div>

        {/* Food cards grid */}
        <div
          key={activeCategory}
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4"
        >
          {filteredItems.map((item, i) => (
            <MenuFoodCard key={item.id} item={item} index={i} />
          ))}
        </div>

        {/* Bottom conversion note */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-10 md:mt-12 flex flex-col sm:flex-row items-center justify-between gap-4 px-5 py-4 rounded-xl border border-border/30 bg-card/30"
        >
          <p className="text-sm text-muted-foreground text-center sm:text-left">
            All items freshly prepared in-house. &nbsp;
            <span className="text-foreground font-medium">
              Customisations available.
            </span>
          </p>
          <div className="flex items-center gap-4 shrink-0">
            <span className="flex items-center gap-1.5 text-[10px] text-green-400 uppercase tracking-widest font-medium">
              <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
              Kitchen Open
            </span>
            <a
              href={buildPresetUrl(WA_PRESETS.find(p => p.id === "reserve")!)}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="menu-whatsapp-order"
              onClick={() => trackWAClick("menu-section-reserve")}
              className="text-[11px] uppercase tracking-widest font-medium text-primary hover:text-primary/80 transition-colors focus:outline-none whitespace-nowrap inline-link"
            >
              Reserve via WhatsApp →
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
