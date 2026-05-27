/**
 * Bella Nosh — Gallery Content
 *
 * Reels and masonry gallery tiles.
 * Update images, captions, and metadata here.
 *
 * Gallery categories:
 *   "food"        — Food & Dining shots
 *   "ambience"    — Night Ambience / lounge atmosphere
 *   "celebration" — General celebrations & birthdays
 *   "drinks"      — Mocktails & beverages
 *   "crowd"       — Guest crowd energy
 *   "wedding"     — Weddings & sangeet events
 *   "corporate"   — Corporate events & team outings
 *   "family"      — Family functions & gatherings
 *   "property"    — Property highlights & interiors
 *   "couple"      — Date nights & couple experiences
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
    caption: "The setup that made them say 'wow'.",
    span: "large",
    category: "celebration",
    featured: true,
  },
  {
    id: "tile-celebration-2",
    src: "https://images.unsplash.com/photo-1530103862676-de8c9debad1d?q=80&w=700&auto=format&fit=crop",
    alt: "Birthday cake with candles celebration",
    caption: "Every birthday deserves this moment.",
    span: "small",
    category: "celebration",
  },
  {
    id: "tile-celebration-3",
    src: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=700&auto=format&fit=crop",
    alt: "Anniversary dinner candlelit celebration",
    caption: "Milestones, marked with intention.",
    span: "wide",
    category: "celebration",
  },

  // ── Drinks ──────────────────────────────────────────────────────────────────
  {
    id: "tile-2",
    src: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?q=80&w=700&auto=format&fit=crop",
    alt: "Handcrafted mocktail close-up",
    caption: "Every pour is a performance.",
    span: "tall",
    category: "drinks",
  },
  {
    id: "tile-drinks-2",
    src: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?q=80&w=700&auto=format&fit=crop",
    alt: "Blue Lagoon signature mocktail",
    caption: "The Blue Lagoon. A Bella Nosh icon.",
    span: "small",
    category: "drinks",
  },
  {
    id: "tile-drinks-3",
    src: "https://images.unsplash.com/photo-1544145945-f90425340c7e?q=80&w=700&auto=format&fit=crop",
    alt: "Colourful mocktail collection",
    caption: "Pick your colour. Pick your mood.",
    span: "wide",
    category: "drinks",
  },

  // ── Food ────────────────────────────────────────────────────────────────────
  {
    id: "tile-3",
    src: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=700&auto=format&fit=crop",
    alt: "Signature dish artful plating",
    caption: "Plated to be photographed.",
    span: "small",
    category: "food",
  },
  {
    id: "tile-5",
    src: "https://images.unsplash.com/photo-1624353365286-3f8d62daad51?q=80&w=700&auto=format&fit=crop",
    alt: "Chocolate lava cake dessert",
    caption: "The dessert everyone orders twice.",
    span: "small",
    category: "food",
  },
  {
    id: "tile-7",
    src: "https://images.unsplash.com/photo-1482049016688-2d3e1b311543?q=80&w=700&auto=format&fit=crop",
    alt: "Premium food styling on table",
    caption: "Food as atmosphere.",
    span: "small",
    category: "food",
  },
  {
    id: "tile-8",
    src: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?q=80&w=700&auto=format&fit=crop",
    alt: "Fresh colourful food spread",
    caption: "A spread built for the feed.",
    span: "wide",
    category: "food",
  },
  {
    id: "tile-food-4",
    src: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?q=80&w=700&auto=format&fit=crop",
    alt: "Premium pasta dish",
    caption: "Comfort elevated.",
    span: "tall",
    category: "food",
    featured: true,
  },
  {
    id: "tile-food-5",
    src: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?q=80&w=700&auto=format&fit=crop",
    alt: "Artful pancake brunch plating",
    caption: "Weekend energy, every day.",
    span: "small",
    category: "food",
  },

  // ── Crowd ───────────────────────────────────────────────────────────────────
  {
    id: "tile-4",
    src: "https://images.unsplash.com/photo-1529543544282-ea669407fca3?q=80&w=700&auto=format&fit=crop",
    alt: "Group of friends at Bella Nosh",
    caption: "Your people. Your place.",
    span: "wide",
    category: "crowd",
  },
  {
    id: "tile-crowd-2",
    src: "https://images.unsplash.com/photo-1470337458703-46ad1756a187?q=80&w=900&auto=format&fit=crop",
    alt: "Full lounge crowd energy at Bella Nosh",
    caption: "Weekends at Bella Nosh look like this.",
    span: "large",
    category: "crowd",
  },

  // ── Ambience ────────────────────────────────────────────────────────────────
  {
    id: "tile-6",
    src: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?q=80&w=700&auto=format&fit=crop",
    alt: "Warm lounge ambience evening",
    caption: "9 PM and the room is alive.",
    span: "tall",
    category: "ambience",
  },
  {
    id: "tile-ambience-2",
    src: "https://images.unsplash.com/photo-1514933651103-005eec06c04b?q=80&w=900&auto=format&fit=crop",
    alt: "Bella Nosh lounge lighting at night",
    caption: "Lighting that sets the mood.",
    span: "large",
    category: "ambience",
    featured: true,
  },
  {
    id: "tile-ambience-3",
    src: "https://images.unsplash.com/photo-1417325384643-aac51acc9e5d?q=80&w=700&auto=format&fit=crop",
    alt: "String lights and ambient lounge decor",
    caption: "Atmosphere you feel before you sit.",
    span: "wide",
    category: "ambience",
  },

  // ── Weddings ────────────────────────────────────────────────────────────────
  {
    id: "tile-wedding-1",
    src: "https://images.unsplash.com/photo-1519225421980-715cb0fe00df?q=80&w=900&auto=format&fit=crop",
    alt: "Wedding reception décor at Bella Nosh",
    caption: "The wedding everyone's still talking about.",
    span: "large",
    category: "wedding",
    featured: true,
  },
  {
    id: "tile-wedding-2",
    src: "https://images.unsplash.com/photo-1464699908537-0954e50791ee?q=80&w=700&auto=format&fit=crop",
    alt: "Floral centrepiece for wedding dinner",
    caption: "Florals built to be remembered.",
    span: "tall",
    category: "wedding",
  },
  {
    id: "tile-wedding-3",
    src: "https://images.unsplash.com/photo-1478720568477-152d9b164e26?q=80&w=700&auto=format&fit=crop",
    alt: "Elegant wedding table setup",
    caption: "Every detail considered.",
    span: "wide",
    category: "wedding",
  },
  {
    id: "tile-wedding-4",
    src: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?q=80&w=700&auto=format&fit=crop",
    alt: "Wedding celebration champagne toast",
    caption: "To a beautiful beginning.",
    span: "small",
    category: "wedding",
  },

  // ── Corporate Events ────────────────────────────────────────────────────────
  {
    id: "tile-corporate-1",
    src: "https://images.unsplash.com/photo-1517048676732-d65bc937f952?q=80&w=900&auto=format&fit=crop",
    alt: "Corporate team dinner at Bella Nosh",
    caption: "Where teams celebrate wins.",
    span: "wide",
    category: "corporate",
    featured: true,
  },
  {
    id: "tile-corporate-2",
    src: "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?q=80&w=700&auto=format&fit=crop",
    alt: "Professional private dining setup",
    caption: "Private. Professional. Premium.",
    span: "small",
    category: "corporate",
  },
  {
    id: "tile-corporate-3",
    src: "https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=700&auto=format&fit=crop",
    alt: "Corporate team networking event",
    caption: "The office outside the office.",
    span: "tall",
    category: "corporate",
  },

  // ── Family Functions ────────────────────────────────────────────────────────
  {
    id: "tile-family-1",
    src: "https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=900&auto=format&fit=crop",
    alt: "Family gathering with a festive spread",
    caption: "Families that dine together, remember together.",
    span: "wide",
    category: "family",
    featured: true,
  },
  {
    id: "tile-family-2",
    src: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=700&auto=format&fit=crop",
    alt: "Multi-course family dinner at Bella Nosh",
    caption: "A menu designed for the whole table.",
    span: "small",
    category: "family",
  },
  {
    id: "tile-family-3",
    src: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=700&auto=format&fit=crop",
    alt: "Large family celebration dinner table",
    caption: "Big family. Even bigger feast.",
    span: "tall",
    category: "family",
  },

  // ── Property Highlights ─────────────────────────────────────────────────────
  {
    id: "tile-property-1",
    src: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=900&auto=format&fit=crop",
    alt: "Bella Nosh interior — premium lounge seating",
    caption: "Designed to feel like yours.",
    span: "large",
    category: "property",
    featured: true,
  },
  {
    id: "tile-property-2",
    src: "https://images.unsplash.com/photo-1466978913421-dad2ebd01d17?q=80&w=700&auto=format&fit=crop",
    alt: "Ambient bar and lounge area",
    caption: "The bar that sets the tone.",
    span: "tall",
    category: "property",
  },
  {
    id: "tile-property-3",
    src: "https://images.unsplash.com/photo-1484980972926-edee96e0960d?q=80&w=700&auto=format&fit=crop",
    alt: "Outdoor patio and entrance area",
    caption: "Your first impression of Bella Nosh.",
    span: "small",
    category: "property",
  },
  {
    id: "tile-property-4",
    src: "https://images.unsplash.com/photo-1559329007-40df8a9345d8?q=80&w=700&auto=format&fit=crop",
    alt: "Private dining cabin seating",
    caption: "The corner booth everyone asks for.",
    span: "wide",
    category: "property",
  },

  // ── Couple Experiences ──────────────────────────────────────────────────────
  {
    id: "tile-couple-1",
    src: "https://images.unsplash.com/photo-1529543544282-ea669407fca3?q=80&w=900&auto=format&fit=crop",
    alt: "Romantic couple dinner setup",
    caption: "The table that changes everything.",
    span: "large",
    category: "couple",
    featured: true,
  },
  {
    id: "tile-couple-2",
    src: "https://images.unsplash.com/photo-1502741338009-cac2772e18bc?q=80&w=700&auto=format&fit=crop",
    alt: "Candle-lit table for two",
    caption: "Just you two, and the right lighting.",
    span: "tall",
    category: "couple",
  },
  {
    id: "tile-couple-3",
    src: "https://images.unsplash.com/photo-1498837167922-ddd27525d352?q=80&w=700&auto=format&fit=crop",
    alt: "Rose petal anniversary setup",
    caption: "Love, expressed through detail.",
    span: "wide",
    category: "couple",
  },
  {
    id: "tile-couple-4",
    src: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=700&auto=format&fit=crop",
    alt: "Intimate lounge corner for couples",
    caption: "Your corner of the world.",
    span: "small",
    category: "couple",
  },
];
