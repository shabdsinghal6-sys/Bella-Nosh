/**
 * Bella Nosh — Menu Content
 *
 * All menu items and categories. Edit prices, names, descriptions,
 * badges, and images here — changes propagate to the menu section automatically.
 */

import type { MenuItem, MenuCategory } from "./types";

export { type MenuItem, type MenuCategory };

export type MenuBadge =
  | "Trending"
  | "Chef's Pick"
  | "Most Loved"
  | "New"
  | "Signature"
  | "Veg Special";

export const MENU_CATEGORIES: MenuCategory[] = [
  "Starters",
  "Mains",
  "Pizza",
  "Mocktails",
  "Desserts",
  "Beverages",
];

export const MENU_ITEMS: MenuItem[] = [
  // ── Starters ──────────────────────────────────────────────────────────────
  {
    id: "loaded-fries",
    name: "Loaded Bella Fries",
    description: "Crispy golden fries, smoky chipotle sauce, jalapeños, cheddar drizzle.",
    price: "₹249",
    image:
      "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?q=80&w=800&auto=format&fit=crop",
    category: "Starters",
    badge: "Trending",
    veg: true,
    featured: true,
  },
  {
    id: "nachos",
    name: "Street Nachos",
    description: "Corn tortilla chips, salsa, guacamole, sour cream, pico de gallo.",
    price: "₹299",
    image:
      "https://images.unsplash.com/photo-1513456852971-30c0b8199d4d?q=80&w=800&auto=format&fit=crop",
    category: "Starters",
    badge: "Most Loved",
    veg: true,
  },
  {
    id: "crispy-chicken",
    name: "Crispy Chicken Strips",
    description: "Buttermilk-marinated strips, honey mustard, slaw, sriracha aioli.",
    price: "₹329",
    image:
      "https://images.unsplash.com/photo-1562967914-608f82629710?q=80&w=800&auto=format&fit=crop",
    category: "Starters",
    badge: "Chef's Pick",
    veg: false,
  },
  {
    id: "bruschetta",
    name: "Classic Bruschetta",
    description: "Toasted sourdough, heirloom tomatoes, fresh basil, balsamic glaze.",
    price: "₹199",
    image:
      "https://images.unsplash.com/photo-1572695157366-5e585ab2b69f?q=80&w=800&auto=format&fit=crop",
    category: "Starters",
    veg: true,
  },

  // ── Mains ──────────────────────────────────────────────────────────────────
  {
    id: "signature-burger",
    name: "Bella Signature Burger",
    description: "Smash patty, caramelised onions, aged cheddar, truffle mayo, brioche bun.",
    price: "₹399",
    image:
      "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=800&auto=format&fit=crop",
    category: "Mains",
    badge: "Signature",
    veg: false,
    featured: true,
  },
  {
    id: "pasta-arrabbiata",
    name: "Penne Arrabbiata",
    description: "San Marzano tomatoes, red chillies, garlic, fresh parsley, parmesan.",
    price: "₹299",
    image:
      "https://images.unsplash.com/photo-1563379926898-05f4575a45d8?q=80&w=800&auto=format&fit=crop",
    category: "Mains",
    badge: "Most Loved",
    veg: true,
  },
  {
    id: "paneer-tikka-wrap",
    name: "Paneer Tikka Wrap",
    description: "Grilled tandoori paneer, mint chutney, onion rings, multigrain wrap.",
    price: "₹279",
    image:
      "https://images.unsplash.com/photo-1626700051175-6818013e1d4f?q=80&w=800&auto=format&fit=crop",
    category: "Mains",
    badge: "Veg Special",
    veg: true,
  },
  {
    id: "club-sandwich",
    name: "Bella Club Sandwich",
    description: "Triple-decker, grilled chicken, egg, lettuce, tomato, herb mayo.",
    price: "₹349",
    image:
      "https://images.unsplash.com/photo-1528736235302-52922df5c122?q=80&w=800&auto=format&fit=crop",
    category: "Mains",
    veg: false,
  },

  // ── Pizza ──────────────────────────────────────────────────────────────────
  {
    id: "margherita",
    name: "Classic Margherita",
    description: "San Marzano base, fresh mozzarella, torn basil, extra virgin olive oil.",
    price: "₹399",
    image:
      "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?q=80&w=800&auto=format&fit=crop",
    category: "Pizza",
    badge: "Most Loved",
    veg: true,
  },
  {
    id: "bbq-chicken-pizza",
    name: "BBQ Chicken Pizza",
    description: "Smoky BBQ sauce, pulled chicken, caramelised onions, mozzarella, coriander.",
    price: "₹499",
    image:
      "https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=800&auto=format&fit=crop",
    category: "Pizza",
    badge: "Trending",
    veg: false,
    featured: true,
  },
  {
    id: "paneer-pizza",
    name: "Paneer Tikka Pizza",
    description: "Tandoori base, spiced paneer, capsicum, onions, mozzarella, green chutney.",
    price: "₹449",
    image:
      "https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?q=80&w=800&auto=format&fit=crop",
    category: "Pizza",
    badge: "Chef's Pick",
    veg: true,
  },
  {
    id: "mexicana-pizza",
    name: "Mexicana Fiesta",
    description: "Spicy salsa base, kidney beans, jalapeños, corn, mozzarella, sour cream drizzle.",
    price: "₹429",
    image:
      "https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?q=80&w=800&auto=format&fit=crop",
    category: "Pizza",
    badge: "New",
    veg: true,
  },

  // ── Mocktails ─────────────────────────────────────────────────────────────
  {
    id: "virgin-mojito",
    name: "Virgin Mojito",
    description: "Fresh mint, lime, soda, crushed ice — refreshingly classic.",
    price: "₹199",
    image:
      "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?q=80&w=800&auto=format&fit=crop",
    category: "Mocktails",
    badge: "Most Loved",
    veg: true,
    featured: true,
  },
  {
    id: "blue-lagoon",
    name: "Blue Lagoon",
    description: "Blue curacao syrup, lemon, soda, fresh lime — visually stunning.",
    price: "₹229",
    image:
      "https://images.unsplash.com/photo-1544145945-f90425340c7e?q=80&w=800&auto=format&fit=crop",
    category: "Mocktails",
    badge: "Trending",
    veg: true,
  },
  {
    id: "strawberry-lemonade",
    name: "Strawberry Lemonade",
    description: "Fresh strawberries, hand-squeezed lemon, honey, sparkling water.",
    price: "₹219",
    image:
      "https://images.unsplash.com/photo-1497534446932-c925b458314e?q=80&w=800&auto=format&fit=crop",
    category: "Mocktails",
    veg: true,
  },
  {
    id: "peach-iced-tea",
    name: "Peach Iced Tea",
    description: "Brewed black tea, peach syrup, lemon, mint — perfect for the lounge.",
    price: "₹199",
    image:
      "https://images.unsplash.com/photo-1556679343-c7306c1976bc?q=80&w=800&auto=format&fit=crop",
    category: "Mocktails",
    badge: "New",
    veg: true,
  },

  // ── Desserts ──────────────────────────────────────────────────────────────
  {
    id: "lava-cake",
    name: "Chocolate Lava Cake",
    description: "Warm dark chocolate core, vanilla bean ice cream, gold dust finish.",
    price: "₹299",
    image:
      "https://images.unsplash.com/photo-1624353365286-3f8d62daad51?q=80&w=800&auto=format&fit=crop",
    category: "Desserts",
    badge: "Signature",
    veg: true,
    featured: true,
  },
  {
    id: "oreo-cheesecake",
    name: "Oreo Cheesecake",
    description: "Baked New York-style, Oreo base, cream cheese, berry coulis.",
    price: "₹279",
    image:
      "https://images.unsplash.com/photo-1567171466814-4ede929420ef?q=80&w=800&auto=format&fit=crop",
    category: "Desserts",
    badge: "Most Loved",
    veg: true,
  },
  {
    id: "nutella-waffle",
    name: "Nutella Waffle Stack",
    description: "Belgian waffle, Nutella, strawberries, whipped cream, hazelnut crunch.",
    price: "₹249",
    image:
      "https://images.unsplash.com/photo-1562376552-0d160a2f238d?q=80&w=800&auto=format&fit=crop",
    category: "Desserts",
    badge: "Trending",
    veg: true,
  },
  {
    id: "ice-cream-sundae",
    name: "Sundae Bella",
    description: "Three-scoop gelato, hot fudge, roasted nuts, cherry, wafer.",
    price: "₹229",
    image:
      "https://images.unsplash.com/photo-1580915411954-282cb1b0d780?q=80&w=800&auto=format&fit=crop",
    category: "Desserts",
    veg: true,
  },

  // ── Beverages ─────────────────────────────────────────────────────────────
  {
    id: "cold-coffee",
    name: "Bella Cold Coffee",
    description: "Double espresso, whole milk, vanilla syrup, ice — smooth and strong.",
    price: "₹199",
    image:
      "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?q=80&w=800&auto=format&fit=crop",
    category: "Beverages",
    badge: "Most Loved",
    veg: true,
    featured: true,
  },
  {
    id: "caramel-macchiato",
    name: "Caramel Macchiato",
    description: "Espresso over steamed milk, vanilla, caramel drizzle — café classic.",
    price: "₹229",
    image:
      "https://images.unsplash.com/photo-1509042239860-f550ce710b93?q=80&w=800&auto=format&fit=crop",
    category: "Beverages",
    badge: "Chef's Pick",
    veg: true,
  },
  {
    id: "matcha-latte",
    name: "Matcha Latte",
    description: "Ceremonial grade matcha, oat milk, honey — earthy, smooth, aesthetic.",
    price: "₹249",
    image:
      "https://images.unsplash.com/photo-1515823662972-da6a2ab4c313?q=80&w=800&auto=format&fit=crop",
    category: "Beverages",
    badge: "New",
    veg: true,
  },
  {
    id: "cold-brew",
    name: "Cold Brew Espresso",
    description: "12-hour cold-steeped single origin, served over glacier ice.",
    price: "₹219",
    image:
      "https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?q=80&w=800&auto=format&fit=crop",
    category: "Beverages",
    veg: true,
  },
];
