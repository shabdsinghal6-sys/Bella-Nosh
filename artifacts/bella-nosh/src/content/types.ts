/**
 * Shared TypeScript interfaces and types for the Bella Nosh content system.
 * All domain-specific types live here to keep the architecture consistent.
 */

// ── Menu ─────────────────────────────────────────────────────────────────────

export type MenuCategory =
  | "Appetizers"
  | "Soups & Salads"
  | "Bar Nibbles"
  | "Main Course"
  | "Pasta"
  | "Pizza"
  | "Sandwiches & Burgers"
  | "Dim Sum"
  | "Breads & Rice"
  | "Platters"
  | "Mocktails"
  | "Shakes"
  | "Beverages"
  | "Desserts";

export type MenuBadge =
  | "Trending"
  | "Chef's Pick"
  | "Most Loved"
  | "New"
  | "Signature"
  | "Veg Special";

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: string;
  image?: string;
  category: MenuCategory;
  badge?: MenuBadge;
  veg: boolean;
  featured?: boolean;
  seasonal?: boolean;
}

// ── Events ───────────────────────────────────────────────────────────────────

export type EventType =
  | "Birthday"
  | "Date Night"
  | "Group Party"
  | "Corporate"
  | "Private Lounge";

export interface EventTypeItem {
  type: EventType;
  emoji: string;
  tagline: string;
  image: string;
  highlight: string;
}

export interface EventPackage {
  id: string;
  name: string;
  tier: "Silver" | "Gold" | "Premium";
  pricePerPerson: string;
  minGuests: number;
  tagline: string;
  features: string[];
  badge?: string;
  highlighted?: boolean;
}

export interface UpcomingEvent {
  id: string;
  title: string;
  date: string;
  eventType: EventType | string;
  bannerImage: string;
  bannerImageAlt: string;
  description: string;
  cta: string;
  ctaWhatsAppMsg?: string;
  pricingInfo?: string;
  featured?: boolean;
}

// ── Gallery ──────────────────────────────────────────────────────────────────

export type GalleryCategory =
  | "food"
  | "ambience"
  | "celebration"
  | "drinks"
  | "crowd"
  | "wedding"
  | "corporate"
  | "family"
  | "property"
  | "couple";

export interface ReelItem {
  id: string;
  thumbnail: string;
  alt: string;
  caption: string;
  likes: string;
  views: string;
  tag: string;
  instagramUrl?: string;
  videoUrl?: string;
  featured?: boolean;
}

export interface GalleryTile {
  id: string;
  src: string;
  alt: string;
  caption?: string;
  span: "small" | "tall" | "wide" | "large";
  category: GalleryCategory;
  videoUrl?: string;
  featured?: boolean;
}

// ── Reviews / Trust ───────────────────────────────────────────────────────────

export interface Review {
  id: string;
  quote: string;
  author: string;
  location: string;
  occasion: string;
  occasionEmoji: string;
  rating: 5 | 4;
  featured?: boolean;
  platform?: "Google" | "Zomato" | "JustDial";
  image?: string;
  instagramHandle?: string;
}

export interface ExperienceTile {
  id: string;
  label: string;
  sublabel: string;
  image: string;
  alt: string;
  emotion: string;
}

export interface AggregateRating {
  rating: number;
  reviewCount: string;
  platforms: string[];
  stats: Array<{ value: string; label: string }>;
}

// ── Config ────────────────────────────────────────────────────────────────────

export interface BusinessHours {
  day: string;
  hours: string;
}

export interface SocialLink {
  label: string;
  full: string;
  href: string;
  testId: string;
}

export interface QuickAction {
  id: string;
  label: string;
  icon: string;
  href: string;
  primary?: boolean;
}

// ── Homepage ──────────────────────────────────────────────────────────────────

export interface HeroConfig {
  image: string;
  imageAlt: string;
  headline: string;
  headlineAccent: string;
  subheadline: string;
}

export interface SocialProofItem {
  icon: "star" | "users" | "party" | "pin";
  value: string;
  label: string;
  sub: string;
}

export interface ExperienceCategory {
  image: string;
  imageAlt: string;
  eyebrow: string;
  headline: string;
  description: string;
  cta: string;
  ctaTarget: "reservation" | "events" | "menu";
  featured?: boolean;
}

export interface InstagramSocialCue {
  value: string;
  label: string;
}

export interface AnnouncementBanner {
  enabled: boolean;
  message: string;
  cta?: string;
  ctaHref?: string;
  dismissible?: boolean;
}

// ── SEO ───────────────────────────────────────────────────────────────────────

export interface SeoPage {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  localKeywords: string[];
  ogImage?: string;
  canonicalUrl?: string;
}

export interface SeoFaq {
  question: string;
  answer: string;
}

export interface SeoHeroContent {
  eyebrow: string;
  headline: string;
  headlineAccent?: string;
  subheadline: string;
  image: string;
  imageAlt: string;
  ctaLabel: string;
  ctaWhatsAppMsg?: string;
}

export interface SeoInternalLink {
  label: string;
  href: string;
  description: string;
  external?: boolean;
}

export interface SeoLandingPage {
  slug: string;
  metaTitle: string;
  metaDescription: string;
  targetKeyword: string;
  localKeywords: string[];
  ogImage: string;
  canonicalUrl?: string;
  hero: SeoHeroContent;
  introHeadline: string;
  introBody: string;
  faqs: SeoFaq[];
  internalLinks: SeoInternalLink[];
}
