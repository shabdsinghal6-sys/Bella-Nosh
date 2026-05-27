import { motion } from "framer-motion";
import { Play, Heart, Eye } from "lucide-react";
import { cn } from "@/lib/utils";
import type { ReelItem } from "./galleryData";

interface ReelCardProps {
  reel: ReelItem;
  index: number;
}

export function ReelCard({ reel, index }: ReelCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-4%" }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: "easeOut" }}
      data-testid={`reel-card-${reel.id}`}
      className={cn(
        "group relative flex-shrink-0 rounded-2xl overflow-hidden cursor-pointer",
        "w-[160px] sm:w-[180px] md:w-auto",
        // 9:16 aspect ratio — reel native
        "aspect-[9/16]"
      )}
    >
      {/* Thumbnail */}
      <img
        src={reel.thumbnail}
        alt={reel.alt}
        loading="lazy"
        decoding="async"
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        aria-hidden="true"
      />

      {/* Gradient layers */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to top, hsl(0 0% 4% / 0.94) 0%, hsl(0 0% 4% / 0.30) 50%, hsl(0 0% 4% / 0.10) 100%)",
        }}
        aria-hidden="true"
      />
      {/* Top vignette for stats readability */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to bottom, hsl(0 0% 4% / 0.55) 0%, transparent 35%)",
        }}
        aria-hidden="true"
      />

      {/* Top: stats */}
      <div className="absolute top-3 left-3 right-3 flex items-center justify-between z-10">
        <span className="text-[10px] uppercase tracking-widest font-semibold text-white/80 bg-black/30 backdrop-blur-sm px-2 py-0.5 rounded-full">
          Reels
        </span>
        <div className="flex items-center gap-1 text-white/70">
          <Eye size={10} aria-hidden="true" />
          <span className="text-[10px] font-medium">{reel.views}</span>
        </div>
      </div>

      {/* Centre: play button */}
      <div className="absolute inset-0 flex items-center justify-center z-10">
        <div className="w-11 h-11 rounded-full bg-white/15 backdrop-blur-sm border border-white/25 flex items-center justify-center transition-all duration-200 group-hover:bg-white/25 group-hover:scale-110">
          <Play size={16} className="text-white fill-white ml-0.5" aria-hidden="true" />
        </div>
      </div>

      {/* Bottom: caption + likes + tag */}
      <div className="absolute bottom-0 left-0 right-0 p-3.5 z-10 flex flex-col gap-1.5">
        <p className="text-white text-[12px] leading-snug font-medium line-clamp-2">
          {reel.caption}
        </p>
        <div className="flex items-center justify-between">
          <span className="text-primary text-[10px] font-medium tracking-wide">
            {reel.tag}
          </span>
          <div className="flex items-center gap-1 text-white/60">
            <Heart size={10} aria-hidden="true" />
            <span className="text-[10px]">{reel.likes}</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
