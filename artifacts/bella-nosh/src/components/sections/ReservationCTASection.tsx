import { motion } from "framer-motion";
import { BellaImageWrapper } from "@/components/bella/BellaImageWrapper";
import { ReservationForm } from "@/components/reservation/ReservationForm";
import { WhatsAppQuickPanel } from "@/components/reservation/WhatsAppQuickPanel";

export function ReservationCTASection() {
  return (
    <section
      id="reservation"
      data-testid="section-reservation"
      className="relative w-full py-20 md:py-28 overflow-hidden"
    >
      {/* Cinematic background */}
      <BellaImageWrapper
        src="https://images.unsplash.com/photo-1424847651672-bf20a4b0982b?q=80&w=2400&auto=format&fit=crop"
        alt="Bella Nosh candlelit table setting"
        className="absolute inset-0 w-full h-full"
        imageClassName="object-cover"
        overlay="gradient-dark"
      />

      {/* Extra warm depth overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 70% 60% at 30% 50%, hsl(28 40% 12% / 0.6) 0%, transparent 70%)",
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8">

        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-10 md:mb-14 max-w-xl"
        >
          <p className="text-primary text-[11px] font-medium uppercase tracking-widest mb-3">
            Reserve · Celebrate · Arrive
          </p>
          <h2 className="text-4xl md:text-5xl font-serif text-white leading-tight">
            Your evening
            <br />
            <em className="text-primary not-italic">starts here.</em>
          </h2>
          <p className="text-white/60 text-sm md:text-base leading-relaxed mt-3 max-w-sm">
            Whether it's a quiet dinner for two or a full celebration — we'll have your table ready.
          </p>
        </motion.div>

        {/* Split layout: Form (left) + WhatsApp panel (right) */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-6 lg:gap-10 items-start">

          {/* Left: Reservation form card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="rounded-2xl p-6 md:p-8 border border-white/10"
            style={{ background: "hsl(0 0% 7% / 0.80)", backdropFilter: "blur(16px)" }}
          >
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="font-serif text-xl text-foreground">Reserve a Table</h3>
                <p className="text-[11px] text-muted-foreground mt-0.5">
                  Fill in your details — we'll confirm via WhatsApp
                </p>
              </div>
              {/* Availability pulse */}
              <div className="flex items-center gap-1.5 shrink-0">
                <span className="w-2 h-2 rounded-full bg-[#25d366] animate-pulse" aria-hidden="true" />
                <span className="text-[10px] text-muted-foreground uppercase tracking-wider">
                  Open Today
                </span>
              </div>
            </div>

            <ReservationForm />
          </motion.div>

          {/* Right: WhatsApp quick panel card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="rounded-2xl p-6 md:p-8 border border-white/10"
            style={{ background: "hsl(0 0% 7% / 0.80)", backdropFilter: "blur(16px)" }}
          >
            <WhatsAppQuickPanel />
          </motion.div>
        </div>

        {/* Bottom info strip */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.35 }}
          className="mt-8 pt-6 border-t border-white/10 flex flex-col sm:flex-row gap-5 sm:gap-10 justify-center"
        >
          {[
            { label: "Open Daily",     value: "2:00 PM – 11:30 PM" },
            { label: "Location",       value: "Murthal Road, Sonipat" },
            { label: "Walk-ins",       value: "Always Welcome" },
            { label: "Reservations",   value: "Preferred on Weekends" },
          ].map((item, i) => (
            <div key={i} className="text-center" data-testid={`res-info-${i}`}>
              <p className="text-[10px] uppercase tracking-widest text-white/40 mb-1">
                {item.label}
              </p>
              <p className="text-white/80 text-sm font-medium">{item.value}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
