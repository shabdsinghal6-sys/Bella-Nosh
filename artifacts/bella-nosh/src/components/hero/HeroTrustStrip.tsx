import { motion } from "framer-motion";
import { Users, Clock } from "lucide-react";
import { HERO_TRUST_SIGNALS } from "@/content/homepage";
import { RATING } from "@/content/config";

const ICON_MAP = { users: Users, clock: Clock } as const;

export function HeroTrustStrip() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 1.1, ease: "easeOut" }}
      className="flex flex-wrap items-center gap-x-5 gap-y-3 pt-5 border-t border-white/10"
      aria-label="Social proof"
    >
      {HERO_TRUST_SIGNALS.map((signal, i) => {
        const Icon = ICON_MAP[signal.iconType];
        return (
          <div key={i} className="flex items-center gap-2" data-testid={`hero-trust-${i}`}>
            <Icon
              size={13}
              className={i === 0 ? "text-primary" : "text-white/40"}
              aria-hidden="true"
            />
            <span className="text-white font-medium text-[13px]">{signal.value}</span>
            <span className="text-white/45 text-[12px]">{signal.label}</span>
          </div>
        );
      })}

      <div className="flex items-center gap-1.5" data-testid="hero-location">
        <span className="text-white/30 text-[11px] uppercase tracking-widest">Also on</span>
        {RATING.alsoOn.map((name, i, arr) => (
          <span key={i} className="text-white/55 text-[12px] font-medium">
            {name}{i < arr.length - 1 ? " ·" : ""}
          </span>
        ))}
      </div>
    </motion.div>
  );
}
