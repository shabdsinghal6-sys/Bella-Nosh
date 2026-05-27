import { motion } from "framer-motion";
import { Star, Users, PartyPopper, MapPin } from "lucide-react";
import { SOCIAL_PROOF_ITEMS } from "@/content/homepage";

function ProofIcon({ type }: { type: string }) {
  const cls = "shrink-0 opacity-60";
  if (type === "star") return <Star size={13} className={`${cls} text-primary fill-primary`} />;
  if (type === "users") return <Users size={13} className={`${cls} text-primary`} />;
  if (type === "party") return <PartyPopper size={13} className={`${cls} text-primary`} />;
  return <MapPin size={13} className={`${cls} text-primary`} />;
}

export function SocialProofBar() {
  return (
    <section
      id="social-proof"
      data-testid="section-social-proof"
      className="w-full border-y border-border/40 bg-card/50 backdrop-blur-sm py-5 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-4"
        >
          {SOCIAL_PROOF_ITEMS.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.07 }}
              data-testid={`proof-item-${i}`}
              className="flex flex-col items-center md:items-start gap-1 text-center md:text-left"
            >
              <div className="flex items-center gap-1.5">
                <ProofIcon type={item.icon} />
                <span className="text-xl md:text-2xl font-serif text-foreground">
                  {item.value}
                </span>
              </div>
              <span className="text-[11px] uppercase tracking-widest text-primary font-medium leading-none">
                {item.label}
              </span>
              <span className="text-[10px] text-muted-foreground/70 leading-tight">
                {item.sub}
              </span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
