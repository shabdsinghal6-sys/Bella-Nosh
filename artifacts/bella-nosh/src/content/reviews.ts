/**
 * Bella Nosh — Reviews & Trust Content
 *
 * Guest reviews, experience tiles, and aggregate rating data.
 * Add/edit reviews here — they populate the testimonials section.
 *
 * Fields per review:
 *   id             — unique slug
 *   quote          — review text
 *   author         — customer name
 *   location       — city/area
 *   occasion       — visit type label
 *   occasionEmoji  — emoji for the occasion
 *   rating         — 4 or 5 stars
 *   platform       — "Google" | "Zomato" | "JustDial"
 *   featured       — true = shown as the hero review (only one should be true)
 *   image          — optional customer/avatar photo URL
 *   instagramHandle — optional e.g. "@aryan_eats"
 */

import type { Review, ExperienceTile, AggregateRating } from "./types";

export { type Review, type ExperienceTile, type AggregateRating };

export const REVIEWS: Review[] = [
  {
    id: "priya-birthday",
    quote:
      "Celebrated my 21st here and honestly — nothing else in Sonipat comes close. The setup, the lights, the food. My friends still talk about that night months later.",
    author: "Priya S.",
    location: "Sonipat",
    occasion: "Birthday",
    occasionEmoji: "🎂",
    rating: 5,
    featured: true,
    platform: "Google",
  },
  {
    id: "rahul-date",
    quote:
      "Bhai yaar, felt like a 5-star Delhi experience right here in Sonipat. Came for a date night and left completely blown away. We're already planning the next one.",
    author: "Rahul K.",
    location: "Rohtak",
    occasion: "Date Night",
    occasionEmoji: "🕯️",
    rating: 5,
    platform: "Google",
  },
  {
    id: "anjali-group",
    quote:
      "Booked for a farewell of 14 people — the team handled everything perfectly. Food was incredible, vibe kept everyone going all evening. 10/10 would book again.",
    author: "Anjali M.",
    location: "Sonipat",
    occasion: "Group Gathering",
    occasionEmoji: "🥂",
    rating: 5,
    platform: "Zomato",
  },
  {
    id: "aryan-blogger",
    quote:
      "Every time I visit it hits different. The lounge at night is something else. As a food blogger covering Haryana's dining scene — Bella Nosh is the benchmark.",
    author: "Aryan T.",
    location: "Panipat",
    occasion: "Regular Visit",
    occasionEmoji: "⭐",
    rating: 5,
    platform: "JustDial",
    instagramHandle: "@aryan_eats",
  },
  {
    id: "sneha-anniversary",
    quote:
      "Surprised my husband for our anniversary. The staff decorated the table without being asked — it felt genuinely personal. A rare thing in dining today.",
    author: "Sneha R.",
    location: "Sonipat",
    occasion: "Anniversary",
    occasionEmoji: "💍",
    rating: 5,
    platform: "Google",
  },
  {
    id: "karan-corporate",
    quote:
      "Used to think Murthal was only about paranthas. Bella Nosh changed that entirely. Brought our whole startup team — the private lounge setup was perfect.",
    author: "Karan V.",
    location: "Delhi NCR",
    occasion: "Corporate",
    occasionEmoji: "💼",
    rating: 5,
    platform: "Google",
  },
];

export const EXPERIENCE_TILES: ExperienceTile[] = [
  {
    id: "birthday",
    label: "Birthday Nights",
    sublabel: "Private setups, surprise moments",
    image:
      "https://images.unsplash.com/photo-1527529482837-4698179dc6ce?q=80&w=600&auto=format&fit=crop",
    alt: "Birthday celebration at Bella Nosh",
    emotion: "Unforgettable",
  },
  {
    id: "date",
    label: "Date Nights",
    sublabel: "Warm lighting, intimate corners",
    image:
      "https://images.unsplash.com/photo-1559329007-40df8a9345d8?q=80&w=600&auto=format&fit=crop",
    alt: "Romantic date night",
    emotion: "Magical",
  },
  {
    id: "group",
    label: "Group Gatherings",
    sublabel: "Space for 6 to 50+ guests",
    image:
      "https://images.unsplash.com/photo-1529543544282-ea669407fca3?q=80&w=600&auto=format&fit=crop",
    alt: "Group outing at Bella Nosh",
    emotion: "Electric",
  },
  {
    id: "food",
    label: "Signature Dining",
    sublabel: "Food worth photographing",
    image:
      "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=600&auto=format&fit=crop",
    alt: "Signature Bella Nosh dish",
    emotion: "Exceptional",
  },
  {
    id: "lounge",
    label: "Lounge Evenings",
    sublabel: "When the night gets alive",
    image:
      "https://images.unsplash.com/photo-1470337458703-46ad1756a187?q=80&w=600&auto=format&fit=crop",
    alt: "Lounge atmosphere at night",
    emotion: "Addictive",
  },
];

export const AGGREGATE: AggregateRating = {
  rating: 4.6,
  reviewCount: "1,000+",
  platforms: ["Google", "JustDial", "Zomato"],
  stats: [
    { value: "4.6★", label: "Average Rating" },
    { value: "1,000+", label: "Guest Reviews" },
    { value: "98%", label: "Would Return" },
  ],
};
