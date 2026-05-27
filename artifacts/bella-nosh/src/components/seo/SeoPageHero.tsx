import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/bella/BellaButton";
import type { SeoHeroContent } from "@/content/types";
import { CONTACT } from "@/content/config";

interface SeoPageHeroProps {
  hero: SeoHeroContent;
}

export function SeoPageHero({ hero }: SeoPageHeroProps) {
  const whatsAppUrl = hero.ctaWhatsAppMsg
    ? `${CONTACT.whatsAppUrl}?text=${encodeURIComponent(hero.ctaWhatsAppMsg)}`
    : CONTACT.whatsAppUrl;

  return (
    <section
      className="relative flex items-end overflow-hidden"
      style={{ minHeight: "65vh" }}
      aria-label={hero.imageAlt}
    >
      <div className="absolute inset-0">
        <img
          src={hero.image}
          alt={hero.imageAlt}
          className="w-full h-full object-cover"
          loading="eager"
          decoding="async"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/55 to-background/10" />
      </div>

      <div className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-8 pb-14 md:pb-20 pt-28 md:pt-32">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 0.61, 0.36, 1] }}
          className="max-w-2xl"
        >
          <p className="text-[11px] uppercase tracking-widest text-primary font-medium mb-5">
            {hero.eyebrow}
          </p>

          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl text-foreground leading-[1.1] tracking-tight mb-5">
            {hero.headline}
            {hero.headlineAccent && (
              <>
                {" "}
                <span className="text-primary italic">{hero.headlineAccent}</span>
              </>
            )}
          </h1>

          <p className="text-muted-foreground text-base md:text-lg leading-relaxed mb-9 max-w-lg">
            {hero.subheadline}
          </p>

          <div className="flex flex-wrap gap-3">
            <a
              href="/#reservation"
              className={cn(buttonVariants({ variant: "default" }), "min-w-[160px]")}
            >
              {hero.ctaLabel}
            </a>
            <a
              href={whatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(buttonVariants({ variant: "outline" }), "min-w-[140px]")}
            >
              WhatsApp Us
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
