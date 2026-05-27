import { useState } from "react";
import { motion } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import type { SeoFaq } from "@/content/types";

interface SeoFaqSectionProps {
  faqs: SeoFaq[];
  targetKeyword?: string;
}

export function SeoFaqSection({ faqs, targetKeyword }: SeoFaqSectionProps) {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="py-16 md:py-20 bg-card/20 border-y border-border/30">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-16">

          <motion.div
            initial={{ opacity: 0, x: -12 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-[11px] uppercase tracking-widest text-primary font-medium mb-4">
              FAQ
            </p>
            <h2 className="font-serif text-3xl md:text-4xl text-foreground leading-[1.2] tracking-tight">
              Common questions answered.
            </h2>
            {targetKeyword && (
              <p className="text-muted-foreground text-sm mt-4 leading-relaxed">
                Everything you want to know before visiting Bella Nosh for {targetKeyword.toLowerCase()}.
              </p>
            )}
          </motion.div>

          <div className="lg:col-span-2 flex flex-col divide-y divide-border/30">
            {faqs.map((faq, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.06 }}
              >
                <button
                  onClick={() => setOpen(open === i ? null : i)}
                  aria-expanded={open === i}
                  className="w-full flex items-start justify-between gap-4 py-5 text-left group focus:outline-none"
                >
                  <span className="text-sm md:text-base font-medium text-foreground group-hover:text-primary transition-colors leading-snug">
                    {faq.question}
                  </span>
                  <span className="shrink-0 mt-0.5 text-primary">
                    {open === i ? <Minus size={16} /> : <Plus size={16} />}
                  </span>
                </button>

                {open === i && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3 }}
                    className="pb-5"
                  >
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {faq.answer}
                    </p>
                  </motion.div>
                )}
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
