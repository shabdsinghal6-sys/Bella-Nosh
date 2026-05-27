import { motion } from "framer-motion";
import { ArrowRight, ExternalLink } from "lucide-react";
import type { SeoInternalLink } from "@/content/types";

interface SeoInternalLinksProps {
  links: SeoInternalLink[];
  heading?: string;
}

export function SeoInternalLinks({
  links,
  heading = "Explore Bella Nosh",
}: SeoInternalLinksProps) {
  return (
    <section className="py-16 md:py-20">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-10"
        >
          <p className="text-[11px] uppercase tracking-widest text-primary font-medium mb-3">
            Discover More
          </p>
          <h2 className="font-serif text-3xl md:text-4xl text-foreground tracking-tight">
            {heading}
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {links.map((link, i) => (
            <motion.a
              key={i}
              href={link.href}
              target={link.external ? "_blank" : undefined}
              rel={link.external ? "noopener noreferrer" : undefined}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: i * 0.07 }}
              className="group flex flex-col gap-3 p-5 rounded-xl border border-border/40 bg-card/30 hover:border-primary/30 hover:bg-card/50 transition-all duration-200"
            >
              <div className="flex items-start justify-between gap-2">
                <p className="text-sm font-medium text-foreground group-hover:text-primary transition-colors leading-snug">
                  {link.label}
                </p>
                {link.external ? (
                  <ExternalLink size={13} className="shrink-0 text-muted-foreground/50 mt-0.5" />
                ) : (
                  <ArrowRight size={13} className="shrink-0 text-muted-foreground/50 mt-0.5 group-hover:text-primary transition-colors group-hover:translate-x-0.5" />
                )}
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">
                {link.description}
              </p>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
