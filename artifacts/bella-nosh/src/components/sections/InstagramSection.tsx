import { motion } from "framer-motion";
import { Instagram, TrendingUp } from "lucide-react";
import { ReelCard } from "@/components/gallery/ReelCard";
import { GalleryMosaicGrid } from "@/components/gallery/GalleryMosaicGrid";
import { UGCStrip } from "@/components/gallery/UGCStrip";
import { REELS, GALLERY_TILES } from "@/components/gallery/galleryData";
import { INSTAGRAM_SOCIAL_CUES } from "@/content/homepage";
import { SOCIAL } from "@/content/config";

export function InstagramSection() {
  return (
    <section
      id="gallery"
      data-testid="section-instagram"
      className="py-20 md:py-28 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8">

        {/* ── Section header ─────────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-10 md:mb-14"
        >
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-6 h-6 rounded-md bg-gradient-to-br from-[#f09433] via-[#e6683c] to-[#bc1888] flex items-center justify-center">
                <Instagram size={13} className="text-white" aria-hidden="true" />
              </div>
              <a
                href={SOCIAL.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary text-[11px] font-medium uppercase tracking-widest hover:text-primary/80 transition-colors"
              >
                {SOCIAL.instagramHandle}
              </a>
            </div>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif leading-tight max-w-md">
              The feed
              <br />
              <em className="text-primary not-italic">speaks for itself.</em>
            </h2>
          </div>

          {/* Social proof cues */}
          <div className="flex gap-5 md:gap-8 shrink-0">
            {INSTAGRAM_SOCIAL_CUES.map((cue, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="flex flex-col items-center md:items-end gap-0.5"
              >
                <div className="flex items-center gap-1.5">
                  {i === 2 && (
                    <TrendingUp size={11} className="text-primary shrink-0" aria-hidden="true" />
                  )}
                  <span className="font-serif text-lg md:text-xl text-foreground">
                    {cue.value}
                  </span>
                </div>
                <span className="text-[10px] uppercase tracking-widest text-muted-foreground leading-tight text-center md:text-right max-w-[100px]">
                  {cue.label}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* ── Reels row ──────────────────────────────────────────────── */}
        <div className="mb-10 md:mb-12">
          <div className="flex items-center justify-between mb-4">
            <p className="text-muted-foreground text-xs uppercase tracking-widest font-medium">
              Latest Reels
            </p>
            <a
              href={SOCIAL.instagram}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="instagram-reels-link"
              className="text-primary text-[11px] font-medium hover:text-primary/80 transition-colors focus:outline-none"
            >
              View all →
            </a>
          </div>

          <div
            className="flex gap-3 overflow-x-auto pb-2 md:grid md:grid-cols-4 md:overflow-visible"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            {REELS.map((reel, i) => (
              <ReelCard key={reel.id} reel={reel} index={i} />
            ))}
          </div>
        </div>

        {/* ── Mosaic gallery ──────────────────────────────────────────── */}
        <div className="mb-2">
          <div className="flex items-center justify-between mb-4">
            <p className="text-muted-foreground text-xs uppercase tracking-widest font-medium">
              The Moments
            </p>
            <a
              href={SOCIAL.instagram}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="instagram-gallery-link"
              className="text-primary text-[11px] font-medium hover:text-primary/80 transition-colors focus:outline-none"
            >
              Follow for more →
            </a>
          </div>
          <GalleryMosaicGrid tiles={GALLERY_TILES} />
        </div>

        {/* ── UGC / Community CTA strip ──────────────────────────────── */}
        <UGCStrip instagramUrl={SOCIAL.instagram} />

      </div>
    </section>
  );
}
