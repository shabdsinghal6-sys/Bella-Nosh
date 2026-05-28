/**
 * WhatsAppFAB — Sticky Floating Action Button
 *
 * Desktop: bottom-right, shows icon + label, toggles the inquiry drawer.
 * Mobile:  bottom-right above the StickyMobileCTA bar, icon only (larger tap target).
 *
 * When the drawer is open the button becomes an X (close) affordance.
 */

import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, X } from "lucide-react";

interface Props {
  open: boolean;
  onToggle: () => void;
}

export function WhatsAppFAB({ open, onToggle }: Props) {
  return (
    <motion.button
      onClick={onToggle}
      aria-label={open ? "Close WhatsApp inquiry" : "Open WhatsApp inquiry"}
      aria-expanded={open}
      aria-controls="wa-inquiry-drawer"
      data-testid="wa-fab"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ type: "spring", stiffness: 340, damping: 26, delay: 1.5 }}
      whileTap={{ scale: 0.93 }}
      className={[
        "fixed z-[61] flex items-center gap-2.5",
        "focus:outline-none focus-visible:ring-2 focus-visible:ring-white/40",
        "transition-colors duration-200",
        // Mobile: above sticky bar (72 px) + 12 px gap
        "bottom-[84px] right-4",
        // Desktop: standard bottom-right
        "md:bottom-6 md:right-6",
        // Size
        "h-[52px] rounded-full shadow-xl",
        "px-4 md:pl-4 md:pr-5",
        // Colour — green when closed, dark when open
        open
          ? "bg-[hsl(0_0%_14%)] border border-white/15 text-white/80 hover:bg-[hsl(0_0%_18%)]"
          : "bg-[#25D366] hover:bg-[#20bd5a] text-white",
      ].join(" ")}
      style={{
        boxShadow: open
          ? "0 8px 32px hsl(0 0% 0% / 0.45)"
          : "0 8px 32px hsl(133 69% 39% / 0.45), 0 0 0 4px hsl(133 69% 49% / 0.12)",
      }}
    >
      <AnimatePresence mode="wait" initial={false}>
        {open ? (
          <motion.span
            key="close"
            initial={{ rotate: -90, opacity: 0 }}
            animate={{ rotate: 0, opacity: 1 }}
            exit={{ rotate: 90, opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="flex items-center justify-center w-5 h-5 shrink-0"
          >
            <X size={18} aria-hidden="true" />
          </motion.span>
        ) : (
          <motion.span
            key="open"
            initial={{ rotate: 90, opacity: 0 }}
            animate={{ rotate: 0, opacity: 1 }}
            exit={{ rotate: -90, opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="flex items-center justify-center w-5 h-5 shrink-0"
          >
            {/* Pulse ring — only when closed */}
            <span className="relative">
              <span
                className="absolute inset-0 rounded-full animate-ping opacity-50"
                style={{ background: "hsl(133 69% 69% / 0.35)" }}
                aria-hidden="true"
              />
              <MessageCircle size={20} aria-hidden="true" />
            </span>
          </motion.span>
        )}
      </AnimatePresence>

      {/* Label — desktop only */}
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={open ? "close-label" : "open-label"}
          initial={{ opacity: 0, width: 0 }}
          animate={{ opacity: 1, width: "auto" }}
          exit={{ opacity: 0, width: 0 }}
          transition={{ duration: 0.18 }}
          className="hidden md:block text-sm font-semibold tracking-wide whitespace-nowrap overflow-hidden"
        >
          {open ? "Close" : "WhatsApp Us"}
        </motion.span>
      </AnimatePresence>
    </motion.button>
  );
}
