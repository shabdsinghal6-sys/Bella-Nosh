/**
 * Shared smooth-scroll utility.
 * Used across HeroSection, ExperienceSection, FeaturedMenuSection, and any
 * component that needs to scroll to a page section by its element ID.
 */
export function scrollToSection(id: string): void {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
}
