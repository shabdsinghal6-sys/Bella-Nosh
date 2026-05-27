import { motion } from "framer-motion";
import { BRAND } from "@/content/config";

interface SeoIntroSectionProps {
  headline: string;
  body: string;
  targetKeyword: string;
}

export function SeoIntroSection({ headline, body, targetKeyword }: SeoIntroSectionProps) {
  return (
    <section className="py-16 md:py-20">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-20 items-start">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-[11px] uppercase tracking-widest text-primary font-medium mb-4">
              {targetKeyword}
            </p>
            <h2 className="font-serif text-3xl md:text-4xl text-foreground leading-[1.2] tracking-tight">
              {headline}
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:pt-12"
          >
            <p className="text-muted-foreground text-base md:text-[17px] leading-relaxed">
              {body}
            </p>
            <div className="mt-8 pt-6 border-t border-border/30">
              <p className="text-[11px] uppercase tracking-widest text-muted-foreground/50 font-medium">
                {BRAND.name} · {BRAND.tagline}
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
