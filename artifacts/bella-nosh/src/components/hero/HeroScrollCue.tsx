import { motion } from "framer-motion";

export function HeroScrollCue() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8, delay: 1.5 }}
      className="absolute bottom-7 right-6 md:right-10 flex flex-col items-center gap-2 pointer-events-none"
      aria-hidden="true"
    >
      <div className="flex flex-col items-center gap-1.5">
        <motion.div
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="w-px h-10 bg-gradient-to-b from-primary/50 to-transparent origin-top"
        />
        <span
          className="text-white/30 text-[9px] uppercase tracking-[0.25em] font-medium"
          style={{ writingMode: "vertical-rl" }}
        >
          Scroll
        </span>
      </div>
    </motion.div>
  );
}
