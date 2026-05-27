/**
 * Bella Nosh — Gallery Content
 *
 * Reels and mosaic gallery tiles.
 * Update images, captions, and metadata here.
 *
 * Gallery categories:
 *   "food"       — Food & Dining shots
 *   "ambience"   — Night Ambience / lounge atmosphere
 *   "celebration"— General celebrations
 *   "drinks"     — Mocktails & beverages
 *   "crowd"      — Guest crowd energy
 *   "wedding"    — Weddings & sangeet events
 *   "corporate"  — Corporate events & team outings
 *   "family"     — Family functions & gatherings
 *   "property"   — Property highlights & interiors
 */

import type { ReelItem, GalleryTile } from "./types";

export { type ReelItem, type GalleryTile };

export const REELS: ReelItem[] = [
  {
    id: "reel-birthday",
    thumbnail:
      "https://images.unsplash.com/photo-1527529482837-4698179dc6ce?q=80&w=600&auto=format&fit=crop",
    alt: "Birthday celebration at Bella Nosh",
    caption: "When the whole crew shows up 🎂✨",
    likes: "2.4K",
    views: "18K",
    tag: "#BellaNosh",
    featured: true,
  },
  {
    id: "reel-couple",
    thumbnail:
      "https://images.unsplash.com/photo-1559329007-40df8a9345d8?q=80&w=600&auto=format&fit=crop",
    alt: "Romantic date night setup",
    caption: "Date nights hit different here 🕯️",
    likes: "3.1K",
    views: "24K",
    tag: "#BellaNoshMoments",
  },
  {
    id: "reel-food",
    thumbnail:
      "https://images.unsplash.com/photo-1565958011703-44f9829ba187?q=80&w=600&auto=format&fit=crop",
    alt: "Premium food plating",
    caption: "Food worth dressing up for 🍽️",
    likes: "1.8K",
    views: "14K",
    tag: "#BellaNoshFood",
  },
  {
    id: "reel-drinks",
    thumbnail:
      "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?q=80&w=600&auto=format&fit=crop",
    alt: "Signature mocktail at Bella Nosh",
    caption: "The Blue Lagoon era 💙🧋",
    likes: "4.2K",
    views: "31K",
    tag: "#BellaNoshDrinks",
  },
];

export const GALLERY_TILES: GalleryTile[] = [
  // ── Celebrations ────────────────────────────────────────────────────────────
  {
    id: "tile-1",
    src: "https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?q=80&w=900&auto=format&fit=crop",
    alt: "Private celebration at Bella Nosh lounge",
    span: "large",
    category: "celebration",
    featured: true,
  },

  // ── Drinks ──────────────────────────────────────────────────────────────────
  {
    id: "tile-2",
    src: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?q=80&w=700&auto=format&fit=crop",
    alt: "Handcrafted mocktail close-up",
    span: "tall",
    category: "drinks",
  },

  // ── Food ────────────────────────────────────────────────────────────────────
  {
    id: "tile-3",
    src: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=700&auto=format&fit=crop",
    alt: "Signature dish artful plating",
    span: "small",
    category: "food",
  },

  // ── Crowd ───────────────────────────────────────────────────────────────────
  {
    id: "tile-4",
    src: "https://images.unsplash.com/photo-1529543544282-ea669407fca3?q=80&w=700&auto=format&fit=crop",
    alt: "Group of friends at Bella Nosh",
    span: "wide",
    category: "crowd",
  },

  // ── Food ────────────────────────────────────────────────────────────────────
  {
    id: "tile-5",
    src: "https://images.unsplash.com/photo-1624353365286-3f8d62daad51?q=80&w=700&auto=format&fit=crop",
    alt: "Chocolate lava cake dessert",
    span: "small",
    category: "food",
  },

  // ── Ambience ────────────────────────────────────────────────────────────────
  {
    id: "tile-6",
    src: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?q=80&w=700&auto=format&fit=crop",
    alt: "Warm lounge ambience evening",
    span: "tall",
    category: "ambience",
  },

  // ── Food ────────────────────────────────────────────────────────────────────
  {
    id: "tile-7",
    src: "https://images.unsplash.com/photo-1482049016688-2d3e1b311543?q=80&w=700&auto=format&fit=crop",
    alt: "Premium food styling on table",
    span: "small",
    category: "food",
  },
  {
    id: "tile-8",
    src: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?q=80&w=700&auto=format&fit=crop",
    alt: "Fresh colourful food spread",
    span: "wide",
    category: "food",
  },

  // ── Weddings ────────────────────────────────────────────────────────────────
  {
    id: "tile-wedding-1",
    src: "https://images.unsplash.com/photo-1519225421980-715cb0fe00df?q=80&w=900&auto=format&fit=crop",
    alt: "Wedding reception décor at Bella Nosh",
    span: "large",
    category: "wedding",
  },
  {
    id: "tile-wedding-2",
    src: "https://images.unsplash.com/photo-1464699908537-0954e50791ee?q=80&w=700&auto=format&fit=crop",
    alt: "Floral centrepiece for wedding dinner",
    span: "tall",
    category: "wedding",
  },

  // ── Corporate Events ────────────────────────────────────────────────────────
  {
    id: "tile-corporate-1",
    src: "https://images.unsplash.com/photo-1517048676732-d65bc937f952?q=80&w=900&auto=format&fit=crop",
    alt: "Corporate team dinner at Bella Nosh",
    span: "wide",
    category: "corporate",
  },
  {
    id: "tile-corporate-2",
    src: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?q=80&w=700&auto=format&fit=crop",
    alt: "Professional private dining setup",
    span: "small",
    category: "corporate",
  },

  // ── Family Functions ────────────────────────────────────────────────────────
  {
    id: "tile-family-1",
    src: "https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=900&auto=format&fit=crop",
    alt: "Family gathering with a festive spread",
    span: "wide",
    category: "family",
  },
  {
    id: "tile-family-2",
    src: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=700&auto=format&fit=crop",
    alt: "Multi-course family dinner at Bella Nosh",
    span: "small",
    category: "family",
  },

  // ── Property Highlights ─────────────────────────────────────────────────────
  {
    id: "tile-property-1",
    src: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=900&auto=format&fit=crop",
    alt: "Bella Nosh interior — premium lounge seating",
    span: "large",
    category: "property",
  },
  {
    id: "tile-property-2",
    src: "https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?q=80&w=700&auto=format&fit=crop",
    alt: "Ambient bar and lounge area",
    span: "tall",
    category: "property",
  },
  {
    id: "tile-property-3",
    src: "https://images.unsplash.com/photo-1484980972926-edee96e0960d?q=80&w=700&auto=format&fit=crop",
    alt: "Outdoor patio and entrance area",
    span: "small",
    category: "property",
  },
];
