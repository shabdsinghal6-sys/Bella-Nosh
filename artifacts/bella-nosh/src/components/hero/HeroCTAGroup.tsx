import { motion } from "framer-motion";
import { BellaButton } from "@/components/bella/BellaButton";
import { MessageCircle, CalendarDays, UtensilsCrossed } from "lucide-react";

interface HeroCTAGroupProps {
  onReserve: () => void;
  onBookEvent: () => void;
  onWhatsApp: () => void;
}

export function HeroCTAGroup({ onReserve, onBookEvent, onWhatsApp }: HeroCTAGroupProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.65, delay: 0.58, ease: "easeOut" }}
      className="flex flex-col gap-3 w-full sm:w-auto"
    >
      {/* Primary CTA row */}
      <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto">
        <BellaButton
          size="lg"
          onClick={onReserve}
          data-testid="hero-reserve-cta"
          className="w-full sm:w-auto min-w-[180px] gap-2 h-13 text-[0.9rem] font-medium tracking-wide"
        >
          <UtensilsCrossed size={15} aria-hidden="true" />
          Reserve a Table
        </BellaButton>

        <BellaButton
          size="lg"
          variant="cinematic"
          onClick={onBookEvent}
          data-testid="hero-event-cta"
          className="w-full sm:w-auto min-w-[180px] gap-2 h-13"
        >
          <CalendarDays size={15} aria-hidden="true" />
          Book an Event
        </BellaButton>
      </div>

      {/* Tertiary — WhatsApp text link */}
      <button
        onClick={onWhatsApp}
        data-testid="hero-whatsapp-cta"
        className="flex items-center gap-2 text-white/55 hover:text-white/85 transition-colors duration-200 text-sm font-medium group self-start sm:self-auto focus:outline-none"
        aria-label="Enquire on WhatsApp"
      >
        <MessageCircle size={14} className="text-green-400/70 group-hover:text-green-400 transition-colors" aria-hidden="true" />
        <span>Quick enquiry on WhatsApp</span>
        <span className="ml-0.5 opacity-0 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all duration-200">
          →
        </span>
      </button>
    </motion.div>
  );
}
