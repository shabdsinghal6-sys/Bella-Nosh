/**
 * Bella Nosh — Cinematic Media Content
 *
 * Property tour scenes, night ambience data, and reel media.
 * Swap image/video URLs here to update the entire cinematic experience.
 *
 * To add video support: set `videoUrl` on any scene with a hosted MP4 URL.
 * The component will auto-play muted video and fall back to the image.
 */

// ── Types ─────────────────────────────────────────────────────────────────────

export interface TourScene {
  id: string;
  number: string;
  label: string;
  eyebrow: string;
  headline: string;
  body: string;
  emotion: string;
  image: string;
  imageAlt: string;
  videoUrl?: string;
}

export interface AmbienceScene {
  id: string;
  src: string;
  alt: string;
  caption: string;
  span?: "normal" | "wide";
}

export interface AmbienceStat {
  value: string;
  label: string;
}

// ── Property Tour Scenes ──────────────────────────────────────────────────────

export const PROPERTY_TOUR_SCENES: TourScene[] = [
  {
    id: "lounge",
    number: "01",
    label: "The Lounge",
    eyebrow: "The Main Space",
    headline: "Designed to make you stay longer than you planned.",
    body: "Warm amber lights, curated seating, and a layout that keeps the energy moving without ever feeling rushed. This is the space Sonipat has been talking about.",
    emotion: "Warm · Immersive",
    image:
      "https://images.unsplash.com/photo-1514933651103-005eec06c04b?q=80&w=1600&auto=format&fit=crop",
    imageAlt: "Bella Nosh main lounge — warm ambient lighting and premium seating",
  },
  {
    id: "private-dining",
    number: "02",
    label: "Private Dining",
    eyebrow: "Intimate Corners",
    headline: "The table that makes an evening feel like an occasion.",
    body: "Private cabins, soft lighting, and a setting where every detail — from the glassware to the music — is dialled in for the moment you're trying to create.",
    emotion: "Intimate · Premium",
    image:
      "https://images.unsplash.com/photo-1559329007-40df8a9345d8?q=80&w=1600&auto=format&fit=crop",
    imageAlt: "Romantic private dining setup at Bella Nosh",
  },
  {
    id: "the-bar",
    number: "03",
    label: "The Bar Station",
    eyebrow: "Craft Drinks",
    headline: "Where every order is worth photographing.",
    body: "Signature mocktails poured with intention. From the Blue Lagoon to the Virgin Mojito — each drink is built for the moment and designed for the feed.",
    emotion: "Vibrant · Craft",
    image:
      "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?q=80&w=1600&auto=format&fit=crop",
    imageAlt: "Handcrafted mocktails at the Bella Nosh bar station",
  },
  {
    id: "celebrations",
    number: "04",
    label: "Event Space",
    eyebrow: "Private Events",
    headline: "The whole venue transforms for your occasion.",
    body: "Full floral setups, themed décor, private section hire, and a team that's hosted 300+ events and knows what unforgettable actually looks like.",
    emotion: "Festive · Exclusive",
    image:
      "https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?q=80&w=1600&auto=format&fit=crop",
    imageAlt: "Private event celebration setup at Bella Nosh",
  },
];

// ── Night Ambience ────────────────────────────────────────────────────────────

export const NIGHT_AMBIENCE_HEADLINE = "The night version of Bella Nosh";
export const NIGHT_AMBIENCE_ACCENT = "hits different.";
export const NIGHT_AMBIENCE_BODY =
  "As the evening deepens, the energy shifts. Lights warm, voices rise, and the space becomes something else entirely — a lounge, a social spot, a celebration. This is when Bella Nosh earns its reputation.";

export const NIGHT_AMBIENCE_STATS: AmbienceStat[] = [
  { value: "9:30 PM", label: "Peak hours daily" },
  { value: "50K+",   label: "Nights hosted" },
  { value: "Fri–Sun", label: "Maximum energy" },
  { value: "11:30 PM", label: "Last orders" },
];

export const NIGHT_AMBIENCE_SCENES: AmbienceScene[] = [
  {
    id: "crowd",
    src: "https://images.unsplash.com/photo-1470337458703-46ad1756a187?q=80&w=1400&auto=format&fit=crop",
    alt: "Bella Nosh lounge at night — full crowd energy",
    caption: "The lounge at peak hours",
    span: "wide",
  },
  {
    id: "drinks-night",
    src: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?q=80&w=900&auto=format&fit=crop",
    alt: "Blue Lagoon mocktail glowing under lounge lights",
    caption: "Crafted for the night",
  },
  {
    id: "celebration-night",
    src: "https://images.unsplash.com/photo-1527529482837-4698179dc6ce?q=80&w=900&auto=format&fit=crop",
    alt: "Birthday celebration in Bella Nosh after dark",
    caption: "Every celebration, amplified",
  },
  {
    id: "ambience",
    src: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?q=80&w=900&auto=format&fit=crop",
    alt: "Warm lounge ambience at night",
    caption: "The atmosphere that stays with you",
  },
];
