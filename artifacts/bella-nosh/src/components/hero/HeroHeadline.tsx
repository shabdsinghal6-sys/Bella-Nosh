import { motion } from "framer-motion";
import { HERO } from "@/content/homepage";

export function HeroHeadline() {
  return (
    <div className="flex flex-col gap-4 md:gap-5">
      <motion.h1
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.75, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
        className="font-serif text-white leading-[1.02] tracking-tight"
        style={{
          fontSize: "clamp(2.6rem, 7vw, 5.5rem)",
          textShadow: "0 2px 40px rgba(0,0,0,0.45)",
        }}
      >
        {HERO.headline}
        <br />
        <em className="not-italic" style={{ color: "hsl(var(--primary))" }}>
          {HERO.headlineAccent}
        </em>
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.44, ease: "easeOut" }}
        className="text-white/68 font-light leading-relaxed max-w-md"
        style={{ fontSize: "clamp(0.95rem, 2.2vw, 1.125rem)" }}
      >
        {HERO.subheadline}
      </motion.p>
    </div>
  );
}
