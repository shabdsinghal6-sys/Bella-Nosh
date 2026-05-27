import { motion } from "framer-motion";
import { Flame } from "lucide-react";
import { MENU_HERO } from "@/content/homepage";

interface MenuFeaturedHeroProps {
  onCtaClick?: () => void;
}

export function MenuFeaturedHero({ onCtaClick }: MenuFeaturedHeroProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.65, ease: "easeOut" }}
      data-testid="menu-featured-hero"
      className="relative rounded-2xl overflow-hidden mb-10 md:mb-14"
      style={{ minHeight: "320px" }}
    >
      {/* Hero image */}
      <img
        src={MENU_HERO.image}
        alt={MENU_HERO.imageAlt}
        loading="lazy"
        decoding="async"
        className="absolute inset-0 w-full h-full object-cover"
        aria-hidden="true"
      />

      {/* Cinematic overlay layers */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to right, hsl(0 0% 4% / 0.88) 0%, hsl(0 0% 4% / 0.50) 55%, hsl(0 0% 4% / 0.10) 100%)",
        }}
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 opacity-30"
        style={{
          background:
            "radial-gradient(ellipse 70% 80% at 0% 100%, hsl(30 50% 20% / 0.6) 0%, transparent 60%)",
        }}
        aria-hidden="true"
      />

      {/* Content */}
      <div className="relative z-10 flex flex-col justify-end h-full min-h-[320px] p-6 md:p-10 max-w-lg">
        {/* Eyebrow */}
        <div className="flex items-center gap-2 mb-3">
          <span className="flex items-center gap-1.5 text-[10px] uppercase tracking-widest font-medium text-orange-400 bg-orange-500/15 border border-orange-500/25 px-2.5 py-1 rounded-full backdrop-blur-sm">
            <Flame size={10} className="fill-orange-400" aria-hidden="true" />
            {MENU_HERO.badge}
          </span>
        </div>

        {/* Headline */}
        <h3 className="font-serif text-3xl md:text-4xl lg:text-5xl text-foreground leading-tight mb-3">
          {MENU_HERO.headline}
          <br />
          <em className="text-primary not-italic">{MENU_HERO.headlineAccent}</em>
        </h3>

        {/* Description */}
        <p className="text-white/60 text-sm md:text-base leading-relaxed mb-5 max-w-sm">
          {MENU_HERO.description}
        </p>

        {/* CTA */}
        <button
          onClick={onCtaClick}
          data-testid="menu-hero-cta"
          className="flex items-center gap-2 text-primary text-sm font-medium uppercase tracking-wider group focus:outline-none self-start"
        >
          {MENU_HERO.cta}
          <span className="transition-transform duration-200 group-hover:translate-x-1">→</span>
        </button>
      </div>
    </motion.div>
  );
}
