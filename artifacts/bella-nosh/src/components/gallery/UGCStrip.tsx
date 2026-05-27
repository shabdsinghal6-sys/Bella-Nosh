import { motion } from "framer-motion";
import { Instagram, Camera, Hash } from "lucide-react";
import { UGC_TAGS, SOCIAL } from "@/content/config";

interface UGCStripProps {
  instagramUrl?: string;
}

export function UGCStrip({ instagramUrl = SOCIAL.instagram }: UGCStripProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      data-testid="ugc-strip"
      className="relative rounded-2xl overflow-hidden mt-8 md:mt-10"
    >
      {/* Background */}
      <div
        className="absolute inset-0"
        style={{ background: "linear-gradient(135deg, hsl(0 0% 7%) 0%, hsl(20 15% 9%) 100%)" }}
        aria-hidden="true"
      />
      {/* Warm glow */}
      <div
        className="absolute inset-0 opacity-20 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 60% 80% at 80% 50%, hsl(38 60% 40% / 0.4) 0%, transparent 70%)",
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 p-7 md:p-10">

        {/* Left: CTA text */}
        <div className="flex flex-col gap-3 max-w-sm">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#f09433] via-[#e6683c] to-[#bc1888] flex items-center justify-center shrink-0">
              <Instagram size={15} className="text-white" aria-hidden="true" />
            </div>
            <span className="text-foreground font-medium text-sm">{SOCIAL.instagramHandle}</span>
          </div>

          <h3 className="font-serif text-2xl md:text-3xl text-foreground leading-snug">
            Your moment belongs
            <br />
            <em className="text-primary not-italic">on our feed.</em>
          </h3>

          <p className="text-muted-foreground text-sm leading-relaxed">
            Shot something beautiful at Bella Nosh? Tag us and you might be featured. Every celebration deserves an audience.
          </p>

          {/* Hashtags */}
          <div className="flex flex-wrap gap-2 mt-1">
            {UGC_TAGS.map((tag) => (
              <span
                key={tag}
                className="flex items-center gap-1 text-[10px] font-medium text-primary/80 bg-primary/8 border border-primary/15 px-2.5 py-1 rounded-full"
              >
                <Hash size={8} aria-hidden="true" />
                {tag.replace("#", "")}
              </span>
            ))}
          </div>
        </div>

        {/* Right: CTA block */}
        <div className="flex flex-col gap-4 shrink-0 w-full md:w-auto">
          {/* Stats */}
          <div className="grid grid-cols-2 gap-3">
            {[
              { value: "4.2K+", label: "Posts tagged" },
              { value: "Most",  label: "Tagged café in Sonipat" },
            ].map((stat, i) => (
              <div
                key={i}
                className="flex flex-col gap-0.5 bg-white/4 rounded-xl px-4 py-3 border border-white/6"
              >
                <span className="font-serif text-xl text-foreground">{stat.value}</span>
                <span className="text-[10px] uppercase tracking-widest text-muted-foreground leading-tight">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>

          {/* CTA buttons */}
          <div className="flex flex-col gap-2">
            <a
              href={instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="ugc-follow-instagram"
              className="flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl text-sm font-semibold text-white tracking-wide transition-all focus:outline-none"
              style={{
                background:
                  "linear-gradient(135deg, #f09433 0%, #e6683c 25%, #dc2743 50%, #cc2366 75%, #bc1888 100%)",
              }}
            >
              <Instagram size={15} aria-hidden="true" />
              Follow {SOCIAL.instagramHandle}
            </a>

            <a
              href={`https://instagram.com/explore/tags/BellaNosh`}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="ugc-view-hashtag"
              className="flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-sm font-medium text-muted-foreground border border-border/40 hover:border-primary/30 hover:text-foreground transition-colors focus:outline-none"
            >
              <Camera size={14} aria-hidden="true" />
              See {SOCIAL.instagramHashtag} posts
            </a>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
