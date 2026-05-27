import { HeroBackground } from "@/components/hero/HeroBackground";
import { HeroEyebrow } from "@/components/hero/HeroEyebrow";
import { HeroHeadline } from "@/components/hero/HeroHeadline";
import { HeroCTAGroup } from "@/components/hero/HeroCTAGroup";
import { HeroTrustStrip } from "@/components/hero/HeroTrustStrip";
import { HeroScrollCue } from "@/components/hero/HeroScrollCue";
import { scrollToSection } from "@/lib/scroll";
import { HERO } from "@/content/homepage";
import { CONTACT } from "@/content/config";

export function HeroSection() {
  return (
    <section
      id="hero"
      data-testid="section-hero"
      aria-label="Bella Nosh hero"
      className="relative w-full overflow-hidden"
      style={{ height: "100dvh", minHeight: "680px" }}
    >
      <HeroBackground src={HERO.image} alt={HERO.imageAlt} />

      {/* Content — bottom-anchored within the safe zone below the fixed nav (88px) */}
      <div className="absolute inset-x-0 bottom-0 z-20 flex flex-col justify-end" style={{ top: "88px" }}>
        <div className="w-full max-w-7xl mx-auto px-5 sm:px-8 pb-10 md:pb-14 lg:pb-20">
          <div className="max-w-2xl flex flex-col gap-0">
            <HeroEyebrow />
            <HeroHeadline />

            <div className="mt-8 md:mt-9">
              <HeroCTAGroup
                onReserve={() => scrollToSection("reservation")}
                onBookEvent={() => scrollToSection("events")}
                onWhatsApp={() => window.open(CONTACT.whatsAppUrl, "_blank", "noopener")}
              />
            </div>

            <div className="mt-7">
              <HeroTrustStrip />
            </div>
          </div>
        </div>
      </div>

      <HeroScrollCue />
    </section>
  );
}
