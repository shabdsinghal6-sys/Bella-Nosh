import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/bella/BellaButton";
import {
  NIGHT_AMBIENCE_HEADLINE,
  NIGHT_AMBIENCE_ACCENT,
  NIGHT_AMBIENCE_BODY,
  NIGHT_AMBIENCE_STATS,
  NIGHT_AMBIENCE_SCENES,
} from "@/content/media";
import { CONTACT } from "@/content/config";

const RESERVE_URL = `${CONTACT.whatsAppUrl}?text=${encodeURIComponent(
  "Hi Bella Nosh! I'd love to book an evening at the lounge. Can you share availability?"
)}`;

// ── Featured large image with parallax ───────────────────────────────────────

function FeaturedScene() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["5%", "-5%"]);

  const featured = NIGHT_AMBIENCE_SCENES[0];

  return (
    <div ref={ref} className="relative overflow-hidden rounded-2xl" style={{ minHeight: "480px" }}>
      <motion.div className="absolute inset-0 scale-110" style={{ y }}>
        <img
          src={featured.src}
          alt={featured.alt}
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to top, hsl(0,0%,4%) 0%, hsl(0,0%,4%,0.5) 40%, transparent 70%)",
          }}
        />
      </motion.div>

      {/* Overlay text */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7, delay: 0.15 }}
        className="absolute bottom-0 left-0 right-0 z-10 p-8 md:p-10"
      >
        <p className="text-[11px] uppercase tracking-widest text-primary/80 font-medium mb-2">
          {featured.caption}
        </p>
        <p className="font-serif text-2xl md:text-3xl text-white leading-snug max-w-sm">
          The crowd. The energy. The night.
        </p>
      </motion.div>
    </div>
  );
}

// ── Atmosphere grid ───────────────────────────────────────────────────────────

function AmbienceGrid() {
  const tiles = NIGHT_AMBIENCE_SCENES.slice(1);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 md:gap-4">
      {tiles.map((scene, i) => (
        <motion.div
          key={scene.id}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, delay: i * 0.1 }}
          className="relative overflow-hidden rounded-xl group"
          style={{ aspectRatio: "4/5" }}
        >
          <img
            src={scene.src}
            alt={scene.alt}
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div
            className="absolute inset-0 bg-black/30 group-hover:bg-black/20 transition-colors duration-500"
          />
          <div className="absolute bottom-0 inset-x-0 p-4">
            <p className="text-[10px] uppercase tracking-widest text-white/70 font-medium">
              {scene.caption}
            </p>
          </div>
        </motion.div>
      ))}
    </div>
  );
}

// ── Stats bar ─────────────────────────────────────────────────────────────────

function NightStats() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.55 }}
      className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-y lg:divide-y-0 divide-white/10 border border-white/10 rounded-xl overflow-hidden"
    >
      {NIGHT_AMBIENCE_STATS.map((stat) => (
        <div key={stat.label} className="flex flex-col gap-1 px-6 py-5 md:py-6">
          <p className="font-serif text-2xl md:text-3xl text-foreground">{stat.value}</p>
          <p className="text-[11px] uppercase tracking-widest text-muted-foreground/70 font-medium">
            {stat.label}
          </p>
        </div>
      ))}
    </motion.div>
  );
}

// ── Section ───────────────────────────────────────────────────────────────────

export function NightAmbienceSection() {
  return (
    <section
      id="night-ambience"
      data-testid="section-night-ambience"
      className="py-20 md:py-28 overflow-hidden"
      style={{ background: "hsl(0,0%,5%)" }}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8">

        {/* Headline */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-12 md:mb-16"
        >
          <p className="text-[11px] uppercase tracking-widest text-primary font-medium mb-5">
            After Dark
          </p>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-foreground leading-[1.1] tracking-tight mb-6">
            {NIGHT_AMBIENCE_HEADLINE}
            <br />
            <span className="text-primary italic">{NIGHT_AMBIENCE_ACCENT}</span>
          </h2>
          <p className="text-muted-foreground text-base md:text-lg leading-relaxed max-w-xl">
            {NIGHT_AMBIENCE_BODY}
          </p>
        </motion.div>

        {/* Featured image */}
        <div className="mb-4 md:mb-5">
          <FeaturedScene />
        </div>

        {/* Atmosphere grid */}
        <div className="mb-10 md:mb-12">
          <AmbienceGrid />
        </div>

        {/* Stats */}
        <div className="mb-12 md:mb-14">
          <NightStats />
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
          className="flex flex-col sm:flex-row items-start sm:items-center gap-5"
        >
          <a
            href="/#reservation"
            className={cn(buttonVariants({ variant: "default" }), "min-w-[180px]")}
          >
            Secure Your Evening
          </a>
          <a
            href={RESERVE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(buttonVariants({ variant: "ghost" }), "text-muted-foreground hover:text-foreground")}
          >
            WhatsApp for a private table →
          </a>
        </motion.div>

      </div>
    </section>
  );
}
