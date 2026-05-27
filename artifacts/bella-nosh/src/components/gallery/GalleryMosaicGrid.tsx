import { motion } from "framer-motion";
import { Heart, Instagram } from "lucide-react";
import { cn } from "@/lib/utils";
import type { GalleryTile } from "./galleryData";

interface GalleryMosaicGridProps {
  tiles: GalleryTile[];
  /** Called with tile index when a tile is clicked — used to open lightbox */
  onTileClick?: (index: number) => void;
}

const SPAN_CLASSES: Record<GalleryTile["span"], string> = {
  large: "col-span-2 row-span-2",
  tall:  "col-span-1 row-span-2",
  wide:  "col-span-2 row-span-1",
  small: "col-span-1 row-span-1",
};

export function GalleryMosaicGrid({ tiles, onTileClick }: GalleryMosaicGridProps) {
  return (
    <div
      className="grid grid-cols-3 md:grid-cols-4 auto-rows-[140px] md:auto-rows-[180px] gap-2 md:gap-2.5"
      role="list"
      aria-label="Bella Nosh gallery"
    >
      {tiles.map((tile, i) => (
        <motion.div
          key={tile.id}
          role="listitem"
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-3%" }}
          transition={{ duration: 0.5, delay: i * 0.06, ease: "easeOut" }}
          data-testid={`gallery-tile-${tile.id}`}
          className={cn(
            "group relative overflow-hidden rounded-xl",
            onTileClick ? "cursor-pointer" : "cursor-default",
            SPAN_CLASSES[tile.span]
          )}
          onClick={() => onTileClick?.(i)}
        >
          {/* Image */}
          <img
            src={tile.src}
            alt={tile.alt}
            loading="lazy"
            decoding="async"
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
            aria-hidden="true"
          />

          {/* Default subtle gradient */}
          <div
            className="absolute inset-0 opacity-30 transition-opacity duration-300 group-hover:opacity-0"
            style={{
              background:
                "linear-gradient(to top, hsl(0 0% 4% / 0.5) 0%, transparent 60%)",
            }}
            aria-hidden="true"
          />

          {/* Hover overlay */}
          <div
            className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center gap-2"
            style={{ background: "hsl(0 0% 4% / 0.55)" }}
          >
            <div className="flex items-center gap-2 text-white">
              <Heart
                size={18}
                className="fill-primary text-primary"
                aria-hidden="true"
              />
              <Instagram size={18} className="text-white/80" aria-hidden="true" />
            </div>
            <span className="text-white/80 text-[10px] uppercase tracking-widest font-medium">
              Tag @bella.nosh
            </span>
          </div>

          {/* Category badge — visible on large tiles */}
          {(tile.span === "large" || tile.span === "wide") && (
            <div className="absolute bottom-3 left-3 z-10">
              <span className="text-[9px] uppercase tracking-widest font-semibold text-white/70 bg-black/40 backdrop-blur-sm px-2 py-0.5 rounded-full capitalize">
                {tile.category}
              </span>
            </div>
          )}
        </motion.div>
      ))}
    </div>
  );
}
