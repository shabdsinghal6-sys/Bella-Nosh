import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/bella/BellaButton";
import { PROPERTY_TOUR_SCENES, type TourScene } from "@/content/media";

// ── Single scene panel ────────────────────────────────────────────────────────

function TourScenePanel({ scene, index }: { scene: TourScene; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const isEven = index % 2 === 0;

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], ["4%", "-4%"]);

  return (
    <div
      ref={ref}
      className={cn(
        "grid grid-cols-1 lg:grid-cols-2 gap-0 min-h-[520px] md:min-h-[600px]",
        isEven ? "" : "lg:[&>*:first-child]:order-2"
      )}
    >
      {/* Image panel */}
      <div className="relative overflow-hidden bg-card/40 min-h-[320px] lg:min-h-0">
        <motion.div className="absolute inset-0 scale-110" style={{ y }}>
          <img
            src={scene.image}
            alt={scene.imageAlt}
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/20" />
        </motion.div>

        {/* Scene number badge */}
        <motion.div
          initial={{ opacity: 0, x: isEven ? -16 : 16 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="absolute top-6 left-6 z-10"
        >
          <span className="font-serif text-5xl md:text-6xl text-white/15 font-bold select-none">
            {scene.number}
          </span>
        </motion.div>

        {/* Emotion label */}
        <div className="absolute bottom-5 right-5 z-10">
          <span className="text-[10px] uppercase tracking-widest text-white/60 font-medium px-3 py-1.5 rounded-full border border-white/15 bg-black/30 backdrop-blur-sm">
            {scene.emotion}
          </span>
        </div>
      </div>

      {/* Text panel */}
      <div
        className={cn(
          "flex flex-col justify-center px-8 md:px-12 lg:px-16 py-14 md:py-20 bg-background",
          isEven ? "" : "lg:order-1"
        )}
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.65, ease: [0.22, 0.61, 0.36, 1] }}
        >
          <p className="text-[11px] uppercase tracking-widest text-primary font-medium mb-3">
            {scene.eyebrow}
          </p>

          <h3 className="font-serif text-2xl md:text-3xl lg:text-[2rem] text-foreground leading-[1.25] tracking-tight mb-5 max-w-sm">
            {scene.headline}
          </h3>

          <p className="text-muted-foreground text-sm md:text-base leading-relaxed max-w-sm">
            {scene.body}
          </p>

          {/* CTA on last scene */}
          {index === PROPERTY_TOUR_SCENES.length - 1 && (
            <a
              href="#events"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById("events")?.scrollIntoView({ behavior: "smooth" });
              }}
              className={cn(buttonVariants({ variant: "default" }), "mt-8 self-start")}
            >
              Book the Space
            </a>
          )}
        </motion.div>
      </div>
    </div>
  );
}

// ── Section ───────────────────────────────────────────────────────────────────

export function PropertyTourSection() {
  return (
    <section
      id="property-tour"
      data-testid="section-property-tour"
      className="overflow-hidden border-t border-border/30"
    >
      {/* Header */}
      <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-20 pb-14 md:pt-24 md:pb-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-[11px] uppercase tracking-widest text-primary font-medium mb-4">
              Property Tour
            </p>
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-foreground leading-[1.15] tracking-tight">
              Walk the space.
              <br />
              <span className="text-primary italic">Feel the vibe.</span>
            </h2>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="text-muted-foreground text-sm md:text-base leading-relaxed max-w-xs sm:text-right"
          >
            A walk-through of Bella Nosh — every corner, every corner of the experience.
          </motion.p>
        </div>
      </div>

      {/* Scenes */}
      <div className="border-t border-border/20">
        {PROPERTY_TOUR_SCENES.map((scene, i) => (
          <div key={scene.id} className={i > 0 ? "border-t border-border/20" : ""}>
            <TourScenePanel scene={scene} index={i} />
          </div>
        ))}
      </div>
    </section>
  );
}
