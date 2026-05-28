import { motion } from "framer-motion";
import { Phone, Clock, Star, Users } from "lucide-react";
import { WA_PRESETS, buildPresetUrl, trackWAClick } from "@/components/whatsapp/whatsappPresets";

const TRUST_SIGNALS = [
  { icon: Star,  value: "4.6★",   label: "Google Rating" },
  { icon: Users, value: "1,000+", label: "Happy Guests" },
  { icon: Clock, value: "< 1 hr", label: "Response Time" },
];

export function WhatsAppQuickPanel() {
  const handleClick = (presetId: string, url: string) => {
    trackWAClick(presetId);
    window.open(url, "_blank", "noopener,noreferrer");
  };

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

      {/* Quick inquiry buttons — all 6 presets */}
      <div className="flex flex-col gap-2.5">
        {WA_PRESETS.map((preset, i) => {
          const url = buildPresetUrl(preset);
          return (
            <motion.button
              key={preset.id}
              onClick={() => handleClick(preset.id, url)}
              data-testid={`quick-inquiry-${preset.id}`}
              initial={{ opacity: 0, x: 12 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.07 }}
              whileTap={{ scale: 0.98 }}
              className="group flex items-center gap-4 p-4 rounded-xl border border-white/8 bg-white/4 hover:bg-white/8 hover:border-primary/20 transition-all focus:outline-none cursor-pointer w-full text-left"
            >
              {/* Emoji */}
              <span className="text-base w-7 text-center shrink-0" aria-hidden="true">
                {preset.emoji}
              </span>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <p className="text-sm font-medium text-foreground leading-tight">
                    {preset.label}
                  </p>
                  {preset.badge && (
                    <span
                      className="text-[9px] uppercase tracking-wider font-semibold px-1.5 py-0.5 rounded-full shrink-0"
                      style={{
                        background: "hsl(133 69% 49% / 0.15)",
                        color: "#25d366",
                      }}
                    >
                      {preset.badge}
                    </span>
                  )}
                </div>
                <p className="text-[11px] text-muted-foreground mt-0.5 truncate">
                  {preset.sublabel}
                </p>
              </div>
              <span className="text-muted-foreground/40 group-hover:text-primary transition-colors text-sm shrink-0">
                →
              </span>
            </motion.button>
          );
        })}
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
