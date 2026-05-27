import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface ExperienceCategoryCardProps {
  image: string;
  imageAlt: string;
  eyebrow: string;
  headline: string;
  description: string;
  cta?: string;
  onCta?: () => void;
  featured?: boolean;
  className?: string;
  index?: number;
}

export function ExperienceCategoryCard({
  image,
  imageAlt,
  eyebrow,
  headline,
  description,
  cta,
  onCta,
  featured = false,
  className,
  index = 0,
}: ExperienceCategoryCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-6%" }}
      transition={{ duration: 0.55, delay: index * 0.07, ease: "easeOut" }}
      data-testid={`experience-card-${index}`}
      className={cn(
        "group relative overflow-hidden rounded-xl cursor-default",
        featured ? "min-h-[380px] md:min-h-[440px]" : "min-h-[280px] md:min-h-[320px]",
        className
      )}
    >
      {/* Background image */}
      <img
        src={image}
        alt={imageAlt}
        loading="lazy"
        decoding="async"
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        aria-hidden="true"
      />

      {/* Layered gradient: warm cinematic tint + readability overlay */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to top, hsl(0 0% 4% / 0.90) 0%, hsl(20 30% 10% / 0.40) 55%, transparent 100%)",
        }}
        aria-hidden="true"
      />
      {/* Warm color cast */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 100%, hsl(30 60% 30% / 0.6) 0%, transparent 70%)",
        }}
        aria-hidden="true"
      />

      {/* Content */}
      <div className="absolute inset-0 flex flex-col justify-end p-5 md:p-6">
        {/* Eyebrow */}
        <span className="inline-block text-[10px] uppercase tracking-[0.18em] font-medium text-primary/90 mb-2 bg-black/30 backdrop-blur-sm px-2.5 py-1 rounded-full self-start">
          {eyebrow}
        </span>

        {/* Headline */}
        <h3
          className={cn(
            "font-serif leading-tight text-foreground mb-2",
            featured ? "text-2xl md:text-3xl" : "text-xl md:text-2xl"
          )}
        >
          {headline}
        </h3>

        {/* Description */}
        <p className="text-white/60 text-sm leading-relaxed line-clamp-2 mb-3 max-w-xs">
          {description}
        </p>

        {/* CTA link */}
        {cta && (
          <button
            onClick={onCta}
            className="group/cta flex items-center gap-1.5 text-primary text-xs font-medium uppercase tracking-wider focus:outline-none self-start"
          >
            {cta}
            <span className="transition-transform duration-200 group-hover/cta:translate-x-1">
              →
            </span>
          </button>
        )}
      </div>
    </motion.div>
  );
}
