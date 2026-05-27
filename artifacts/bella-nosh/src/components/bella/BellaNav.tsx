import { useState, useEffect, useCallback } from "react";
import { cn } from "@/lib/utils";
import { Menu, X } from "lucide-react";
import { BellaButton } from "./BellaButton";
import { NavLogo } from "@/components/nav/NavLogo";
import { NavDesktopLinks } from "@/components/nav/NavDesktopLinks";
import { NavMobileMenu } from "@/components/nav/NavMobileMenu";

const NAV_LINKS = [
  { label: "Experience", anchor: "experience" },
  { label: "The Menu", anchor: "menu" },
  { label: "Events", anchor: "events" },
  { label: "Gallery", anchor: "gallery" },
  { label: "Contact", anchor: "contact" },
];

const WHATSAPP_URL = "https://wa.me/919050900233";

function scrollTo(anchor: string) {
  document.getElementById(anchor)?.scrollIntoView({ behavior: "smooth" });
}

export function BellaNav() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeAnchor, setActiveAnchor] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  /* Scroll state — compact navbar after 40px */
  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* Active section tracking via IntersectionObserver */
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActiveAnchor(e.target.id);
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    NAV_LINKS.forEach(({ anchor }) => {
      const el = document.getElementById(anchor);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  /* Lock body scroll while mobile menu is open */
  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileMenuOpen]);

  const handleLinkClick = useCallback((anchor: string) => {
    scrollTo(anchor);
    setMobileMenuOpen(false);
  }, []);

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-out border-b",
          isScrolled
            ? "bg-background/88 backdrop-blur-lg border-border/50 py-3 shadow-sm"
            : "bg-transparent border-transparent py-5"
        )}
      >
        <div className="max-w-7xl mx-auto px-5 md:px-8 flex items-center justify-between gap-6">
          <NavLogo scrolled={isScrolled} onClick={() => scrollTo("hero")} />

          <NavDesktopLinks
            links={NAV_LINKS}
            activeAnchor={activeAnchor}
            onLinkClick={handleLinkClick}
          />

          {/* Desktop reservation CTA */}
          <div className="hidden md:flex items-center gap-3 shrink-0">
            <BellaButton
              variant="cinematic"
              size="sm"
              onClick={() => scrollTo("reservation")}
              data-testid="nav-reserve-btn"
            >
              Reservations
            </BellaButton>
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden relative z-50 p-2 -mr-2 text-foreground focus:outline-none"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-menu"
            data-testid="nav-mobile-toggle"
          >
            {mobileMenuOpen
              ? <X size={22} strokeWidth={1.75} />
              : <Menu size={22} strokeWidth={1.75} />
            }
          </button>
        </div>
      </header>

      <NavMobileMenu
        open={mobileMenuOpen}
        links={NAV_LINKS}
        activeAnchor={activeAnchor}
        onLinkClick={handleLinkClick}
        onReserve={() => handleLinkClick("reservation")}
        onWhatsApp={() => {
          window.open(WHATSAPP_URL, "_blank", "noopener");
          setMobileMenuOpen(false);
        }}
      />
    </>
  );
}
