import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { RATING, LOCATION } from "@/content/config";

export function HeroEyebrow() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.15, ease: "easeOut" }}
      className="flex items-center gap-3 mb-6 md:mb-7"
    >
      <div className="flex items-center gap-1.5 bg-white/8 backdrop-blur-md border border-white/12 rounded-full px-3.5 py-1.5">
        <Star size={11} className="text-primary fill-primary shrink-0" aria-hidden="true" />
        <span className="text-white/90 text-[11px] font-medium tracking-wide">
          {RATING.displayScore} on {RATING.platform}
        </span>
      </div>

      <div className="w-px h-3.5 bg-white/20" aria-hidden="true" />

      <span className="text-white/50 text-[11px] uppercase tracking-[0.18em] font-medium">
        {LOCATION.city}, {LOCATION.state}
      </span>
    </motion.div>
  );
}
