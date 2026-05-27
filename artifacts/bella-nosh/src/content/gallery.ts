/**
 * Bella Nosh — Gallery Content
 *
 * Reels and mosaic gallery tiles.
 * Update images, captions, and Instagram metadata here.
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
  {
    id: "tile-1",
    src: "https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?q=80&w=900&auto=format&fit=crop",
    alt: "Private celebration at Bella Nosh lounge",
    span: "large",
    category: "celebration",
    featured: true,
  },
  {
    id: "tile-2",
    src: "https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?q=80&w=700&auto=format&fit=crop",
    alt: "Handcrafted mocktail close-up",
    span: "tall",
    category: "drinks",
  },
  {
    id: "tile-3",
    src: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=700&auto=format&fit=crop",
    alt: "Signature dish artful plating",
    span: "small",
    category: "food",
  },
  {
    id: "tile-4",
    src: "https://images.unsplash.com/photo-1529543544282-ea669407fca3?q=80&w=700&auto=format&fit=crop",
    alt: "Group of friends at Bella Nosh",
    span: "wide",
    category: "crowd",
  },
  {
    id: "tile-5",
    src: "https://images.unsplash.com/photo-1624353365286-3f8d62daad51?q=80&w=700&auto=format&fit=crop",
    alt: "Chocolate lava cake dessert",
    span: "small",
    category: "food",
  },
  {
    id: "tile-6",
    src: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?q=80&w=700&auto=format&fit=crop",
    alt: "Warm lounge ambience evening",
    span: "tall",
    category: "ambience",
  },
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
];
