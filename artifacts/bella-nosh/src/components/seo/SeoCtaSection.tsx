import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/bella/BellaButton";
import { CONTACT, LOCATION, HOURS_FULL, RATING } from "@/content/config";

interface SeoCtaSectionProps {
  ctaWhatsAppMsg?: string;
}

const DEFAULT_MSG =
  "Hi Bella Nosh! I found you online and would love to make a reservation. Can you help?";

export function SeoCtaSection({ ctaWhatsAppMsg }: SeoCtaSectionProps) {
  const msg = ctaWhatsAppMsg ?? DEFAULT_MSG;
  const waUrl = `${CONTACT.whatsAppUrl}?text=${encodeURIComponent(msg)}`;

  return (
    <section className="py-20 md:py-28 overflow-hidden">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65 }}
          className="relative rounded-2xl overflow-hidden bg-card/40 border border-border/40 px-8 md:px-14 py-14 md:py-20 text-center"
        >
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary/3 pointer-events-none"
          />

          <p className="text-[11px] uppercase tracking-widest text-primary font-medium mb-5">
            {RATING.displayScore}★ on Google · {RATING.reviewCount} Reviews
          </p>

          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-foreground leading-[1.15] tracking-tight mb-5 max-w-xl mx-auto">
            Ready to experience Bella Nosh?
          </h2>

          <p className="text-muted-foreground text-base md:text-lg leading-relaxed mb-10 max-w-lg mx-auto">
            Reserve your table or send us a WhatsApp — we respond in under 2 hours and make sure
            your visit is exactly what you had in mind.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10">
            <a
              href="/#reservation"
              className={cn(buttonVariants({ variant: "default" }), "min-w-[180px]")}
            >
              Reserve a Table
            </a>
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(buttonVariants({ variant: "secondary" }), "min-w-[180px]")}
            >
              WhatsApp Us
            </a>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 text-[11px] uppercase tracking-widest text-muted-foreground/60 font-medium">
            <span>{HOURS_FULL}</span>
            <span className="hidden sm:block text-border">·</span>
            <a
              href={LOCATION.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-primary transition-colors"
            >
              {LOCATION.shortAddress} →
            </a>
            <span className="hidden sm:block text-border">·</span>
            <a href={CONTACT.phoneUrl} className="hover:text-primary transition-colors">
              {CONTACT.phone}
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
