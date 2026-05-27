import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { buildWhatsAppUrl } from "./eventData";
import type { EventPackage, EventType } from "./eventData";

interface EventPackageCardProps {
  pkg: EventPackage;
  selectedEventType: EventType;
  index: number;
}

const TIER_STYLES = {
  Silver: {
    badge: "text-slate-400 border-slate-400/30 bg-slate-400/8",
    accent: "text-slate-300",
    cta: "border border-border/60 text-foreground hover:border-primary/50 hover:text-primary",
  },
  Gold: {
    badge: "text-primary border-primary/40 bg-primary/10",
    accent: "text-primary",
    cta: "bg-primary text-primary-foreground hover:opacity-90",
  },
  Premium: {
    badge: "text-amber-300 border-amber-300/30 bg-amber-300/8",
    accent: "text-amber-300",
    cta: "border border-amber-300/40 text-amber-300 hover:bg-amber-300/10",
  },
};

export function EventPackageCard({ pkg, selectedEventType, index }: EventPackageCardProps) {
  const styles = TIER_STYLES[pkg.tier];

  const handleEnquire = () => {
    const url = buildWhatsAppUrl(selectedEventType, pkg.minGuests, "", pkg.name);
    window.open(url, "_blank", "noopener");
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-4%" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      data-testid={`package-card-${pkg.id}`}
      className={cn(
        "relative flex flex-col rounded-2xl border p-6 md:p-7",
        "transition-colors duration-300",
        pkg.highlighted
          ? "border-primary/50 bg-card/80 shadow-lg shadow-primary/5"
          : "border-border/40 bg-card/40 hover:border-border/70"
      )}
    >
      {/* Most popular badge */}
      {pkg.badge && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2">
          <span className="bg-primary text-primary-foreground text-[10px] font-semibold uppercase tracking-widest px-3 py-1 rounded-full whitespace-nowrap shadow-sm">
            {pkg.badge}
          </span>
        </div>
      )}

      {/* Tier badge */}
      <div className="flex items-center justify-between mb-5">
        <span
          className={cn(
            "text-[10px] uppercase tracking-widest font-semibold px-2.5 py-1 rounded-full border",
            styles.badge
          )}
        >
          {pkg.name}
        </span>
        <span className="text-[10px] uppercase tracking-widest text-muted-foreground font-medium">
          min. {pkg.minGuests} guests
        </span>
      </div>

      {/* Price */}
      <div className="mb-2">
        <span className={cn("text-3xl md:text-4xl font-serif", styles.accent)}>
          {pkg.pricePerPerson}
        </span>
        <span className="text-muted-foreground text-sm ml-1.5">/ person</span>
      </div>

      {/* Tagline */}
      <p className="text-muted-foreground text-sm leading-relaxed mb-6 italic">
        "{pkg.tagline}"
      </p>

      {/* Feature list */}
      <ul className="flex flex-col gap-2.5 mb-7 flex-1">
        {pkg.features.map((feature, i) => (
          <li key={i} className="flex items-start gap-2.5 text-sm text-foreground/80">
            <Check
              size={13}
              className={cn("shrink-0 mt-0.5", styles.accent)}
              aria-hidden="true"
            />
            {feature}
          </li>
        ))}
      </ul>

      {/* CTA */}
      <button
        onClick={handleEnquire}
        data-testid={`package-enquire-${pkg.id}`}
        className={cn(
          "w-full py-3 rounded-lg text-sm font-medium tracking-wide",
          "transition-all duration-200 focus:outline-none",
          styles.cta
        )}
      >
        Enquire via WhatsApp →
      </button>
    </motion.div>
  );
}
