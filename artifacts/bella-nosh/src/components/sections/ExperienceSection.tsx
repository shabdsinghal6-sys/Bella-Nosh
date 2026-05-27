import { motion } from "framer-motion";
import { ExperienceCategoryCard } from "@/components/experience/ExperienceCategoryCard";
import { BellaSectionHeader } from "@/components/bella/BellaSectionHeader";
import { EXPERIENCE_CATEGORIES } from "@/content/homepage";
import { scrollToSection } from "@/lib/scroll";

export function ExperienceSection() {
  return (
    <section
      id="experience"
      data-testid="section-experience"
      className="py-20 md:py-28 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8">

        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 md:mb-14"
        >
          <BellaSectionHeader
            eyebrow="The Vibe"
            headline={
              <>
                Every kind of night,
                <br />
                <em className="text-primary not-italic">elevated.</em>
              </>
            }
            headingClassName="max-w-md"
          />
          <p className="text-muted-foreground text-sm md:text-base leading-relaxed max-w-xs md:max-w-[260px] md:text-right">
            From intimate dates to loud celebrations — Bella Nosh is where Sonipat comes to feel alive.
          </p>
        </motion.div>

        {/*
          Bento-style grid:
          Mobile:  2 columns, featured card spans 2 cols
          Desktop: 3 columns, featured card spans 2 cols
        */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
          {EXPERIENCE_CATEGORIES.map((cat, index) => {
            const isFirst = index === 0;
            const isLast = index === EXPERIENCE_CATEGORIES.length - 1;
            return (
              <ExperienceCategoryCard
                key={cat.eyebrow}
                {...cat}
                index={index}
                featured={cat.featured}
                className={
                  isFirst ? "col-span-2 md:col-span-2" :
                  isLast  ? "col-span-2 md:col-span-1" :
                  undefined
                }
                onCta={() => scrollToSection(cat.ctaTarget)}
              />
            );
          })}
        </div>

        {/* Bottom trust note */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="text-center text-muted-foreground/60 text-xs uppercase tracking-widest mt-8 md:mt-10"
        >
          Murthal Road, Sonipat &nbsp;·&nbsp; Open daily 2 PM – 11:30 PM &nbsp;·&nbsp; Walk-ins welcome
        </motion.p>
      </div>
    </section>
  );
}
