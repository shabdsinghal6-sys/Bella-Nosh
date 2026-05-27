import { motion } from "framer-motion";
import { MessageCircle, Phone, Clock, Star, Users } from "lucide-react";
import { QUICK_INQUIRIES, buildQuickWhatsApp } from "./reservationUtils";

const TRUST_SIGNALS = [
  { icon: Star,   value: "4.6★",     label: "Google Rating" },
  { icon: Users,  value: "1,000+",   label: "Happy Guests" },
  { icon: Clock,  value: "< 1 hr",   label: "Response Time" },
];

export function WhatsAppQuickPanel() {
  return (
    <div className="flex flex-col gap-6" data-testid="whatsapp-quick-panel">

      {/* Header */}
      <div>
        <p className="text-[10px] uppercase tracking-widest text-muted-foreground font-medium mb-2">
          Quick Inquiry
        </p>
        <h3 className="font-serif text-xl md:text-2xl text-foreground leading-snug">
          Prefer to just{" "}
          <em className="text-primary not-italic">message us?</em>
        </h3>
        <p className="text-sm text-muted-foreground mt-1.5">
          Tap any option below — your message arrives pre-filled and ready to send.
        </p>
      </div>

      {/* Quick inquiry buttons */}
      <div className="flex flex-col gap-2.5">
        {QUICK_INQUIRIES.map((inq, i) => (
          <motion.a
            key={inq.id}
            href={buildQuickWhatsApp(inq.message)}
            target="_blank"
            rel="noopener noreferrer"
            data-testid={`quick-inquiry-${inq.id}`}
            initial={{ opacity: 0, x: 12 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.07 }}
            whileTap={{ scale: 0.98 }}
            className="group flex items-center gap-4 p-4 rounded-xl border border-white/8 bg-white/4 hover:bg-white/8 hover:border-primary/20 transition-all focus:outline-none cursor-pointer"
          >
            {/* WhatsApp icon */}
            <div className="w-9 h-9 rounded-lg bg-[#25d366]/12 flex items-center justify-center shrink-0 group-hover:bg-[#25d366]/20 transition-colors">
              <MessageCircle size={16} className="text-[#25d366]" aria-hidden="true" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-foreground leading-tight">
                {inq.label}
              </p>
              <p className="text-[11px] text-muted-foreground mt-0.5">
                {inq.sublabel}
              </p>
            </div>
            <span className="text-muted-foreground/40 group-hover:text-primary transition-colors text-sm">
              →
            </span>
          </motion.a>
        ))}
      </div>

      {/* Divider */}
      <div className="flex items-center gap-3">
        <div className="flex-1 h-px bg-white/8" />
        <span className="text-[10px] uppercase tracking-widest text-muted-foreground/50">
          or call directly
        </span>
        <div className="flex-1 h-px bg-white/8" />
      </div>

      {/* Call CTA */}
      <a
        href="tel:+919050900233"
        data-testid="reservation-call-btn"
        className="flex items-center justify-center gap-2.5 py-3.5 rounded-xl border border-white/15 bg-white/4 hover:bg-white/8 hover:border-white/25 text-sm font-medium text-foreground transition-all focus:outline-none"
      >
        <Phone size={14} className="text-primary" aria-hidden="true" />
        +91 90509 00233
      </a>

      {/* Trust signals */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="grid grid-cols-3 gap-2 pt-2 border-t border-white/8"
      >
        {TRUST_SIGNALS.map(({ icon: Icon, value, label }, i) => (
          <div
            key={i}
            className="flex flex-col items-center gap-1 py-3 px-2 rounded-xl bg-white/3"
          >
            <Icon size={13} className="text-primary" aria-hidden="true" />
            <span className="font-serif text-base text-foreground">{value}</span>
            <span className="text-[9px] uppercase tracking-widest text-muted-foreground/70 text-center leading-tight">
              {label}
            </span>
          </div>
        ))}
      </motion.div>

      {/* Subtle social cue */}
      <p className="text-[11px] text-muted-foreground/50 text-center">
        Walk-ins always welcome · Reservations preferred on weekends
      </p>
    </div>
  );
}
