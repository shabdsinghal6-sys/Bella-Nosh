import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Review } from "./trustData";

interface ReviewCardProps {
  review: Review;
  index: number;
  size?: "default" | "featured";
}

function StarRow({ count, size = 11 }: { count: number; size?: number }) {
  return (
    <div className="flex gap-0.5" aria-label={`${count} out of 5 stars`} role="img">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          size={size}
          className={i < count ? "text-primary fill-primary" : "text-muted-foreground/20 fill-muted-foreground/10"}
          aria-hidden="true"
        />
      ))}
    </div>
  );
}

const PLATFORM_COLORS: Record<string, string> = {
  Google:   "text-[#4285f4]",
  Zomato:   "text-[#e23744]",
  JustDial: "text-[#f37021]",
};

export function ReviewCard({ review, index, size = "default" }: ReviewCardProps) {
  const isFeatured = size === "featured";

  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-4%" }}
      transition={{ duration: 0.52, delay: index * 0.09, ease: "easeOut" }}
      data-testid={`review-card-${review.id}`}
      aria-label={`Review by ${review.author}`}
      className={cn(
        "group flex flex-col gap-4 rounded-2xl border transition-colors duration-300",
        "bg-card/50 border-border/35 hover:border-primary/20",
        isFeatured ? "p-7 md:p-8" : "p-5 md:p-6"
      )}
    >
      {/* Top row: stars + quote icon */}
      <div className="flex items-start justify-between gap-2">
        <StarRow count={review.rating} size={isFeatured ? 13 : 11} />
        <div className="flex items-center gap-2">
          {review.platform && (
            <span className={cn("text-[9px] font-semibold uppercase tracking-wider", PLATFORM_COLORS[review.platform])}>
              {review.platform}
            </span>
          )}
          <Quote
            size={isFeatured ? 20 : 15}
            className="text-primary/20 shrink-0"
            aria-hidden="true"
          />
        </div>
      </div>

      {/* Occasion badge */}
      <span className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-widest font-medium text-primary/75 bg-primary/8 border border-primary/15 px-2.5 py-1 rounded-full self-start">
        <span aria-hidden="true">{review.occasionEmoji}</span>
        {review.occasion}
      </span>

      {/* Quote */}
      <p
        className={cn(
          "font-serif italic leading-relaxed text-foreground/85 flex-1",
          isFeatured ? "text-[17px] md:text-[18px]" : "text-[14px] md:text-[15px]"
        )}
      >
        "{review.quote}"
      </p>

      {/* Author */}
      <div className="pt-3 border-t border-border/25 flex items-center justify-between gap-2">
        <div className="flex flex-col gap-0.5">
          <p className={cn("font-medium text-foreground", isFeatured ? "text-base" : "text-sm")}>
            {review.author}
          </p>
          <p className="text-[10px] uppercase tracking-wider text-muted-foreground">
            {review.location}
          </p>
        </div>
        {/* Verified dot */}
        <div className="flex items-center gap-1.5 shrink-0">
          <span className="w-1.5 h-1.5 rounded-full bg-[#25d366]" aria-hidden="true" />
          <span className="text-[9px] uppercase tracking-widest text-muted-foreground/60">
            Verified
          </span>
        </div>
      </div>
    </motion.article>
  );
}
