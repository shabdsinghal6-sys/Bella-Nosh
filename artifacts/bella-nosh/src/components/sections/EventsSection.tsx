import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { EventTypeCard } from "@/components/events/EventTypeCard";
import { EventPackageCard } from "@/components/events/EventPackageCard";
import { EventInquiryWidget } from "@/components/events/EventInquiryWidget";
import { EVENT_TYPES, EVENT_PACKAGES, type EventType } from "@/components/events/eventData";
import { BellaSectionHeader } from "@/components/bella/BellaSectionHeader";
import { Users, Star, PartyPopper } from "lucide-react";

const EVENT_SOCIAL_PROOF = [
  { icon: PartyPopper, value: "300+", label: "Events hosted" },
  { icon: Star, value: "4.6★", label: "Event rating" },
  { icon: Users, value: "98%", label: "Would recommend" },
];

export function EventsSection() {
  const [selectedType, setSelectedType] = useState<EventType>("Birthday");
  const inquiryRef = useRef<HTMLDivElement>(null);

  const handleTypeSelect = (type: EventType) => {
    setSelectedType(type);
    setTimeout(() => {
      inquiryRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }, 100);
  };

  return (
    <section
      id="events"
      data-testid="section-events"
      className="py-20 md:py-28 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8">

        {/* ── Section header ───────────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12 md:mb-16"
        >
          <BellaSectionHeader
            eyebrow="Celebrate Here"
            headline={
              <>
                Every occasion,
                <br />
                <em className="text-primary not-italic">made extraordinary.</em>
              </>
            }
            headingClassName="max-w-md"
          />
          <div className="flex gap-6 md:gap-8">
            {EVENT_SOCIAL_PROOF.map((item, i) => {
              const Icon = item.icon;
              return (
                <div key={i} className="flex flex-col items-center md:items-end gap-0.5">
                  <div className="flex items-center gap-1.5">
                    <Icon size={12} className="text-primary shrink-0" aria-hidden="true" />
                    <span className="font-serif text-lg text-foreground">{item.value}</span>
                  </div>
                  <span className="text-[10px] uppercase tracking-widest text-muted-foreground">
                    {item.label}
                  </span>
                </div>
              );
            })}
          </div>
        </motion.div>

        {/* ── Event type selector ──────────────────────────────────────── */}
        <div className="mb-12 md:mb-16">
          <p className="text-muted-foreground text-xs uppercase tracking-widest font-medium mb-4">
            What are you celebrating?
          </p>

          {/* Horizontal scroll on mobile, grid on desktop */}
          <div
            className="flex gap-3 overflow-x-auto pb-2 md:grid md:grid-cols-5 md:overflow-visible"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            {EVENT_TYPES.map((item, i) => (
              <EventTypeCard
                key={item.type}
                item={item}
                selected={selectedType === item.type}
                onSelect={handleTypeSelect}
                index={i}
              />
            ))}
          </div>
        </div>

        {/* ── Packages + Inquiry (2-col on desktop) ───────────────────── */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 mb-12 md:mb-16">

          {/* Packages — 2/3 width */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            <div>
              <p className="text-muted-foreground text-xs uppercase tracking-widest font-medium mb-1">
                Celebration Packages
              </p>
              <h3 className="font-serif text-2xl md:text-3xl text-foreground leading-snug">
                Pick your experience level.
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-2">
              {EVENT_PACKAGES.map((pkg, i) => (
                <EventPackageCard
                  key={pkg.id}
                  pkg={pkg}
                  selectedEventType={selectedType}
                  index={i}
                />
              ))}
            </div>

            {/* Package disclaimer */}
            <p className="text-muted-foreground/50 text-[11px] text-center mt-1">
              Prices are per person. All packages are customisable. Enquire for group pricing.
            </p>
          </div>

          {/* Inquiry widget — 1/3 width */}
          <div ref={inquiryRef} className="lg:col-span-1">
            <EventInquiryWidget preselectedType={selectedType} />
          </div>
        </div>

        {/* ── Cinematic bottom CTA strip ───────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative rounded-2xl overflow-hidden"
          style={{ minHeight: "220px" }}
        >
          <img
            src="https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?q=80&w=1600&auto=format&fit=crop"
            alt="Bella Nosh private celebration setup"
            loading="lazy"
            decoding="async"
            className="absolute inset-0 w-full h-full object-cover"
            aria-hidden="true"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(to right, hsl(0 0% 4% / 0.92) 0%, hsl(0 0% 4% / 0.65) 50%, hsl(0 0% 4% / 0.20) 100%)",
            }}
            aria-hidden="true"
          />

          <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-5 p-8 md:p-10 h-full min-h-[220px]">
            <div className="max-w-lg">
              <p className="text-primary text-[11px] uppercase tracking-widest font-medium mb-2">
                Something more bespoke?
              </p>
              <h3 className="font-serif text-2xl md:text-3xl text-white leading-snug mb-2">
                We'll build the perfect night around you.
              </h3>
              <p className="text-white/60 text-sm leading-relaxed">
                No cookie-cutter packages. Just tell us what you're dreaming of — our events team handles the rest.
              </p>
            </div>

            <div className="flex flex-col gap-3 shrink-0 w-full md:w-auto">
              <a
                href={`https://wa.me/919050900233?text=${encodeURIComponent("Hi Bella Nosh! 🎉 I'd like to discuss a custom event. Can we talk?")}`}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="events-custom-whatsapp"
                className="flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20bd5a] text-white px-6 py-3.5 rounded-xl text-sm font-semibold tracking-wide transition-colors focus:outline-none whitespace-nowrap"
              >
                💬 Chat with our Events Team
              </a>
              <p className="text-white/35 text-[10px] text-center uppercase tracking-wider">
                Responds within 1 hour · Mon–Sun
              </p>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
