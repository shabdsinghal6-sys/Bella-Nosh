import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { BellaButton } from "@/components/bella/BellaButton";
import { MessageCircle } from "lucide-react";

interface NavLink {
  label: string;
  anchor: string;
}

interface NavMobileMenuProps {
  open: boolean;
  links: NavLink[];
  activeAnchor: string;
  onLinkClick: (anchor: string) => void;
  onReserve: () => void;
  onWhatsApp: () => void;
}

export function NavMobileMenu({
  open,
  links,
  activeAnchor,
  onLinkClick,
  onReserve,
  onWhatsApp,
}: NavMobileMenuProps) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-40 md:hidden flex flex-col"
          style={{ background: "hsl(0 0% 5% / 0.97)" }}
          aria-modal="true"
          role="dialog"
          aria-label="Mobile navigation menu"
        >
          {/* Subtle warm texture overlay */}
          <div
            className="absolute inset-0 opacity-5 pointer-events-none"
            style={{
              backgroundImage:
                "radial-gradient(ellipse 60% 50% at 50% 100%, hsl(30,40%,30%) 0%, transparent 70%)",
            }}
            aria-hidden="true"
          />

          {/* Nav links — vertically centered */}
          <div className="flex flex-col items-start justify-center flex-1 gap-1 px-8 pt-24 pb-6">
            {links.map((link, i) => {
              const isActive = activeAnchor === link.anchor;
              return (
                <motion.button
                  key={link.anchor}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.055 + 0.08, duration: 0.3, ease: "easeOut" }}
                  onClick={() => onLinkClick(link.anchor)}
                  data-testid={`nav-mobile-link-${link.anchor}`}
                  className={cn(
                    "font-serif text-[2.4rem] leading-tight py-1.5 transition-colors duration-200 focus:outline-none",
                    isActive ? "text-primary" : "text-foreground/90 hover:text-primary"
                  )}
                >
                  {link.label}
                </motion.button>
              );
            })}

            {/* Divider */}
            <motion.div
              initial={{ opacity: 0, scaleX: 0 }}
              animate={{ opacity: 1, scaleX: 1 }}
              transition={{ delay: 0.38, duration: 0.4, ease: "easeOut" }}
              className="w-12 h-px bg-border/50 my-5 origin-left"
              aria-hidden="true"
            />

            {/* Location + hours */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.44 }}
              className="flex flex-col gap-1"
            >
              <p className="text-muted-foreground text-[11px] uppercase tracking-widest font-medium">
                Sonipat, Haryana
              </p>
              <p className="text-muted-foreground/60 text-[11px] uppercase tracking-widest">
                Open daily · 2 PM – 11:30 PM
              </p>
            </motion.div>
          </div>

          {/* Bottom CTA strip */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.35 }}
            className="px-6 pb-10 pt-4 border-t border-border/30 flex flex-col gap-3"
          >
            <BellaButton
              size="lg"
              className="w-full h-13 text-[0.9rem] font-medium"
              onClick={onReserve}
              data-testid="nav-mobile-reserve-btn"
            >
              Reserve a Table
            </BellaButton>

            <button
              onClick={onWhatsApp}
              data-testid="nav-mobile-whatsapp-btn"
              className="flex items-center justify-center gap-2.5 w-full h-11 rounded-md border border-border/40 text-foreground/70 hover:text-foreground hover:border-border/70 transition-colors text-sm font-medium focus:outline-none"
            >
              <MessageCircle size={15} className="text-green-400/80" aria-hidden="true" />
              Quick enquiry on WhatsApp
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
