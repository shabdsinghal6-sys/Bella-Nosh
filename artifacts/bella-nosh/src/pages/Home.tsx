import { HomeLayout } from "@/layouts/HomeLayout";
import { HeroSection } from "@/components/sections/HeroSection";
import { SocialProofBar } from "@/components/sections/SocialProofBar";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { FeaturedMenuSection } from "@/components/sections/FeaturedMenuSection";
import { EventsSection } from "@/components/sections/EventsSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { ReservationCTASection } from "@/components/sections/ReservationCTASection";
import { PropertyTourSection } from "@/components/sections/PropertyTourSection";
import { NightAmbienceSection } from "@/components/sections/NightAmbienceSection";
import { InstagramSection } from "@/components/sections/InstagramSection";
import { ContactSection } from "@/components/sections/ContactSection";

/**
 * Bella Nosh — Homepage
 *
 * Conversion hierarchy (top → bottom):
 *   1.  HeroSection            — Emotional hook + dual CTAs          [HIGH EMPHASIS]
 *   2.  SocialProofBar         — Trust strip (ratings, press, stats)  [COMPACT]
 *   3.  ExperienceSection      — Atmosphere + brand story             [SCROLL RETENTION]
 *   4.  FeaturedMenuSection    — Full menu with category tabs         [SCROLL RETENTION]
 *   5.  EventsSection          — Events + private hire + WhatsApp CTA [CONVERSION]
 *   6.  TestimonialsSection    — Guest reviews + press quotes         [TRUST BUILDING]
 *   7.  ReservationCTASection  — Full-width booking CTA               [CONVERSION-CRITICAL]
 *   ── Cinematic immersion (post-conversion discovery) ──────────────────────────
 *   8.  PropertyTourSection    — Cinematic property walkthrough       [IMMERSION]
 *   9.  NightAmbienceSection   — After-dark atmosphere showcase       [EMOTIONAL PULL]
 *   10. InstagramSection       — Social feed / visual proof           [SOCIAL PROOF]
 *   11. ContactSection         — Location, hours, map, WhatsApp       [COMPACT]
 *   12. SiteFooter             — Links, social, legal (in HomeLayout) [COMPACT]
 */
export default function Home() {
  return (
    <HomeLayout>
      <HeroSection />
      <SocialProofBar />
      <ExperienceSection />
      <FeaturedMenuSection />
      <EventsSection />
      <TestimonialsSection />
      <ReservationCTASection />
      <PropertyTourSection />
      <NightAmbienceSection />
      <InstagramSection />
      <ContactSection />
    </HomeLayout>
  );
}
