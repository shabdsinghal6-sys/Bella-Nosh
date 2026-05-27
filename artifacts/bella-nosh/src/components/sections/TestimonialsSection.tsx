import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { RatingHeroBlock } from "@/components/trust/RatingHeroBlock";
import { ReviewCard } from "@/components/trust/ReviewCard";
import { ExperienceStoryRow } from "@/components/trust/ExperienceStoryRow";
import { REVIEWS, EXPERIENCE_TILES, AGGREGATE } from "@/components/trust/trustData";

const featured = REVIEWS.find((r) => r.featured)!;
const gridReviews = REVIEWS.filter((r) => !r.featured);

export function TestimonialsSection() {
  return (
    <section
      id="testimonials"
      data-testid="section-testimonials"
      className="py-20 md:py-28 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8">

        {/* ── Rating hero: headline + aggregate stats ─────────────── */}
        <RatingHeroBlock />

        {/* ── Featured review (full-width) ────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-5"
        >
          <ReviewCard review={featured} index={0} size="featured" />
        </motion.div>

        {/* ── Bento grid: 5 supporting reviews ────────────────────── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
          {gridReviews.map((review, i) => (
            <ReviewCard key={review.id} review={review} index={i + 1} />
          ))}
        </div>

        {/* ── Experience story scroll strip ───────────────────────── */}
        <ExperienceStoryRow tiles={EXPERIENCE_TILES} />

        {/* ── Google CTA strip ─────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mt-10 md:mt-12 flex flex-col sm:flex-row items-center justify-between gap-4 px-5 md:px-7 py-4 md:py-5 rounded-2xl border border-border/30 bg-card/30"
        >
          <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-5">
            {/* Stars */}
            <div className="flex gap-0.5" role="img" aria-label={`${AGGREGATE.rating} stars`}>
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  size={14}
                  className={i < Math.floor(AGGREGATE.rating) ? "text-primary fill-primary" : "text-primary/30 fill-primary/10"}
                  aria-hidden="true"
                />
              ))}
            </div>
            <span className="text-sm text-muted-foreground text-center sm:text-left">
              <span className="text-foreground font-medium">{AGGREGATE.rating}</span> average across{" "}
              <span className="text-foreground font-medium">{AGGREGATE.reviewCount}</span> reviews · Google · JustDial · Zomato
            </span>
          </div>

          <div className="flex items-center gap-4 shrink-0">
            <a
              href="https://maps.google.com/?q=Bella+Nosh+Sonipat"
              target="_blank"
              rel="noopener noreferrer"
              data-testid="google-reviews-link"
              className="text-[11px] uppercase tracking-widest font-medium text-primary hover:text-primary/80 transition-colors focus:outline-none whitespace-nowrap"
            >
              Read on Google →
            </a>
            <a
              href="https://www.zomato.com/sonipat/bella-nosh-1"
              target="_blank"
              rel="noopener noreferrer"
              data-testid="zomato-reviews-link"
              className="text-[11px] uppercase tracking-widest font-medium text-muted-foreground hover:text-foreground transition-colors focus:outline-none whitespace-nowrap"
            >
              Zomato →
            </a>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
