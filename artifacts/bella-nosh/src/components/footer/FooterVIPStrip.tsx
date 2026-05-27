import { motion } from "framer-motion";
import { Sparkles, MessageCircle } from "lucide-react";
import { VIP_WHATSAPP_MSG } from "./footerData";

const PERKS = [
  "Exclusive lounge nights",
  "Birthday celebration offers",
  "New menu previews",
  "Private event priority",
];

export function FooterVIPStrip() {
  const waUrl = `https://wa.me/919050900233?text=${VIP_WHATSAPP_MSG}`;

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      data-testid="footer-vip-strip"
      className="relative rounded-2xl overflow-hidden mb-14 md:mb-16"
    >
      {/* Background */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(135deg, hsl(0 0% 7%) 0%, hsl(25 20% 9%) 100%)",
        }}
        aria-hidden="true"
      />
      {/* Warm glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 50% 100% at 90% 50%, hsl(38 60% 40% / 0.18) 0%, transparent 65%)",
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-7 p-7 md:p-10">

        {/* Left */}
        <div className="flex flex-col gap-4 max-w-sm">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-primary/15 border border-primary/25 flex items-center justify-center">
              <Sparkles size={14} className="text-primary" aria-hidden="true" />
            </div>
            <span className="text-[10px] uppercase tracking-widest text-primary font-medium">
              Bella Nosh Insiders
            </span>
          </div>

          <div>
            <h3 className="font-serif text-2xl md:text-3xl text-foreground leading-snug">
              Be the first to{" "}
              <em className="text-primary not-italic">experience it.</em>
            </h3>
            <p className="text-muted-foreground text-sm mt-2 leading-relaxed">
              Exclusive events, surprise lounge nights, and celebration offers — sent only to our inner circle.
            </p>
          </div>

          {/* Perks list */}
          <ul className="flex flex-col gap-1.5">
            {PERKS.map((perk) => (
              <li key={perk} className="flex items-center gap-2 text-sm text-muted-foreground">
                <span className="w-1 h-1 rounded-full bg-primary shrink-0" aria-hidden="true" />
                {perk}
              </li>
            ))}
          </ul>
        </div>

        {/* Right: CTA */}
        <div className="flex flex-col gap-3 w-full md:w-auto shrink-0">
          <a
            href={waUrl}
            target="_blank"
            rel="noopener noreferrer"
            data-testid="footer-vip-whatsapp"
            className="flex items-center justify-center gap-2.5 px-7 py-4 rounded-xl text-sm font-semibold text-white tracking-wide transition-all focus:outline-none"
            style={{ background: "#25d366" }}
          >
            <MessageCircle size={15} aria-hidden="true" />
            Join on WhatsApp
          </a>
          <p className="text-[10px] text-muted-foreground/50 text-center">
            No spam · Just exclusive Bella Nosh moments · Unsub anytime
          </p>
        </div>
      </div>
    </motion.div>
  );
}
