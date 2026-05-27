/**
 * Bella Nosh — Events Content
 *
 * Event types, celebration packages, upcoming events, and WhatsApp builder.
 * Edit package prices, features, upcoming event listings, and event types here.
 */

import type { EventType, EventTypeItem, EventPackage, UpcomingEvent } from "./types";
import { CONTACT } from "./config";

export { type EventType, type EventTypeItem, type EventPackage, type UpcomingEvent };

export const WHATSAPP_NUMBER = CONTACT.phoneRaw;

export function buildWhatsAppUrl(
  eventType: string,
  guests: number,
  date: string,
  packageName?: string,
  specialRequests?: string
): string {
  const pkg = packageName ? ` (${packageName} Package)` : "";
  const dateStr = date ? ` on ${date}` : "";
  const req = specialRequests ? ` Special requests: ${specialRequests}.` : "";
  const msg = `Hi Bella Nosh! 🎉 I'd like to enquire about a *${eventType}${pkg}* for *${guests} guests*${dateStr}.${req} Please share more details.`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
}

export const EVENT_TYPES: EventTypeItem[] = [
  {
    type: "Birthday",
    emoji: "🎂",
    tagline: "Make it unforgettable",
    image:
      "https://images.unsplash.com/photo-1527529482837-4698179dc6ce?q=80&w=900&auto=format&fit=crop",
    highlight: "Custom décor · Surprise setups · Cake coordination",
  },
  {
    type: "Date Night",
    emoji: "🕯️",
    tagline: "Set the perfect mood",
    image:
      "https://images.unsplash.com/photo-1559329007-40df8a9345d8?q=80&w=900&auto=format&fit=crop",
    highlight: "Candlelit tables · Curated menu · Intimate corners",
  },
  {
    type: "Group Party",
    emoji: "🥂",
    tagline: "Your whole crew, one table",
    image:
      "https://images.unsplash.com/photo-1529543544282-ea669407fca3?q=80&w=900&auto=format&fit=crop",
    highlight: "Long tables · Group menus · Social energy",
  },
  {
    type: "Corporate",
    emoji: "💼",
    tagline: "Impress your team",
    image:
      "https://images.unsplash.com/photo-1517048676732-d65bc937f952?q=80&w=900&auto=format&fit=crop",
    highlight: "Private cabins · Curated menus · Professional setup",
  },
  {
    type: "Private Lounge",
    emoji: "✨",
    tagline: "The whole vibe, just yours",
    image:
      "https://images.unsplash.com/photo-1470337458703-46ad1756a187?q=80&w=900&auto=format&fit=crop",
    highlight: "Exclusive section · Ambient sound · VIP hosting",
  },
];

export const EVENT_PACKAGES: EventPackage[] = [
  {
    id: "silver",
    name: "Silver",
    tier: "Silver",
    pricePerPerson: "₹2,500",
    minGuests: 4,
    tagline: "A beautiful start to every celebration.",
    features: [
      "Decorated table for your group",
      "Welcome mocktail per person",
      "2-course set menu",
      "Basic floral centrepiece",
      "Complimentary birthday candle",
      "WhatsApp coordination",
    ],
  },
  {
    id: "gold",
    name: "Gold",
    tier: "Gold",
    pricePerPerson: "₹4,000",
    minGuests: 4,
    tagline: "The celebration they'll still talk about.",
    features: [
      "Premium decorated cabin/section",
      "Signature welcome drinks",
      "3-course chef's set menu",
      "Full floral & balloon setup",
      "Custom birthday cake (½ kg)",
      "Ambient music & lighting",
      "Photo-ready setup",
      "Dedicated service host",
    ],
    badge: "Most Popular",
    highlighted: true,
  },
  {
    id: "premium",
    name: "Premium Celebration",
    tier: "Premium",
    pricePerPerson: "₹6,500",
    minGuests: 6,
    tagline: "Total exclusivity. Zero compromise.",
    features: [
      "Private lounge section (exclusive)",
      "Unlimited mocktails & beverages",
      "4-course signature chef's menu",
      "Premium floral & themed décor",
      "Custom designer cake (1 kg)",
      "Surprise setup coordination",
      "Dedicated events host all evening",
      "Photographer coordination support",
      "Personalised menu cards",
    ],
  },
];

// ── Upcoming Events ───────────────────────────────────────────────────────────
// Add or remove events here. Set `featured: true` for the hero spotlight.
// Leave the array empty if there are no upcoming events.

export const UPCOMING_EVENTS: UpcomingEvent[] = [
  {
    id: "lounge-night-june",
    title: "Friday Lounge Night",
    date: "Every Friday · 7 PM onwards",
    eventType: "Private Lounge",
    bannerImage:
      "https://images.unsplash.com/photo-1470337458703-46ad1756a187?q=80&w=1400&auto=format&fit=crop",
    bannerImageAlt: "Bella Nosh lounge night ambience",
    description:
      "Unwind after the week with ambient sets, curated mocktails, and the city's best lounge vibe. Walk-ins welcome — reservations recommended.",
    cta: "Reserve Your Spot",
    ctaWhatsAppMsg:
      "Hi Bella Nosh! I'd like to reserve a spot for Friday Lounge Night. Please share availability.",
    pricingInfo: "No cover charge · À la carte",
    featured: true,
  },
  {
    id: "birthday-special-june",
    title: "Birthday Bash Special",
    date: "Open Dates — Book 3 Days in Advance",
    eventType: "Birthday",
    bannerImage:
      "https://images.unsplash.com/photo-1527529482837-4698179dc6ce?q=80&w=1400&auto=format&fit=crop",
    bannerImageAlt: "Birthday celebration setup at Bella Nosh",
    description:
      "Surprise your person. We handle the décor, cake, and mood — you just bring the crew. Custom setups available for groups of 4 to 50+.",
    cta: "Plan My Birthday",
    ctaWhatsAppMsg:
      "Hi Bella Nosh! I'd like to plan a birthday celebration. Can you share the available packages?",
    pricingInfo: "Packages from ₹2,500/person",
  },
  {
    id: "corporate-lunch-july",
    title: "Corporate Lunch & Private Dining",
    date: "Weekdays · Advance Booking Required",
    eventType: "Corporate",
    bannerImage:
      "https://images.unsplash.com/photo-1517048676732-d65bc937f952?q=80&w=1400&auto=format&fit=crop",
    bannerImageAlt: "Corporate dining setup at Bella Nosh",
    description:
      "Impress clients or reward your team with a premium private dining experience. Curated set menus, private cabin, and professional hosting.",
    cta: "Enquire for Corporate",
    ctaWhatsAppMsg:
      "Hi Bella Nosh! I'd like to enquire about corporate dining or a private team event. Please share details.",
    pricingInfo: "Custom pricing available",
  },
];
