import { motion } from "framer-motion";
import { Star, TrendingUp } from "lucide-react";
import { AGGREGATE } from "./trustData";

export function RatingHeroBlock() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      data-testid="rating-hero-block"
      className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-12 md:mb-16"
    >
      {/* Left: headline + rating */}
      <div className="flex flex-col gap-5">
        <div>
          <p className="text-primary text-[11px] font-medium uppercase tracking-widest mb-3">
            Guest Stories
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif leading-tight">
            Nights they still
            <br />
            <em className="text-primary not-italic">talk about.</em>
          </h2>
        </div>

        {/* Aggregate rating display */}
        <div className="flex items-center gap-5">
          {/* Big number */}
          <div className="flex flex-col">
            <span className="font-serif text-5xl md:text-6xl text-foreground leading-none">
              {AGGREGATE.rating}
            </span>
            <span className="text-[10px] uppercase tracking-widest text-muted-foreground mt-1">
              out of 5
            </span>
          </div>

          <div className="flex flex-col gap-2">
            {/* Stars */}
            <div className="flex gap-1" aria-label={`${AGGREGATE.rating} star rating`} role="img">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  size={18}
                  className={
                    i < Math.floor(AGGREGATE.rating)
                      ? "text-primary fill-primary"
                      : "text-primary/40 fill-primary/20"
                  }
                  aria-hidden="true"
                />
              ))}
            </div>
            <p className="text-muted-foreground text-sm">
              from{" "}
              <span className="text-foreground font-medium">{AGGREGATE.reviewCount}</span>{" "}
              guest reviews
            </p>
            {/* Platform tags */}
            <div className="flex gap-2">
              {AGGREGATE.platforms.map((p) => (
                <span
                  key={p}
                  className="text-[9px] font-semibold uppercase tracking-widest px-2 py-0.5 rounded-full border border-border/40 text-muted-foreground"
                >
                  {p}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Right: stat pills */}
      <div className="flex flex-row md:flex-col gap-3 flex-wrap md:flex-nowrap md:items-end">
        {AGGREGATE.stats.map((stat, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: 8 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.15 + i * 0.08 }}
            className="flex items-center gap-3 bg-card/50 border border-border/30 rounded-xl px-4 py-3"
          >
            <TrendingUp size={12} className="text-primary shrink-0" aria-hidden="true" />
            <div>
              <p className="font-serif text-lg text-foreground leading-none">{stat.value}</p>
              <p className="text-[10px] uppercase tracking-widest text-muted-foreground mt-0.5">
                {stat.label}
              </p>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
