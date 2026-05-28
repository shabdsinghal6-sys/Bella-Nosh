import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { UtensilsCrossed, MessageCircle, Phone } from "lucide-react";
import { cn } from "@/lib/utils";

const WHATSAPP_URL = "https://wa.me/919050900233";
const CALL_URL = "tel:+919050900233";

interface StickyMobileCTAProps {
  hidden?: boolean;
  onWhatsAppClick?: () => void;
}

export function StickyMobileCTA({ hidden = false, onWhatsAppClick }: StickyMobileCTAProps) {
  const [pastHero, setPastHero] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const heroHeight = document.getElementById("hero")?.offsetHeight ?? 400;
      setPastHero(window.scrollY > heroHeight * 0.6);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const visible = pastHero && !hidden;

  const scrollToReservation = () => {
    document.getElementById("reservation")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          className="fixed bottom-0 left-0 right-0 z-50 md:hidden"
          aria-label="Quick actions"
          data-testid="sticky-mobile-cta"
        >
          {/* Top hairline border */}
          <div className="h-px bg-gradient-to-r from-transparent via-border/50 to-transparent" />

          <div
            className="flex items-stretch"
            style={{
              background: "hsl(0 0% 7% / 0.94)",
              backdropFilter: "blur(16px)",
              WebkitBackdropFilter: "blur(16px)",
              paddingBottom: "env(safe-area-inset-bottom, 0px)",
            }}
          >
            {/* Reserve — primary, takes most space */}
            <button
              onClick={scrollToReservation}
              data-testid="sticky-cta-reserve"
              className={cn(
                "flex-1 flex items-center justify-center gap-2 py-4 px-4",
                "bg-primary text-primary-foreground",
                "text-[13px] font-medium tracking-wide",
                "transition-opacity duration-150 active:opacity-80",
                "focus:outline-none"
              )}
              aria-label="Reserve a table"
            >
              <UtensilsCrossed size={14} aria-hidden="true" />
              Reserve a Table
            </button>

            {/* Divider */}
            <div className="w-px bg-white/8 self-stretch" aria-hidden="true" />

            {/* WhatsApp — opens inquiry drawer if callback provided, else direct link */}
            {onWhatsAppClick ? (
              <button
                onClick={onWhatsAppClick}
                data-testid="sticky-cta-whatsapp"
                className={cn(
                  "flex flex-col items-center justify-center gap-1 px-5 py-3",
                  "text-foreground/60 hover:text-foreground transition-colors duration-150",
                  "focus:outline-none active:bg-white/5"
                )}
                aria-label="WhatsApp enquiry"
              >
                <MessageCircle size={18} className="text-green-400/80" aria-hidden="true" />
                <span className="text-[9px] uppercase tracking-widest font-medium opacity-70">
                  WhatsApp
                </span>
              </button>
            ) : (
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="sticky-cta-whatsapp"
                className={cn(
                  "flex flex-col items-center justify-center gap-1 px-5 py-3",
                  "text-foreground/60 hover:text-foreground transition-colors duration-150",
                  "focus:outline-none active:bg-white/5"
                )}
                aria-label="WhatsApp enquiry"
              >
                <MessageCircle size={18} className="text-green-400/80" aria-hidden="true" />
                <span className="text-[9px] uppercase tracking-widest font-medium opacity-70">
                  WhatsApp
                </span>
              </a>
            )}

            {/* Divider */}
            <div className="w-px bg-white/8 self-stretch" aria-hidden="true" />

            {/* Call */}
            <a
              href={CALL_URL}
              data-testid="sticky-cta-call"
              className={cn(
                "flex flex-col items-center justify-center gap-1 px-5 py-3",
                "text-foreground/60 hover:text-foreground transition-colors duration-150",
                "focus:outline-none active:bg-white/5"
              )}
              aria-label="Call us"
            >
              <Phone size={18} className="text-primary/70" aria-hidden="true" />
              <span className="text-[9px] uppercase tracking-widest font-medium opacity-70">
                Call
              </span>
            </a>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
