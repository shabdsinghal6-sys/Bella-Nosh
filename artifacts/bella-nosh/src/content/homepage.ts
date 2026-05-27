/**
 * Bella Nosh — Homepage Content
 *
 * Hero copy, announcement banner, social proof stats, experience categories,
 * menu hero, and Instagram social cues — all editable from one place.
 */

import type {
  HeroConfig,
  SocialProofItem,
  ExperienceCategory,
  InstagramSocialCue,
  AnnouncementBanner,
} from "./types";

// ── Announcement Banner ───────────────────────────────────────────────────────
// Set `enabled: false` to hide the banner site-wide.

export const ANNOUNCEMENT_BANNER: AnnouncementBanner = {
  enabled: false,
  message: "🎉 Friday Lounge Nights are back! Reserve your spot now.",
  cta: "Book a Table",
  ctaHref: "#reservation",
  dismissible: true,
};

// ── Hero ──────────────────────────────────────────────────────────────────────

export const HERO: HeroConfig = {
  image:
    "https://images.unsplash.com/photo-1514933651103-005eec06c04b?q=80&w=2800&auto=format&fit=crop",
  imageAlt: "Bella Nosh lounge interior — warm ambient lighting",
  headline: "The city's most",
  headlineAccent: "talked-about table.",
  subheadline:
    "Immersive dining, curated cocktails, and an atmosphere designed to be experienced — not just photographed.",
};

// ── Hero trust strip ──────────────────────────────────────────────────────────

export const HERO_TRUST_SIGNALS = [
  { value: "50K+",          label: "guests hosted",  iconType: "users" },
  { value: "2 PM – 11:30 PM", label: "Open daily",  iconType: "clock" },
] as const;

// ── Social proof bar (below hero fold) ───────────────────────────────────────

export const SOCIAL_PROOF_ITEMS: SocialProofItem[] = [
  {
    icon: "star",
    value: "4.6★",
    label: "Google Rating",
    sub: "1,000+ verified reviews",
  },
  {
    icon: "users",
    value: "50K+",
    label: "Happy Guests",
    sub: "And counting",
  },
  {
    icon: "party",
    value: "300+",
    label: "Events Hosted",
    sub: "Birthdays · Corporates · Dates",
  },
  {
    icon: "pin",
    value: "#1",
    label: "Café in Sonipat",
    sub: "Murthal Road, Rajiv Gandhi Colony",
  },
];

// ── Experience categories (bento grid) ───────────────────────────────────────

export const EXPERIENCE_CATEGORIES: ExperienceCategory[] = [
  {
    image:
      "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=1400&auto=format&fit=crop",
    imageAlt: "Romantic candlelit dinner setting",
    eyebrow: "Date Nights",
    headline: "Set the mood. Make it unforgettable.",
    description:
      "Warm lighting, curated plating, and an atmosphere built for two. Every detail designed to make your night feel cinematic.",
    cta: "Reserve for Two",
    ctaTarget: "reservation",
    featured: true,
  },
  {
    image:
      "https://images.unsplash.com/photo-1527529482837-4698179dc6ce?q=80&w=900&auto=format&fit=crop",
    imageAlt: "Birthday celebration with lights and cake",
    eyebrow: "Birthday Celebrations",
    headline: "Celebrate louder.",
    description:
      "Custom setups, surprise decor, and a vibe that makes every birthday feel like a moment.",
    cta: "Plan Your Birthday",
    ctaTarget: "reservation",
  },
  {
    image:
      "https://images.unsplash.com/photo-1529543544282-ea669407fca3?q=80&w=900&auto=format&fit=crop",
    imageAlt: "Group of friends laughing at a restaurant",
    eyebrow: "Group Hangouts",
    headline: "Your crew deserves a table this good.",
    description:
      "Long tables, big energy, and a menu that keeps everyone happy. Farewells, reunions, celebrations — we've got you.",
    cta: "Book a Group Table",
    ctaTarget: "reservation",
  },
  {
    image:
      "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?q=80&w=900&auto=format&fit=crop",
    imageAlt: "Live music performance at a lounge",
    eyebrow: "Social Nights",
    headline: "When the night takes over.",
    description:
      "Live sets, ambient beats, and an energy that builds as the evening does. Come early. Stay late.",
    cta: "See Upcoming Nights",
    ctaTarget: "events",
  },
  {
    image:
      "https://images.unsplash.com/photo-1559329007-40df8a9345d8?q=80&w=900&auto=format&fit=crop",
    imageAlt: "Couple enjoying a premium dining experience",
    eyebrow: "Couple Experiences",
    headline: "More than dinner. A whole moment.",
    description:
      "Private corner tables, romantic plating, and the kind of atmosphere you only find here in Sonipat.",
    cta: "Make It Special",
    ctaTarget: "reservation",
  },
  {
    image:
      "https://images.unsplash.com/photo-1565958011703-44f9829ba187?q=80&w=900&auto=format&fit=crop",
    imageAlt: "Artfully plated premium dish",
    eyebrow: "Premium Dining",
    headline: "Food worth dressing up for.",
    description:
      "Signature dishes, chef-crafted specials, and a dining experience that rivals anything in the city.",
    cta: "View the Menu",
    ctaTarget: "menu",
  },
];

// ── Menu featured hero ────────────────────────────────────────────────────────

export const MENU_HERO = {
  image:
    "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?q=80&w=1600&auto=format&fit=crop",
  imageAlt: "Bella Nosh signature dish presentation",
  badge: "Most Ordered Tonight",
  headline: "Loaded Bella Fries",
  headlineAccent: "& more cravings.",
  description:
    "Crafted for your cravings. Curated for the 'gram. Every dish at Bella Nosh is a moment — Murthal Road's most talked-about kitchen.",
  cta: "Explore the full menu",
} as const;

// ── Instagram section ─────────────────────────────────────────────────────────

export const INSTAGRAM_SOCIAL_CUES: InstagramSocialCue[] = [
  { value: "4.2K+", label: "Posts tagged" },
  { value: "18K+",  label: "Reel views this week" },
  { value: "Most",  label: "Tagged café in Sonipat" },
];

// ── Events section social proof ───────────────────────────────────────────────

export const EVENTS_SOCIAL_PROOF = [
  { icon: "PartyPopper", value: "300+", label: "Events hosted" },
  { icon: "Star",        value: "4.6★", label: "Event rating" },
  { icon: "Users",       value: "98%",  label: "Would recommend" },
] as const;
