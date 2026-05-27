import { HomeLayout } from "@/layouts/HomeLayout";
import { HeroSection } from "@/components/sections/HeroSection";
import { SocialProofBar } from "@/components/sections/SocialProofBar";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { FeaturedMenuSection } from "@/components/sections/FeaturedMenuSection";
import { PropertyTourSection } from "@/components/sections/PropertyTourSection";
import { EventsSection } from "@/components/sections/EventsSection";
import { NightAmbienceSection } from "@/components/sections/NightAmbienceSection";
import { InstagramSection } from "@/components/sections/InstagramSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { ReservationCTASection } from "@/components/sections/ReservationCTASection";
import { ContactSection } from "@/components/sections/ContactSection";

/**
 * Bella Nosh — Homepage
 *
 * Conversion hierarchy (top → bottom):
 *   1.  HeroSection           — Emotional hook + dual CTAs          [HIGH EMPHASIS]
 *   2.  SocialProofBar        — Trust strip (ratings, press, stats)  [COMPACT]
 *   3.  ExperienceSection     — Atmosphere + brand story             [SCROLL RETENTION]
 *   4.  FeaturedMenuSection   — Signature dishes preview             [SCROLL RETENTION]
 *   5.  PropertyTourSection   — Cinematic property walkthrough       [IMMERSION]
 *   6.  EventsSection         — Events + private hire + WhatsApp CTA [CONVERSION]
 *   7.  NightAmbienceSection  — After-dark atmosphere showcase       [EMOTIONAL PULL]
 *   8.  InstagramSection      — Social feed / visual proof           [SCROLL RETENTION]
 *   9.  TestimonialsSection   — Guest reviews + press quotes         [TRUST BUILDING]
 *   10. ReservationCTASection — Full-width booking CTA               [CONVERSION-CRITICAL]
 *   11. ContactSection        — Location, hours, map, WhatsApp       [COMPACT]
 *   12. SiteFooter            — Links, social, legal (in HomeLayout) [COMPACT]
 */
export default function Home() {
  return (
    <HomeLayout>
      <HeroSection />
      <SocialProofBar />
      <ExperienceSection />
      <FeaturedMenuSection />
      <PropertyTourSection />
      <EventsSection />
      <NightAmbienceSection />
      <InstagramSection />
      <TestimonialsSection />
      <ReservationCTASection />
      <ContactSection />
    </HomeLayout>
  );
}
