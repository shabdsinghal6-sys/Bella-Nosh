import { useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import type { GalleryTile } from "@/content/gallery";

interface GalleryLightboxProps {
  items: GalleryTile[];
  activeIndex: number | null;
  onClose: () => void;
  onNavigate: (index: number) => void;
}

export function GalleryLightbox({
  items,
  activeIndex,
  onClose,
  onNavigate,
}: GalleryLightboxProps) {
  const isOpen = activeIndex !== null;
  const active = activeIndex !== null ? items[activeIndex] : null;

  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);

  const goPrev = useCallback(() => {
    if (activeIndex === null) return;
    onNavigate(activeIndex === 0 ? items.length - 1 : activeIndex - 1);
  }, [activeIndex, items.length, onNavigate]);

  const goNext = useCallback(() => {
    if (activeIndex === null) return;
    onNavigate(activeIndex === items.length - 1 ? 0 : activeIndex + 1);
  }, [activeIndex, items.length, onNavigate]);

  /* Keyboard navigation */
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") goPrev();
      if (e.key === "ArrowRight") goNext();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isOpen, goPrev, goNext, onClose]);

  /* Body scroll lock */
  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [isOpen]);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
    touchStartY.current = e.touches[0].clientY;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null || touchStartY.current === null) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    const dy = e.changedTouches[0].clientY - touchStartY.current;
    if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 48) {
      dx < 0 ? goNext() : goPrev();
    }
    touchStartX.current = null;
    touchStartY.current = null;
  };

  return (
    <AnimatePresence>
      {isOpen && active && (
        <motion.div
          key="lightbox-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-[200] flex items-center justify-center"
          style={{ background: "rgba(0,0,0,0.94)" }}
          onClick={onClose}
        >
          {/* Inner content — stop propagation so clicking image/nav doesn't close */}
          <div
            className="relative flex flex-col items-center w-full h-full"
            onClick={(e) => e.stopPropagation()}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            {/* Close button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 flex items-center justify-center transition-colors duration-200 focus:outline-none"
              aria-label="Close gallery"
            >
              <X size={18} className="text-white" />
            </button>

            {/* Counter */}
            <div className="absolute top-5 left-1/2 -translate-x-1/2 z-10">
              <span className="text-[11px] text-white/50 tracking-widest uppercase">
                {(activeIndex ?? 0) + 1} / {items.length}
              </span>
            </div>

            {/* Image */}
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.2 }}
                className="flex items-center justify-center flex-1 w-full px-14 md:px-20 py-16"
              >
                <img
                  src={active.src}
                  alt={active.alt}
                  className="max-w-full max-h-[78vh] object-contain rounded-xl shadow-2xl"
                  draggable={false}
                />
              </motion.div>
            </AnimatePresence>

            {/* Caption */}
            <div className="absolute bottom-0 left-0 right-0 pb-6 flex flex-col items-center gap-1.5 px-8">
              {(active.caption || active.alt) && (
                <p className="text-white/80 text-sm text-center max-w-md">
                  {active.caption ?? active.alt}
                </p>
              )}
              <span className="text-[10px] uppercase tracking-widest text-white/30 font-medium capitalize">
                {active.category}
              </span>
            </div>

            {/* Prev arrow */}
            <button
              onClick={goPrev}
              className={cn(
                "absolute left-2 md:left-5 top-1/2 -translate-y-1/2 z-10",
                "w-10 h-10 md:w-12 md:h-12 rounded-full",
                "bg-white/10 hover:bg-white/20 border border-white/15",
                "flex items-center justify-center transition-colors duration-200 focus:outline-none"
              )}
              aria-label="Previous image"
            >
              <ChevronLeft size={20} className="text-white" />
            </button>

            {/* Next arrow */}
            <button
              onClick={goNext}
              className={cn(
                "absolute right-2 md:right-5 top-1/2 -translate-y-1/2 z-10",
                "w-10 h-10 md:w-12 md:h-12 rounded-full",
                "bg-white/10 hover:bg-white/20 border border-white/15",
                "flex items-center justify-center transition-colors duration-200 focus:outline-none"
              )}
              aria-label="Next image"
            >
              <ChevronRight size={20} className="text-white" />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
