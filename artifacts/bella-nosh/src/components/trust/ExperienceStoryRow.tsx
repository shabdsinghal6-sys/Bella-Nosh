import { motion } from "framer-motion";
import type { ExperienceTile } from "./trustData";

interface ExperienceStoryRowProps {
  tiles: ExperienceTile[];
}

export function ExperienceStoryRow({ tiles }: ExperienceStoryRowProps) {
  return (
    <div className="mt-10 md:mt-14" data-testid="experience-story-row">
      <p className="text-[10px] uppercase tracking-widest text-muted-foreground font-medium mb-4">
        Every Experience, Remembered
      </p>

      {/* Horizontal scroll on all sizes, fits on desktop naturally */}
      <div
        className="flex gap-3 overflow-x-auto pb-1"
        style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        role="list"
        aria-label="Experience types at Bella Nosh"
      >
        {tiles.map((tile, i) => (
          <motion.div
            key={tile.id}
            role="listitem"
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-3%" }}
            transition={{ duration: 0.45, delay: i * 0.07 }}
            data-testid={`story-tile-${tile.id}`}
            className="group relative flex-shrink-0 rounded-2xl overflow-hidden cursor-pointer"
            style={{ width: "220px", height: "290px" }}
          >
            {/* Image */}
            <img
              src={tile.image}
              alt={tile.alt}
              loading="lazy"
              decoding="async"
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              aria-hidden="true"
            />

            {/* Gradient */}
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(to top, hsl(0 0% 4% / 0.92) 0%, hsl(0 0% 4% / 0.20) 55%, transparent 100%)",
              }}
              aria-hidden="true"
            />

            {/* Emotion badge — top */}
            <div className="absolute top-3.5 left-3.5 z-10">
              <span className="text-[9px] font-semibold uppercase tracking-widest text-primary/90 bg-black/40 backdrop-blur-sm px-2.5 py-1 rounded-full border border-primary/20">
                {tile.emotion}
              </span>
            </div>

            {/* Content — bottom */}
            <div className="absolute bottom-0 left-0 right-0 p-4 z-10">
              <p className="font-serif text-[15px] text-white leading-snug">
                {tile.label}
              </p>
              <p className="text-[11px] text-white/55 mt-0.5 leading-tight">
                {tile.sublabel}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
