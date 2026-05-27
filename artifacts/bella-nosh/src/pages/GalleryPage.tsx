import { useState, useMemo, useCallback } from "react";
import { motion } from "framer-motion";
import { HomeLayout } from "@/layouts/HomeLayout";
import { GalleryFilterTabs, FILTER_OPTIONS, type GalleryFilter } from "@/components/gallery/GalleryFilterTabs";
import { GalleryLightbox } from "@/components/gallery/GalleryLightbox";
import { GALLERY_TILES } from "@/content/gallery";
import type { GalleryTile } from "@/content/gallery";
import { cn } from "@/lib/utils";
import { Instagram } from "lucide-react";
import { BRAND } from "@/content/config";

// ── Masonry Grid ──────────────────────────────────────────────────────────────

function MasonryGrid({
  tiles,
  onTileClick,
}: {
  tiles: GalleryTile[];
  onTileClick: (index: number) => void;
}) {
  return (
    <div
      className="columns-2 sm:columns-3 lg:columns-4 gap-2 md:gap-3"
      role="list"
      aria-label="Bella Nosh photo gallery"
    >
      {tiles.map((tile, i) => (
        <motion.div
          key={tile.id}
          role="listitem"
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-5%" }}
          transition={{ duration: 0.45, delay: Math.min(i, 8) * 0.05 }}
          className="break-inside-avoid mb-2 md:mb-3 group relative overflow-hidden rounded-xl cursor-pointer"
          onClick={() => onTileClick(i)}
        >
          <img
            src={tile.src}
            alt={tile.alt}
            loading="lazy"
            decoding="async"
            className="w-full h-auto block transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          />

          {/* Hover overlay */}
          <div
            className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-all duration-300 flex flex-col justify-end p-3"
            style={{ background: "linear-gradient(to top, rgba(0,0,0,0.78) 0%, rgba(0,0,0,0.15) 55%, transparent 100%)" }}
          >
            {tile.caption && (
              <p className="text-white text-[12px] leading-snug font-medium line-clamp-2 mb-1">
                {tile.caption}
              </p>
            )}
            <span className="text-[9px] uppercase tracking-widest text-white/55 font-semibold capitalize">
              {tile.category}
            </span>
          </div>

          {/* Featured badge */}
          {tile.featured && (
            <div className="absolute top-2.5 left-2.5 z-10">
              <span className="text-[9px] uppercase tracking-widest font-bold text-background bg-primary px-2 py-0.5 rounded-full">
                Featured
              </span>
            </div>
          )}
        </motion.div>
      ))}
    </div>
  );
}

// ── Page ──────────────────────────────────────────────────────────────────────

export default function GalleryPage() {
  const [activeFilter, setActiveFilter] = useState<GalleryFilter>("all");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  /* Filtered tiles */
  const filteredTiles = useMemo(() => {
    if (activeFilter === "all") return GALLERY_TILES;
    return GALLERY_TILES.filter((t) => t.category === activeFilter);
  }, [activeFilter]);

  /* Category counts */
  const counts = useMemo(() => {
    const result: Partial<Record<GalleryFilter, number>> = { all: GALLERY_TILES.length };
    FILTER_OPTIONS.forEach(({ key }) => {
      if (key !== "all") {
        result[key] = GALLERY_TILES.filter((t) => t.category === key).length;
      }
    });
    return result;
  }, []);

  const handleFilterChange = useCallback((f: GalleryFilter) => {
    setActiveFilter(f);
    setLightboxIndex(null);
  }, []);

  const handleTileClick = useCallback((index: number) => {
    setLightboxIndex(index);
  }, []);

  const handleLightboxNavigate = useCallback((index: number) => {
    setLightboxIndex(index);
  }, []);

  const handleLightboxClose = useCallback(() => {
    setLightboxIndex(null);
  }, []);

  return (
    <HomeLayout>
      {/* ── Cinematic page header ── */}
      <div
        className="relative pt-32 pb-14 md:pt-40 md:pb-18 overflow-hidden"
        style={{
          background:
            "linear-gradient(to bottom, hsl(0,0%,4%) 0%, hsl(0,0%,7%) 60%, hsl(0,0%,5%) 100%)",
        }}
      >
        {/* Decorative pattern */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
            backgroundSize: "40px 40px",
          }}
        />

        <div className="relative max-w-7xl mx-auto px-5 sm:px-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65 }}
          >
            <p className="text-[11px] uppercase tracking-widest text-primary font-medium mb-4">
              Bella Nosh
            </p>
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl text-foreground leading-[1.1] tracking-tight mb-4">
              The Gallery
            </h1>
            <p className="text-muted-foreground text-base md:text-lg max-w-md leading-relaxed">
              Every table has a story. Every moment, worth framing.
            </p>
          </motion.div>

          {/* Total count */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-6 text-[12px] text-muted-foreground/50 uppercase tracking-widest"
          >
            {GALLERY_TILES.length} moments &amp; counting
          </motion.p>
        </div>
      </div>

      {/* ── Sticky filter bar ── */}
      <div className="sticky top-[57px] md:top-[65px] z-30 bg-background/90 backdrop-blur-md border-b border-border/30 py-3">
        <GalleryFilterTabs
          active={activeFilter}
          onChange={handleFilterChange}
          counts={counts}
        />
      </div>

      {/* ── Gallery grid ── */}
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-8 md:py-10">
        {filteredTiles.length > 0 ? (
          <MasonryGrid tiles={filteredTiles} onTileClick={handleTileClick} />
        ) : (
          <div className="flex flex-col items-center justify-center py-28 text-center">
            <p className="font-serif text-2xl text-muted-foreground/40 mb-2">No photos yet</p>
            <p className="text-sm text-muted-foreground/30">
              More coming soon — check back after the weekend.
            </p>
          </div>
        )}
      </div>

      {/* ── Instagram CTA footer strip ── */}
      <div
        className="border-t border-border/20 py-14 md:py-16"
        style={{ background: "hsl(0,0%,5%)" }}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <p className="font-serif text-xl md:text-2xl text-foreground mb-1">
              Want to be in the next gallery?
            </p>
            <p className="text-muted-foreground text-sm">
              Tag us and we'll feature your moments.
            </p>
          </div>
          <a
            href={`https://instagram.com/${BRAND.instagram}`}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              "flex items-center gap-2.5 px-5 py-3 rounded-full",
              "border border-white/15 text-foreground text-sm font-medium",
              "hover:bg-white/6 transition-colors duration-200",
              "flex-shrink-0"
            )}
          >
            <Instagram size={16} className="text-primary" />
            @{BRAND.instagram}
          </a>
        </div>
      </div>

      {/* ── Lightbox ── */}
      <GalleryLightbox
        items={filteredTiles}
        activeIndex={lightboxIndex}
        onClose={handleLightboxClose}
        onNavigate={handleLightboxNavigate}
      />
    </HomeLayout>
  );
}
