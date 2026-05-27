import { useState } from "react";
import { motion } from "framer-motion";
import { MessageCircle, Users, Calendar, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { EVENT_TYPES, buildWhatsAppUrl, type EventType } from "./eventData";

interface EventInquiryWidgetProps {
  preselectedType?: EventType;
}

export function EventInquiryWidget({ preselectedType }: EventInquiryWidgetProps) {
  const [eventType, setEventType] = useState<EventType>(preselectedType ?? "Birthday");
  const [guests, setGuests] = useState(4);
  const [date, setDate] = useState("");
  const [requests, setRequests] = useState("");

  const adjustGuests = (delta: number) => {
    setGuests((prev) => Math.max(1, Math.min(100, prev + delta)));
  };

  const handleSend = () => {
    const url = buildWhatsAppUrl(eventType, guests, date, undefined, requests);
    window.open(url, "_blank", "noopener");
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      data-testid="event-inquiry-widget"
      className="rounded-2xl border border-border/50 bg-card/50 overflow-hidden"
    >
      {/* Header */}
      <div className="px-6 pt-7 pb-5 border-b border-border/30">
        <p className="text-primary text-[11px] uppercase tracking-widest font-medium mb-1.5">
          Quick Enquiry
        </p>
        <h3 className="font-serif text-2xl md:text-3xl text-foreground leading-tight">
          Tell us about your celebration.
        </h3>
        <p className="text-muted-foreground text-sm mt-2">
          We'll respond on WhatsApp within 1 hour.
        </p>
      </div>

      <div className="p-6 flex flex-col gap-5">

        {/* Step 1: Event type */}
        <div>
          <label className="flex items-center gap-2 text-[11px] uppercase tracking-widest text-muted-foreground font-medium mb-3">
            <span className="w-5 h-5 rounded-full bg-primary/15 text-primary text-[10px] flex items-center justify-center font-semibold shrink-0">1</span>
            What are you celebrating?
          </label>
          <div className="relative">
            <select
              value={eventType}
              onChange={(e) => setEventType(e.target.value as EventType)}
              data-testid="inquiry-event-type"
              className={cn(
                "w-full appearance-none rounded-lg border border-border/50 bg-background/60",
                "px-4 py-3 pr-10 text-sm text-foreground",
                "focus:outline-none focus:border-primary/50",
                "transition-colors duration-200"
              )}
            >
              {EVENT_TYPES.map((et) => (
                <option key={et.type} value={et.type}>
                  {et.emoji} {et.type}
                </option>
              ))}
            </select>
            <ChevronDown
              size={15}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground pointer-events-none"
              aria-hidden="true"
            />
          </div>
        </div>

        {/* Step 2: Guest count */}
        <div>
          <label className="flex items-center gap-2 text-[11px] uppercase tracking-widest text-muted-foreground font-medium mb-3">
            <span className="w-5 h-5 rounded-full bg-primary/15 text-primary text-[10px] flex items-center justify-center font-semibold shrink-0">2</span>
            <Users size={11} aria-hidden="true" /> How many guests?
          </label>
          <div className="flex items-center gap-4">
            <button
              onClick={() => adjustGuests(-1)}
              data-testid="inquiry-guests-dec"
              aria-label="Decrease guest count"
              className="w-11 h-11 rounded-lg border border-border/50 bg-background/60 text-foreground text-lg font-medium hover:border-primary/40 transition-colors focus:outline-none flex items-center justify-center"
            >
              −
            </button>
            <div className="flex-1 text-center">
              <span className="text-2xl font-serif text-foreground">{guests}</span>
              <span className="text-muted-foreground text-sm ml-1.5">guests</span>
            </div>
            <button
              onClick={() => adjustGuests(1)}
              data-testid="inquiry-guests-inc"
              aria-label="Increase guest count"
              className="w-11 h-11 rounded-lg border border-border/50 bg-background/60 text-foreground text-lg font-medium hover:border-primary/40 transition-colors focus:outline-none flex items-center justify-center"
            >
              +
            </button>
          </div>
        </div>

        {/* Step 3: Date */}
        <div>
          <label className="flex items-center gap-2 text-[11px] uppercase tracking-widest text-muted-foreground font-medium mb-3">
            <span className="w-5 h-5 rounded-full bg-primary/15 text-primary text-[10px] flex items-center justify-center font-semibold shrink-0">3</span>
            <Calendar size={11} aria-hidden="true" /> Preferred date
          </label>
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            data-testid="inquiry-date"
            min={new Date().toISOString().split("T")[0]}
            className={cn(
              "w-full rounded-lg border border-border/50 bg-background/60",
              "px-4 py-3 text-sm text-foreground",
              "focus:outline-none focus:border-primary/50",
              "transition-colors duration-200",
              "[color-scheme:dark]"
            )}
          />
        </div>

        {/* Step 4: Special requests */}
        <div>
          <label className="flex items-center gap-2 text-[11px] uppercase tracking-widest text-muted-foreground font-medium mb-3">
            <span className="w-5 h-5 rounded-full bg-primary/15 text-primary text-[10px] flex items-center justify-center font-semibold shrink-0">4</span>
            Any special requests? <span className="text-muted-foreground/50 normal-case tracking-normal text-[10px]">(optional)</span>
          </label>
          <textarea
            value={requests}
            onChange={(e) => setRequests(e.target.value)}
            placeholder="Custom cake flavour, décor theme, dietary needs..."
            data-testid="inquiry-requests"
            rows={3}
            className={cn(
              "w-full rounded-lg border border-border/50 bg-background/60",
              "px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/40",
              "focus:outline-none focus:border-primary/50",
              "transition-colors duration-200 resize-none"
            )}
          />
        </div>

        {/* WhatsApp CTA */}
        <button
          onClick={handleSend}
          data-testid="inquiry-whatsapp-send"
          className={cn(
            "w-full flex items-center justify-center gap-2.5 py-4 rounded-xl",
            "bg-[#25D366] hover:bg-[#20bd5a] text-white",
            "text-sm font-semibold tracking-wide",
            "transition-colors duration-200 focus:outline-none",
            "shadow-md shadow-green-900/20"
          )}
        >
          <MessageCircle size={17} aria-hidden="true" />
          Send Enquiry on WhatsApp
        </button>

        <p className="text-center text-muted-foreground/50 text-[11px]">
          No commitment · We respond within 1 hour · 100% free to enquire
        </p>
      </div>
    </motion.div>
  );
}
