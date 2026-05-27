import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import type { EventTypeItem, EventType } from "./eventData";

interface EventTypeCardProps {
  item: EventTypeItem;
  selected: boolean;
  onSelect: (type: EventType) => void;
  index: number;
}

export function EventTypeCard({ item, selected, onSelect, index }: EventTypeCardProps) {
  return (
    <motion.button
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-4%" }}
      transition={{ duration: 0.45, delay: index * 0.07 }}
      onClick={() => onSelect(item.type)}
      data-testid={`event-type-${item.type.toLowerCase().replace(/\s+/g, "-")}`}
      aria-pressed={selected}
      className={cn(
        "group relative flex-shrink-0 rounded-xl overflow-hidden text-left focus:outline-none",
        "w-[200px] md:w-auto min-h-[240px] md:min-h-[280px]",
        "transition-all duration-300",
        selected ? "ring-2 ring-primary ring-offset-2 ring-offset-background" : ""
      )}
    >
      {/* Background image */}
      <img
        src={item.image}
        alt={item.type}
        loading="lazy"
        decoding="async"
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        aria-hidden="true"
      />

      {/* Gradient overlay */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to top, hsl(0 0% 4% / 0.92) 0%, hsl(0 0% 4% / 0.45) 55%, transparent 100%)",
        }}
        aria-hidden="true"
      />

      {/* Selected indicator */}
      {selected && (
        <div className="absolute top-3 right-3 w-6 h-6 rounded-full bg-primary flex items-center justify-center z-10">
          <span className="text-[10px] text-primary-foreground font-bold">✓</span>
        </div>
      )}

      {/* Content */}
      <div className="absolute inset-0 flex flex-col justify-end p-4 md:p-5 z-10">
        <span className="text-2xl mb-1.5" aria-hidden="true">{item.emoji}</span>
        <h4 className="font-serif text-lg text-white leading-tight mb-1">{item.type}</h4>
        <p className="text-white/60 text-[11px] leading-snug mb-2">{item.tagline}</p>
        <p className="text-primary text-[10px] uppercase tracking-wider font-medium leading-snug">
          {item.highlight}
        </p>
      </div>
    </motion.button>
  );
}
