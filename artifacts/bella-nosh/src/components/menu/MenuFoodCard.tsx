import { motion } from "framer-motion";
import { Flame, Star, Leaf } from "lucide-react";
import { cn } from "@/lib/utils";
import type { MenuItem } from "./menuData";

interface MenuFoodCardProps {
  item: MenuItem;
  index?: number;
}

const BADGE_CONFIG: Record<
  string,
  { label: string; className: string; icon?: React.ReactNode }
> = {
  Trending: {
    label: "Trending",
    className: "bg-orange-500/15 text-orange-400 border-orange-500/25",
    icon: <Flame size={9} className="fill-orange-400" />,
  },
  "Chef's Pick": {
    label: "Chef's Pick",
    className: "bg-primary/12 text-primary border-primary/25",
    icon: <Star size={9} className="fill-primary" />,
  },
  "Most Loved": {
    label: "Most Loved",
    className: "bg-rose-500/12 text-rose-400 border-rose-500/25",
    icon: <Star size={9} className="fill-rose-400" />,
  },
  New: {
    label: "New",
    className: "bg-emerald-500/12 text-emerald-400 border-emerald-500/25",
  },
  Signature: {
    label: "Signature",
    className: "bg-primary/15 text-primary border-primary/30",
    icon: <Star size={9} className="fill-primary" />,
  },
  "Veg Special": {
    label: "Veg Special",
    className: "bg-green-500/12 text-green-400 border-green-500/25",
    icon: <Leaf size={9} className="fill-green-400" />,
  },
};

export function MenuFoodCard({ item, index = 0 }: MenuFoodCardProps) {
  const badge = item.badge ? BADGE_CONFIG[item.badge] : null;

  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-4%" }}
      transition={{ duration: 0.45, delay: index * 0.06, ease: "easeOut" }}
      data-testid={`menu-card-${item.id}`}
      className="group flex flex-col rounded-xl overflow-hidden bg-card/60 border border-border/40 hover:border-primary/20 transition-colors duration-300"
    >
      {/* Image */}
      <div className="relative overflow-hidden aspect-[4/3] shrink-0">
        <img
          src={item.image}
          alt={item.name}
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover transition-transform duration-600 ease-out group-hover:scale-105"
        />

        {/* Gradient for badge readability */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(135deg, hsl(0 0% 0% / 0.35) 0%, transparent 50%)",
          }}
          aria-hidden="true"
        />

        {/* Top-left: badge */}
        {badge && (
          <span
            className={cn(
              "absolute top-2.5 left-2.5 flex items-center gap-1 px-2 py-1 rounded-full",
              "text-[9px] font-medium uppercase tracking-wider border backdrop-blur-sm",
              badge.className
            )}
          >
            {badge.icon}
            {badge.label}
          </span>
        )}

        {/* Top-right: veg/non-veg dot */}
        <span
          className={cn(
            "absolute top-2.5 right-2.5 w-4 h-4 rounded-sm border-2 flex items-center justify-center",
            item.veg
              ? "border-green-500 bg-black/40"
              : "border-red-500 bg-black/40"
          )}
          aria-label={item.veg ? "Vegetarian" : "Non-vegetarian"}
        >
          <span
            className={cn(
              "w-2 h-2 rounded-full",
              item.veg ? "bg-green-500" : "bg-red-500"
            )}
          />
        </span>
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-3.5 gap-1.5">
        <div className="flex items-start justify-between gap-2">
          <h4 className="font-serif text-[15px] leading-snug text-foreground flex-1">
            {item.name}
          </h4>
          <span className="text-primary font-semibold text-sm shrink-0 mt-0.5">
            {item.price}
          </span>
        </div>
        <p className="text-muted-foreground text-[12px] leading-relaxed line-clamp-2">
          {item.description}
        </p>
      </div>
    </motion.article>
  );
}
