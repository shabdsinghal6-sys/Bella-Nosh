/**
 * WhatsAppInquiryDrawer
 *
 * Mobile: full-width bottom sheet, slides up.
 * Desktop: floating card anchored bottom-right above the FAB.
 */

import { useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, MessageCircle, Clock } from "lucide-react";
import { WA_PRESETS, buildPresetUrl, trackWAClick } from "./whatsappPresets";

interface Props {
  open: boolean;
  onClose: () => void;
}

export function WhatsAppInquiryDrawer({ open, onClose }: Props) {
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [open, onClose]);

  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const handlePresetClick = (presetId: string, url: string) => {
    trackWAClick(presetId);
    window.open(url, "_blank", "noopener,noreferrer");
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* ── Backdrop (mobile only) ───────────────────────────── */}
          <motion.div
            key="wa-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 z-[59] bg-black/60 backdrop-blur-sm md:hidden"
            aria-hidden="true"
          />

          {/* ── Panel ────────────────────────────────────────────── */}
          <motion.div
            key="wa-drawer"
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label="WhatsApp inquiry — choose a topic"
            data-testid="wa-inquiry-drawer"
            initial={{ opacity: 0, y: "100%" }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: "100%" }}
            transition={{ type: "spring", stiffness: 360, damping: 36 }}
            className={[
              "fixed z-[60]",
              // Mobile: full-width sheet from bottom
              "bottom-0 left-0 right-0 rounded-t-2xl max-h-[88dvh] overflow-y-auto",
              // Desktop: anchored above the FAB on the right
              "md:bottom-[88px] md:left-auto md:right-6 md:w-[400px] md:rounded-2xl md:max-h-[calc(100dvh-120px)]",
            ].join(" ")}
            style={{
              background: "hsl(0 0% 7%)",
              border: "1px solid hsl(0 0% 100% / 0.10)",
              boxShadow: "0 24px 64px hsl(0 0% 0% / 0.55), 0 0 0 1px hsl(0 0% 100% / 0.06)",
            }}
          >
            {/* Drag handle — mobile only */}
            <div className="md:hidden flex justify-center pt-3 pb-1">
              <div className="w-10 h-1 rounded-full bg-white/20" />
            </div>

            {/* Header */}
            <div className="flex items-start justify-between px-5 pt-4 pb-4 border-b border-white/8">
              <div className="flex items-center gap-3">
                <div
                  className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
                  style={{ background: "#25D366" }}
                >
                  <MessageCircle size={17} className="text-white" aria-hidden="true" />
                </div>
                <div>
                  <h2 className="font-serif text-[1.1rem] text-white leading-tight">
                    Chat with Bella Nosh
                  </h2>
                  <div className="flex items-center gap-1.5 mt-0.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#25d366] animate-pulse" aria-hidden="true" />
                    <span className="text-[10px] uppercase tracking-widest text-white/45">
                      Responds within 1 hour
                    </span>
                  </div>
                </div>
              </div>

              <button
                onClick={onClose}
                aria-label="Close WhatsApp inquiry panel"
                className="w-8 h-8 rounded-lg flex items-center justify-center text-white/40 hover:text-white/80 hover:bg-white/8 transition-colors focus:outline-none mt-0.5 shrink-0"
              >
                <X size={16} aria-hidden="true" />
              </button>
            </div>

            {/* Body */}
            <div className="px-5 py-5 flex flex-col gap-2.5">
              <p className="text-[11px] uppercase tracking-widest text-white/35 font-medium mb-1">
                What can we help you with?
              </p>

              {WA_PRESETS.map((preset, i) => {
                const url = buildPresetUrl(preset);
                return (
                  <motion.button
                    key={preset.id}
                    initial={{ opacity: 0, x: 12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: i * 0.05 }}
                    onClick={() => handlePresetClick(preset.id, url)}
                    data-testid={`wa-preset-${preset.id}`}
                    className="group w-full flex items-center gap-4 px-4 py-3.5 rounded-xl text-left transition-all duration-150 focus:outline-none"
                    style={{
                      background: "hsl(0 0% 100% / 0.04)",
                      border: "1px solid hsl(0 0% 100% / 0.07)",
                    }}
                    onMouseEnter={(e) => {
                      (e.currentTarget as HTMLButtonElement).style.background =
                        "hsl(0 0% 100% / 0.08)";
                      (e.currentTarget as HTMLButtonElement).style.borderColor =
                        "hsl(133 69% 49% / 0.22)";
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget as HTMLButtonElement).style.background =
                        "hsl(0 0% 100% / 0.04)";
                      (e.currentTarget as HTMLButtonElement).style.borderColor =
                        "hsl(0 0% 100% / 0.07)";
                    }}
                  >
                    {/* Emoji */}
                    <span className="text-xl shrink-0 w-8 text-center" aria-hidden="true">
                      {preset.emoji}
                    </span>

                    {/* Text */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-[0.875rem] font-medium text-white leading-tight">
                          {preset.label}
                        </span>
                        {preset.badge && (
                          <span
                            className="text-[9px] uppercase tracking-wider font-semibold px-1.5 py-0.5 rounded-full"
                            style={{
                              background: "hsl(133 69% 49% / 0.15)",
                              color: "#25d366",
                            }}
                          >
                            {preset.badge}
                          </span>
                        )}
                      </div>
                      <p className="text-[11px] text-white/40 mt-0.5 truncate">{preset.sublabel}</p>
                    </div>

                    {/* Arrow */}
                    <span className="text-white/25 group-hover:text-[#25d366] transition-colors duration-150 text-sm shrink-0">
                      →
                    </span>
                  </motion.button>
                );
              })}
            </div>

            {/* Footer */}
            <div className="px-5 pb-6 pt-1 flex items-center justify-center gap-2 text-[11px] text-white/30">
              <Clock size={10} aria-hidden="true" />
              <span>Mon – Sun · 2 PM – 11:30 PM · Murthal Road, Sonipat</span>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
