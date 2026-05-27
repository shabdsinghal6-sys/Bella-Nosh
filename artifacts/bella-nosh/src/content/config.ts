/**
 * Bella Nosh — Business Configuration
 *
 * Single source of truth for all contact, location, social, and
 * operational details. Change anything here and it propagates site-wide.
 */

import type { BusinessHours, SocialLink, QuickAction } from "./types";

// ── Identity ──────────────────────────────────────────────────────────────────

export const BRAND = {
  name: "Bella Nosh",
  tagline: "Dining · Lounge · Events",
  shortTagline: "Café · Lounge · Events",
  website: "www.bellanosh.in",
  websiteUrl: "https://www.bellanosh.in",
} as const;

// ── Contact ───────────────────────────────────────────────────────────────────

export const CONTACT = {
  phone: "+91 90509 00233",
  phoneRaw: "919050900233",
  phoneUrl: "tel:+919050900233",
  whatsAppUrl: "https://wa.me/919050900233",
  email: "hello@bellanosh.in",
  emailUrl: "mailto:hello@bellanosh.in",
} as const;

// ── Location ──────────────────────────────────────────────────────────────────

export const LOCATION = {
  street: "Murthal Road, Rajiv Gandhi Colony",
  city: "Sonipat",
  state: "Haryana",
  pin: "131001",
  fullAddress: "Murthal Road, Rajiv Gandhi Colony, Sonipat, Haryana – 131001",
  shortAddress: "Murthal Road, Sonipat, Haryana",
  mapUrl: "https://mappls.com/9k1qj3",
  googleMapsIframe:
    "https://maps.google.com/maps?q=Murthal+Road+Rajiv+Gandhi+Colony+Sonipat+Haryana+131001&t=&z=15&ie=UTF8&iwloc=&output=embed",
  lat: "29.0088",
  lng: "77.0208",
} as const;

// ── Hours ──────────────────────────────────────────────────────────────────────

export const HOURS: BusinessHours[] = [
  { day: "Monday – Sunday", hours: "2:00 PM – 11:30 PM" },
];

export const HOURS_SHORT = "2 PM – 11:30 PM";
export const HOURS_FULL = "Open daily · 2:00 PM – 11:30 PM";

// ── Social Media ──────────────────────────────────────────────────────────────

export const SOCIAL = {
  instagram: "https://instagram.com/bella.nosh",
  instagramHandle: "@bella.nosh",
  instagramHashtag: "#BellaNosh",
  facebook: "https://www.facebook.com/bellanoshcafe/",
  zomato: "https://www.zomato.com/sonipat/bella-nosh-1-sonipat-locality",
  zomatoName: "Bella Nosh on Zomato",
} as const;

export const SOCIAL_LINKS: SocialLink[] = [
  { label: "IG",  full: "Instagram", href: SOCIAL.instagram, testId: "footer-social-instagram" },
  { label: "FB",  full: "Facebook",  href: SOCIAL.facebook,  testId: "footer-social-facebook" },
  { label: "ZMT", full: "Zomato",    href: SOCIAL.zomato,    testId: "footer-social-zomato" },
];

// ── UGC Hashtags ──────────────────────────────────────────────────────────────

export const UGC_TAGS = [
  "#BellaNosh",
  "#BellaNoshMoments",
  "#SonipatCafe",
  "#MurthalRoad",
  "#BellaNoshFood",
];

// ── Rating ────────────────────────────────────────────────────────────────────

export const RATING = {
  score: 4.6,
  displayScore: "4.6",
  platform: "Google",
  reviewCount: "1,000+",
  alsoOn: ["Zomato", "JustDial"],
} as const;

// ── Footer Nav ────────────────────────────────────────────────────────────────

export const FOOTER_NAV = {
  Explore: [
    { label: "The Menu",     href: "#menu" },
    { label: "Experiences",  href: "#experience" },
    { label: "Events",       href: "#events" },
    { label: "Gallery",      href: "#gallery" },
    { label: "Reservations", href: "#reservation" },
  ],
  Connect: [
    { label: "Instagram",  href: SOCIAL.instagram,                         external: true },
    { label: "Facebook",   href: SOCIAL.facebook,                          external: true },
    { label: "Zomato",     href: SOCIAL.zomato,                            external: true },
    { label: "WhatsApp",   href: CONTACT.whatsAppUrl,                      external: true },
    { label: "Directions", href: LOCATION.mapUrl,                          external: true },
  ],
};

// ── Quick Actions (footer chip row) ───────────────────────────────────────────

export const QUICK_ACTIONS: QuickAction[] = [
  { id: "reserve",    label: "Reserve Table", icon: "🍽️", href: "#reservation",          primary: true },
  { id: "whatsapp",   label: "WhatsApp",      icon: "💬", href: CONTACT.whatsAppUrl,     primary: false },
  { id: "call",       label: "Call Now",      icon: "📞", href: CONTACT.phoneUrl,        primary: false },
  { id: "directions", label: "Directions",    icon: "📍", href: LOCATION.mapUrl,         primary: false },
  { id: "instagram",  label: "@bella.nosh",   icon: "📸", href: SOCIAL.instagram,        primary: false },
];

// ── VIP WhatsApp message ──────────────────────────────────────────────────────

export const VIP_WHATSAPP_MSG = encodeURIComponent(
  "Hello! I'd like to stay updated on exclusive events, lounge nights, and special celebrations at Bella Nosh. Please add me to your updates list! 🎉"
);

// ── Contact section details ───────────────────────────────────────────────────

export const CONTACT_DETAILS = [
  {
    icon: "MapPin",
    label: "Location",
    value: LOCATION.fullAddress,
    action: { label: "Get Directions", href: LOCATION.mapUrl },
  },
  {
    icon: "Clock",
    label: "Hours",
    value: "Monday – Sunday · 2:00 PM – 11:30 PM",
    action: null,
  },
  {
    icon: "Phone",
    label: "Phone",
    value: CONTACT.phone,
    action: { label: "Call Now", href: CONTACT.phoneUrl },
  },
  {
    icon: "Mail",
    label: "Website",
    value: BRAND.website,
    action: { label: "Visit Site", href: BRAND.websiteUrl },
  },
] as const;
