/**
 * Bella Nosh — SEO Page Configurations
 *
 * Structured data for each page/route. Used to populate meta tags,
 * JSON-LD, and Open Graph. Integrate with react-helmet or a SSR
 * framework when ready to render per-page SEO dynamically.
 *
 * Fields per page:
 *   slug            — route path e.g. "/" or "/menu"
 *   title           — short page name
 *   metaTitle       — full <title> tag string (keep under 60 chars)
 *   metaDescription — meta description (keep under 160 chars)
 *   localKeywords   — local SEO keyword list
 *   ogImage         — Open Graph image URL (1200×630 recommended)
 *   canonicalUrl    — canonical URL (set when page has a preferred URL)
 */

import type { SeoPage, SeoFaq } from "./types";
import { BRAND, LOCATION, SOCIAL } from "./config";

export { type SeoPage };

// ── Schema builders ───────────────────────────────────────────────────────────

export function buildFaqSchema(faqs: SeoFaq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export const SEO_PAGES: SeoPage[] = [
  {
    slug: "/",
    title: "Home",
    metaTitle: `Best Café & Lounge in Sonipat | Murthal Road | ${BRAND.name}`,
    metaDescription:
      "Bella Nosh — Sonipat's most talked-about dining lounge on Murthal Road. Premium café, curated mocktails, private event setups. Open daily 2 PM – 11:30 PM. Rated 4.6★ on Google.",
    localKeywords: [
      "best cafe in sonipat",
      "lounge near murthal road",
      "restaurant sonipat haryana",
      "birthday celebration sonipat",
      "date night sonipat",
      "cafe murthal road",
      "bella nosh sonipat",
      "fine dining haryana",
      "private events sonipat",
    ],
    ogImage:
      "https://images.unsplash.com/photo-1514933651103-005eec06c04b?q=80&w=1200&auto=format&fit=crop",
    canonicalUrl: BRAND.websiteUrl,
  },
  {
    slug: "/menu",
    title: "Menu",
    metaTitle: `Our Menu — Burgers, Pizza, Mocktails & More | ${BRAND.name}`,
    metaDescription:
      "Explore the Bella Nosh menu — loaded fries, signature burgers, artisan pizzas, craft mocktails, desserts, and premium beverages. Something for every craving.",
    localKeywords: [
      "best pizza in sonipat",
      "mocktails sonipat",
      "cafe food sonipat",
      "loaded fries murthal",
      "desserts sonipat lounge",
    ],
    canonicalUrl: `${BRAND.websiteUrl}/menu`,
  },
  {
    slug: "/events",
    title: "Events",
    metaTitle: `Private Events & Celebrations | ${BRAND.name} Sonipat`,
    metaDescription:
      "Plan your birthday, date night, corporate dinner or private lounge experience at Bella Nosh. Celebration packages from ₹2,500/person. WhatsApp to enquire.",
    localKeywords: [
      "birthday party venue sonipat",
      "event space murthal road",
      "private dining sonipat",
      "corporate events haryana",
      "celebration packages sonipat",
    ],
    canonicalUrl: `${BRAND.websiteUrl}/events`,
  },
  {
    slug: "/gallery",
    title: "Gallery",
    metaTitle: `Gallery — Moments at ${BRAND.name} | Sonipat Café`,
    metaDescription:
      "See real moments from Bella Nosh — food photography, lounge vibes, celebrations, and guest experiences. Follow @bella.nosh on Instagram.",
    localKeywords: [
      "bella nosh photos",
      "sonipat cafe instagram",
      "murthal road food photos",
      "bella nosh moments",
    ],
    canonicalUrl: `${BRAND.websiteUrl}/gallery`,
  },
];

// ── JSON-LD structured data config ───────────────────────────────────────────

export const JSON_LD_LOCAL_BUSINESS = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: BRAND.name,
  description:
    "Bella Nosh is Sonipat's premium café, lounge, and events space on Murthal Road — rated 4.6★ on Google with 1,000+ reviews.",
  url: BRAND.websiteUrl,
  telephone: "+919050900233",
  priceRange: "₹₹",
  address: {
    "@type": "PostalAddress",
    streetAddress: LOCATION.street,
    addressLocality: LOCATION.city,
    addressRegion: LOCATION.state,
    postalCode: LOCATION.pin,
    addressCountry: "IN",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: LOCATION.lat,
    longitude: LOCATION.lng,
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"],
      opens: "14:00",
      closes: "23:30",
    },
  ],
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.6",
    reviewCount: "1000",
    bestRating: "5",
  },
  sameAs: [SOCIAL.instagram, SOCIAL.facebook, SOCIAL.zomato],
} as const;

export const JSON_LD_RESTAURANT = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  name: BRAND.name,
  description:
    "Bella Nosh is Sonipat's premium café and lounge on Murthal Road — known for curated dining, signature mocktails, and memorable celebrations.",
  url: BRAND.websiteUrl,
  telephone: "+919050900233",
  servesCuisine: ["Indian", "Continental", "Italian", "Café"],
  priceRange: "₹₹",
  address: {
    "@type": "PostalAddress",
    streetAddress: LOCATION.street,
    addressLocality: LOCATION.city,
    addressRegion: LOCATION.state,
    postalCode: LOCATION.pin,
    addressCountry: "IN",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: LOCATION.lat,
    longitude: LOCATION.lng,
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday", "Tuesday", "Wednesday", "Thursday",
        "Friday", "Saturday", "Sunday",
      ],
      opens: "14:00",
      closes: "23:30",
    },
  ],
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.6",
    reviewCount: "1000",
    bestRating: "5",
    worstRating: "1",
  },
  sameAs: [SOCIAL.instagram, SOCIAL.facebook, SOCIAL.zomato],
  amenityFeature: [
    { "@type": "LocationFeatureSpecification", name: "Private Dining Room", value: true },
    { "@type": "LocationFeatureSpecification", name: "Event Space", value: true },
    { "@type": "LocationFeatureSpecification", name: "Lounge", value: true },
    { "@type": "LocationFeatureSpecification", name: "Takeaway", value: true },
  ],
} as const;
