/**
 * Bella Nosh — Local SEO Landing Pages
 *
 * Each entry generates a fully-rendered SEO landing page at /pages/:slug.
 * Edit headlines, copy, FAQs, and metadata here.
 *
 * To add a new page: copy an existing entry, change the slug and content.
 * The route is auto-registered — no code changes needed.
 */

import type { SeoLandingPage } from "./types";
import { BRAND, CONTACT, LOCATION } from "./config";

const WA = CONTACT.whatsAppUrl;

export const SEO_LANDING_PAGES: SeoLandingPage[] = [

  // ─────────────────────────────────────────────────────────────────────────
  // 1. Best Cafe in Murthal
  // ─────────────────────────────────────────────────────────────────────────
  {
    slug: "best-cafe-murthal",
    targetKeyword: "Best Cafe in Murthal",
    metaTitle: `Best Cafe in Murthal | ${BRAND.name} — Murthal Road`,
    metaDescription:
      "Bella Nosh is the best cafe in Murthal — premium food, curated mocktails, and a lounge atmosphere that goes far beyond paranthas. Open daily 2 PM–11:30 PM.",
    localKeywords: [
      "best cafe in murthal",
      "cafe murthal road",
      "murthal cafe lounge",
      "restaurant near murthal",
      "premium cafe haryana highway",
      "bella nosh murthal",
      "cafe near sonipat murthal",
      "food murthal road",
    ],
    ogImage:
      "https://images.unsplash.com/photo-1514933651103-005eec06c04b?q=80&w=1200&auto=format&fit=crop",
    canonicalUrl: `${BRAND.websiteUrl}/pages/best-cafe-murthal`,
    hero: {
      eyebrow: "Murthal Road · Sonipat, Haryana",
      headline: "The café Murthal",
      headlineAccent: "has been waiting for.",
      subheadline:
        "Murthal means something different now. Beyond the dhabas and the highway stops — Bella Nosh sits at the heart of Murthal Road as a destination in its own right.",
      image:
        "https://images.unsplash.com/photo-1514933651103-005eec06c04b?q=80&w=2000&auto=format&fit=crop",
      imageAlt: "Bella Nosh — best cafe on Murthal Road, Sonipat",
      ctaLabel: "Reserve a Table",
      ctaWhatsAppMsg:
        "Hi Bella Nosh! I'd like to visit the café. Can you help me with a table reservation?",
    },
    introHeadline: "A premium café experience on Murthal Road",
    introBody:
      "Bella Nosh is Sonipat's most talked-about dining lounge, located on Murthal Road in Rajiv Gandhi Colony. It's not your typical highway stop — it's a full-service café, lounge, and events space built for people who expect better. Think signature loaded fries, artisan pizzas, craft mocktails, and a décor that's designed to be experienced. Whether you're stopping after a commute, planning a date night, or just looking for Murthal's best coffee — Bella Nosh delivers every single time.",
    faqs: [
      {
        question: "What is the best café on Murthal Road?",
        answer:
          "Bella Nosh is widely considered the best café on Murthal Road — rated 4.6★ on Google with 1,000+ reviews. It's located at Murthal Road, Rajiv Gandhi Colony, Sonipat and is open daily from 2 PM to 11:30 PM.",
      },
      {
        question: "Is Bella Nosh near the Murthal highway?",
        answer:
          "Yes. Bella Nosh is on Murthal Road, Sonipat — directly accessible from the Sonipat–Murthal stretch. It's a premium café and lounge, not a dhaba, so it's the perfect upgrade for anyone on the Murthal food trail.",
      },
      {
        question: "What food is available at Bella Nosh Murthal?",
        answer:
          "Bella Nosh serves a full café and lounge menu including loaded fries, signature burgers, artisan pizzas, paneer wraps, craft mocktails, premium cold coffees, and desserts like chocolate lava cake and Nutella waffle stacks.",
      },
      {
        question: "Can I book a table at Bella Nosh Murthal?",
        answer:
          "Yes! You can reserve a table via WhatsApp at +91 90509 00233 or by using the reservation form on this page. Walk-ins are also welcome based on availability.",
      },
      {
        question: "What are the timings for Bella Nosh?",
        answer:
          "Bella Nosh is open Monday to Sunday, 2:00 PM – 11:30 PM. Last orders are typically taken 30 minutes before closing.",
      },
    ],
    internalLinks: [
      { label: "View the Full Menu", href: "/#menu", description: "Explore signature dishes, pizzas, mocktails & more" },
      { label: "Book an Event", href: "/#events", description: "Birthday packages, date nights & private lounges" },
      { label: "Make a Reservation", href: "/#reservation", description: "Reserve your table in 60 seconds" },
      { label: "See Our Gallery", href: "/#gallery", description: "Real moments from Bella Nosh" },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  // 2. Best Lounge in Sonipat
  // ─────────────────────────────────────────────────────────────────────────
  {
    slug: "best-lounge-sonipat",
    targetKeyword: "Best Lounge in Sonipat",
    metaTitle: `Best Lounge in Sonipat | ${BRAND.name}`,
    metaDescription:
      "Bella Nosh is the best lounge in Sonipat — ambient lighting, curated mocktails, premium seating, and an atmosphere that rivals Delhi NCR. Open daily till 11:30 PM.",
    localKeywords: [
      "best lounge in sonipat",
      "lounge sonipat haryana",
      "premium lounge murthal road",
      "night lounge sonipat",
      "café lounge sonipat",
      "cocktail bar sonipat",
      "evening lounge sonipat",
      "best bar cafe sonipat",
    ],
    ogImage:
      "https://images.unsplash.com/photo-1470337458703-46ad1756a187?q=80&w=1200&auto=format&fit=crop",
    canonicalUrl: `${BRAND.websiteUrl}/pages/best-lounge-sonipat`,
    hero: {
      eyebrow: "Sonipat's Premier Evening Destination",
      headline: "The lounge Sonipat",
      headlineAccent: "deserved all along.",
      subheadline:
        "Ambient lighting. Curated sound. A crowd that knows the difference. Bella Nosh isn't just a restaurant — it's Sonipat's most talked-about evening experience.",
      image:
        "https://images.unsplash.com/photo-1470337458703-46ad1756a187?q=80&w=2000&auto=format&fit=crop",
      imageAlt: "Bella Nosh lounge interior — best lounge in Sonipat",
      ctaLabel: "Book the Lounge",
      ctaWhatsAppMsg:
        "Hi Bella Nosh! I'd like to book the lounge for an evening. Can you help with availability?",
    },
    introHeadline: "Sonipat's most sophisticated evening out",
    introBody:
      "Bella Nosh redefines what an evening in Sonipat looks like. Step inside and you'll find warm amber lighting, a carefully designed lounge space, and an energy that builds as the night does. From curated mocktails and craft cold brews to a menu of signature dishes — every element is designed to make your evening feel premium. It's the kind of place that makes you forget you're still in Haryana. Friday lounge nights, private section bookings, and a team that treats hospitality as an art form.",
    faqs: [
      {
        question: "What is the best lounge in Sonipat?",
        answer:
          "Bella Nosh is consistently rated the best lounge in Sonipat — 4.6★ on Google with 1,000+ reviews. It offers a premium atmosphere, curated mocktails, signature food, and private lounge seating for groups and events.",
      },
      {
        question: "Does Bella Nosh have private lounge seating?",
        answer:
          "Yes. Bella Nosh offers private cabin and lounge section bookings, ideal for date nights, group gatherings, corporate events, and special occasions. WhatsApp +91 90509 00233 to check availability.",
      },
      {
        question: "What is the vibe like at Bella Nosh lounge?",
        answer:
          "Think warm ambient lighting, low-key background music, premium seating, and a crowd that's there for the experience — not just the food. It's Sonipat's closest equivalent to a Delhi NCR lounge experience.",
      },
      {
        question: "Is Bella Nosh open late in Sonipat?",
        answer:
          "Bella Nosh is open daily from 2:00 PM to 11:30 PM, making it one of the latest-operating premium lounges in Sonipat and the Murthal Road area.",
      },
      {
        question: "Can I walk in or do I need a reservation?",
        answer:
          "Walk-ins are welcome, but reservations are strongly recommended on weekends and for groups of 4+. Reserve via WhatsApp or the booking form on this page.",
      },
    ],
    internalLinks: [
      { label: "Private Lounge Events", href: "/#events", description: "Exclusive section hire for any occasion" },
      { label: "Reserve a Table", href: "/#reservation", description: "Secure your spot at Sonipat's best lounge" },
      { label: "Signature Mocktails", href: "/#menu", description: "Crafted drinks for your lounge evening" },
      { label: "Explore the Gallery", href: "/#gallery", description: "See the lounge atmosphere for yourself" },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  // 3. Couple Cafe Near Murthal
  // ─────────────────────────────────────────────────────────────────────────
  {
    slug: "couple-cafe-murthal",
    targetKeyword: "Couple Cafe Near Murthal",
    metaTitle: `Couple Cafe Near Murthal | ${BRAND.name} Date Night`,
    metaDescription:
      "Looking for a couple cafe near Murthal? Bella Nosh offers intimate seating, romantic lighting, and a menu built for two. The perfect date night in Sonipat.",
    localKeywords: [
      "couple cafe near murthal",
      "romantic cafe sonipat",
      "date night cafe murthal",
      "couple restaurant haryana",
      "intimate dining sonipat",
      "romantic restaurant murthal road",
      "best date place sonipat",
      "couple outing murthal",
    ],
    ogImage:
      "https://images.unsplash.com/photo-1559329007-40df8a9345d8?q=80&w=1200&auto=format&fit=crop",
    canonicalUrl: `${BRAND.websiteUrl}/pages/couple-cafe-murthal`,
    hero: {
      eyebrow: "Date Nights · Couple Experiences · Murthal Road",
      headline: "Your city.",
      headlineAccent: "Your moment. Your table.",
      subheadline:
        "Bella Nosh was built for evenings like this — intimate corners, warm lighting, and a menu that turns a dinner into a memory.",
      image:
        "https://images.unsplash.com/photo-1559329007-40df8a9345d8?q=80&w=2000&auto=format&fit=crop",
      imageAlt: "Romantic couple dining at Bella Nosh near Murthal",
      ctaLabel: "Reserve for Two",
      ctaWhatsAppMsg:
        "Hi Bella Nosh! I'd like to book a table for two for a date night. Can you suggest the best time and seating?",
    },
    introHeadline: "The most romantic table near Murthal",
    introBody:
      "If you're looking for a couple café near Murthal that actually feels special — not just decent — Bella Nosh is where you want to be. Intimate corner tables, warm amber lighting, and a menu designed for sharing. From chocolate lava cake to craft mocktails poured with care, every detail at Bella Nosh is curated to make the evening feel cinematic. No rushed service, no loud crowds unless you want them, and a team that genuinely knows what a date night is supposed to feel like.",
    faqs: [
      {
        question: "Is there a couple cafe near Murthal?",
        answer:
          "Yes — Bella Nosh on Murthal Road, Sonipat is the most popular couple café in the Murthal–Sonipat area. It offers intimate seating, romantic ambience, and a premium dining experience rated 4.6★ on Google.",
      },
      {
        question: "Does Bella Nosh have private seating for couples?",
        answer:
          "Yes. Bella Nosh has intimate corner tables and private cabin seating that can be arranged for couples. WhatsApp +91 90509 00233 to request a specific setup.",
      },
      {
        question: "Is Bella Nosh a good place for a first date?",
        answer:
          "Absolutely. The vibe is warm, the lighting is flattering, and the menu has great conversation-starting variety — from loaded fries to share to desserts worth photographing. First dates tend to go very well here.",
      },
      {
        question: "Can I get a surprise setup for my partner?",
        answer:
          "Yes. The Bella Nosh team can coordinate surprise table decorations, candles, rose petals, and cake arrangements. WhatsApp the events team at least 24 hours in advance to plan it.",
      },
      {
        question: "What is the best dish for a couple at Bella Nosh?",
        answer:
          "Start with Street Nachos or Loaded Bella Fries to share, go for the Bella Signature Burger or a wood-fired pizza as mains, and end with the Chocolate Lava Cake. Pair everything with a Blue Lagoon mocktail.",
      },
    ],
    internalLinks: [
      { label: "Reserve for Two", href: "/#reservation", description: "Secure your romantic table" },
      { label: "View the Menu", href: "/#menu", description: "Shared plates, signature mains, dreamy desserts" },
      { label: "Celebration Packages", href: "/#events", description: "Anniversary & date night special setups" },
      { label: "Gallery — Date Vibes", href: "/#gallery", description: "See the atmosphere for yourself" },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  // 4. Birthday Celebration Cafe Haryana
  // ─────────────────────────────────────────────────────────────────────────
  {
    slug: "birthday-celebration-cafe-haryana",
    targetKeyword: "Birthday Celebration Cafe Haryana",
    metaTitle: `Birthday Celebration Cafe in Haryana | ${BRAND.name} Sonipat`,
    metaDescription:
      "Plan the perfect birthday at Bella Nosh — Haryana's best birthday celebration cafe. Custom décor, surprise setups, and packages from ₹2,500/person in Sonipat.",
    localKeywords: [
      "birthday celebration cafe haryana",
      "birthday party venue sonipat",
      "birthday cafe murthal road",
      "birthday dinner haryana",
      "surprise birthday setup sonipat",
      "birthday package sonipat cafe",
      "best place birthday sonipat",
      "birthday party haryana restaurant",
    ],
    ogImage:
      "https://images.unsplash.com/photo-1527529482837-4698179dc6ce?q=80&w=1200&auto=format&fit=crop",
    canonicalUrl: `${BRAND.websiteUrl}/pages/birthday-celebration-cafe-haryana`,
    hero: {
      eyebrow: "Birthday Celebrations · Haryana's Best Setup",
      headline: "Birthdays done",
      headlineAccent: "properly. Finally.",
      subheadline:
        "Custom décor, surprise coordination, and a team that turns your birthday night into the story your group tells for years. Silver, Gold, and Premium packages available.",
      image:
        "https://images.unsplash.com/photo-1527529482837-4698179dc6ce?q=80&w=2000&auto=format&fit=crop",
      imageAlt: "Birthday celebration setup at Bella Nosh cafe Haryana",
      ctaLabel: "Plan My Birthday",
      ctaWhatsAppMsg:
        "Hi Bella Nosh! I want to plan a birthday celebration. Can you share your packages and available dates?",
    },
    introHeadline: "Haryana's favourite birthday celebration venue",
    introBody:
      "Bella Nosh has hosted over 300 events and counting — and birthday celebrations are what we do best. From intimate group dinners to full lounge takeovers, every birthday is planned with personal attention. Choose from three packages (Silver from ₹2,500/person, Gold from ₹4,000/person, or the Premium Celebration experience) and let the team handle the décor, cake coordination, surprise reveals, and dedicated hosting. You focus on showing up. We make sure the rest is unforgettable.",
    faqs: [
      {
        question: "What is the best birthday celebration cafe in Haryana?",
        answer:
          "Bella Nosh in Sonipat is widely regarded as the best birthday celebration venue in Haryana. It offers custom décor, dedicated event hosting, and packages from ₹2,500 per person — rated 4.6★ on Google.",
      },
      {
        question: "What birthday packages does Bella Nosh offer?",
        answer:
          "Bella Nosh offers three birthday packages: Silver (₹2,500/person, min 4 guests), Gold (₹4,000/person, the most popular), and Premium Celebration (₹6,500/person, exclusive private lounge). Each includes a curated menu, décor, and hosting.",
      },
      {
        question: "Can Bella Nosh arrange a surprise birthday setup?",
        answer:
          "Yes — the Bella Nosh events team specialises in surprise birthday setups including custom balloon décor, table arrangements, rose petals, and cake coordination. Book at least 48 hours in advance via WhatsApp.",
      },
      {
        question: "How many guests can Bella Nosh accommodate for a birthday?",
        answer:
          "Bella Nosh can host intimate groups of 4 to large gatherings of 50+ guests. For larger parties, the private lounge section can be exclusively reserved.",
      },
      {
        question: "How do I book a birthday at Bella Nosh?",
        answer:
          "The fastest way is to WhatsApp the events team at +91 90509 00233 with your date, number of guests, and any preferences. The team responds within 2 hours and handles the full coordination.",
      },
    ],
    internalLinks: [
      { label: "View Birthday Packages", href: "/#events", description: "Silver, Gold & Premium Celebration tiers" },
      { label: "Reserve the Venue", href: "/#reservation", description: "Lock in your birthday date" },
      { label: "See Birthday Gallery", href: "/#gallery", description: "Real birthday setups at Bella Nosh" },
      { label: "WhatsApp the Team", href: `${WA}?text=${encodeURIComponent("Hi! I'd like to plan a birthday at Bella Nosh.")}`, description: "Get a response in under 2 hours", external: true },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  // 5. Best Restaurant for Parties in Sonipat
  // ─────────────────────────────────────────────────────────────────────────
  {
    slug: "best-restaurant-parties-sonipat",
    targetKeyword: "Best Restaurant for Parties in Sonipat",
    metaTitle: `Best Restaurant for Parties in Sonipat | ${BRAND.name}`,
    metaDescription:
      "Bella Nosh is Sonipat's best party restaurant — private sections, curated group menus, and event packages for birthdays, farewells, and corporate nights.",
    localKeywords: [
      "best restaurant for parties sonipat",
      "party venue sonipat",
      "group dining sonipat",
      "party restaurant haryana",
      "private party venue murthal",
      "group booking sonipat cafe",
      "event space sonipat restaurant",
      "farewell party sonipat",
    ],
    ogImage:
      "https://images.unsplash.com/photo-1529543544282-ea669407fca3?q=80&w=1200&auto=format&fit=crop",
    canonicalUrl: `${BRAND.websiteUrl}/pages/best-restaurant-parties-sonipat`,
    hero: {
      eyebrow: "Group Parties · Events · Private Hire · Sonipat",
      headline: "Every party deserves",
      headlineAccent: "a venue this good.",
      subheadline:
        "Long tables, high energy, and a kitchen that handles groups of 6 to 50+ without breaking stride. Bella Nosh is Sonipat's go-to party restaurant.",
      image:
        "https://images.unsplash.com/photo-1529543544282-ea669407fca3?q=80&w=2000&auto=format&fit=crop",
      imageAlt: "Group party at Bella Nosh — best party restaurant in Sonipat",
      ctaLabel: "Book for Our Group",
      ctaWhatsAppMsg:
        "Hi Bella Nosh! We'd like to book for a group party. Can you share availability and group menu options?",
    },
    introHeadline: "Sonipat's most trusted party venue",
    introBody:
      "Whether it's a farewell of 14, a birthday bash of 30, or a corporate team night for 50+ — Bella Nosh handles every group with the same level of attention. The space is designed for energy: long tables that keep the group together, a menu with crowd-pleasing variety, and a team that's done hundreds of events and knows what makes them unforgettable. Private section hire, dedicated hosting, curated group menus, and seamless WhatsApp coordination from day one.",
    faqs: [
      {
        question: "What is the best restaurant for a party in Sonipat?",
        answer:
          "Bella Nosh is the most popular party venue in Sonipat — 300+ events hosted, 4.6★ rated, with space for groups of 6 to 50+. Private section hire, dedicated hosting, and curated group menus are all available.",
      },
      {
        question: "Can Bella Nosh host a large group of 30–50 people?",
        answer:
          "Yes. Bella Nosh regularly hosts groups of 30–50+ for birthdays, farewells, reunions, and corporate events. For large groups, advance booking of at least 3–5 days is recommended.",
      },
      {
        question: "Is there a dedicated event coordinator at Bella Nosh?",
        answer:
          "Yes. Every event booking at Bella Nosh gets a dedicated events host who manages the coordination from the first WhatsApp message to the last dessert being served.",
      },
      {
        question: "What group menu options are available?",
        answer:
          "Bella Nosh offers curated set menus for groups at every budget level. Options range from 2-course set menus (Silver package) to 4-course chef's signature menus (Premium). Custom menus can also be arranged.",
      },
      {
        question: "How far in advance should I book a group event?",
        answer:
          "For groups under 15, 48 hours notice is usually enough. For 15–30 guests, book 3 days ahead. For 30+ guests or full section hire, aim for at least 5–7 days advance booking.",
      },
    ],
    internalLinks: [
      { label: "Event Packages", href: "/#events", description: "Silver, Gold & Premium group packages" },
      { label: "Reserve for Your Group", href: "/#reservation", description: "Lock in your date and guest count" },
      { label: "View the Menu", href: "/#menu", description: "Crowd-pleasing food for every taste" },
      { label: "Party Gallery", href: "/#gallery", description: "See real group events at Bella Nosh" },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  // 6. Instagrammable Cafe in Haryana
  // ─────────────────────────────────────────────────────────────────────────
  {
    slug: "instagrammable-cafe-haryana",
    targetKeyword: "Instagrammable Cafe in Haryana",
    metaTitle: `Most Instagrammable Cafe in Haryana | ${BRAND.name}`,
    metaDescription:
      "Bella Nosh is Haryana's most Instagrammable café — cinematic décor, photogenic food, and an atmosphere built to be experienced and shared. Tag #BellaNosh.",
    localKeywords: [
      "instagrammable cafe haryana",
      "photogenic cafe sonipat",
      "aesthetic cafe murthal road",
      "instagram cafe haryana",
      "best looking cafe haryana",
      "food photography cafe sonipat",
      "reels cafe haryana",
      "aesthetic restaurant haryana",
    ],
    ogImage:
      "https://images.unsplash.com/photo-1565958011703-44f9829ba187?q=80&w=1200&auto=format&fit=crop",
    canonicalUrl: `${BRAND.websiteUrl}/pages/instagrammable-cafe-haryana`,
    hero: {
      eyebrow: "Most Photographed Café · Haryana",
      headline: "Made for the moment.",
      headlineAccent: "Made for the feed.",
      subheadline:
        "Every corner of Bella Nosh was designed to be experienced — and photographed. 4,200+ posts tagged. 18K+ reel views a week. Haryana's most viral café.",
      image:
        "https://images.unsplash.com/photo-1565958011703-44f9829ba187?q=80&w=2000&auto=format&fit=crop",
      imageAlt: "Instagrammable food and café décor at Bella Nosh Haryana",
      ctaLabel: "Visit & Shoot",
      ctaWhatsAppMsg:
        "Hi Bella Nosh! I'd like to visit for a photo shoot / content session. Can you share table availability?",
    },
    introHeadline: "Haryana's most photographed café — and it earns it",
    introBody:
      "Bella Nosh doesn't just look good in photos — it was designed to. From the warm amber lighting to the artful plating of every dish, the space rewards curiosity with a new visual at every turn. Dishes like the Chocolate Lava Cake, Blue Lagoon mocktail, and Loaded Bella Fries aren't just delicious — they're conversation-starting content. The community shows up, too: 4,200+ posts tagged #BellaNosh, 18K+ reel views per week, and a growing reputation as Haryana's most-shared dining destination.",
    faqs: [
      {
        question: "What is the most Instagrammable café in Haryana?",
        answer:
          "Bella Nosh in Sonipat is consistently Haryana's most shared café on Instagram — with 4,200+ tagged posts and 18K+ reel views per week. The interior, lighting, and food are all designed to be photographed.",
      },
      {
        question: "Which dishes at Bella Nosh are best for Instagram?",
        answer:
          "The most photographed dishes are the Chocolate Lava Cake, Blue Lagoon mocktail, Loaded Bella Fries, and the BBQ Chicken Pizza. The dessert plating and drinks are especially popular for reels and Stories.",
      },
      {
        question: "What is the Instagram handle for Bella Nosh?",
        answer:
          "Follow Bella Nosh on Instagram at @bella.nosh. Tag your photos with #BellaNosh and #BellaNoshMoments — the best content gets reposted by the official page.",
      },
      {
        question: "Is the interior of Bella Nosh good for content creation?",
        answer:
          "Yes — the warm ambient lighting, stylish lounge furniture, and decorated event setups make every corner photogenic. Many content creators and food bloggers choose Bella Nosh specifically for shoots.",
      },
      {
        question: "Can I book Bella Nosh for a dedicated photo or reel shoot?",
        answer:
          "Yes. WhatsApp the team at +91 90509 00233 to discuss off-peak shoot slots or content collaboration opportunities.",
      },
    ],
    internalLinks: [
      { label: "See the Gallery", href: "/#gallery", description: "Browse real photos from Bella Nosh" },
      { label: "View the Menu", href: "/#menu", description: "Discover the most photographed dishes" },
      { label: "Follow on Instagram", href: "https://instagram.com/bella.nosh", description: "@bella.nosh · tag #BellaNosh", external: true },
      { label: "Book a Table", href: "/#reservation", description: "Plan your Bella Nosh content day" },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  // 7. Private Dining Sonipat
  // ─────────────────────────────────────────────────────────────────────────
  {
    slug: "private-dining-sonipat",
    targetKeyword: "Private Dining Sonipat",
    metaTitle: `Private Dining in Sonipat | ${BRAND.name} — Exclusive Tables`,
    metaDescription:
      "Bella Nosh offers Sonipat's best private dining experience — exclusive cabin seating, curated menus, and dedicated hosting. Perfect for anniversaries, corporate dinners & VIP evenings.",
    localKeywords: [
      "private dining sonipat",
      "private cabin restaurant sonipat",
      "exclusive dining haryana",
      "private table booking sonipat",
      "vip dining sonipat",
      "private event dining haryana",
      "intimate dining murthal road",
      "corporate private dining sonipat",
    ],
    ogImage:
      "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=1200&auto=format&fit=crop",
    canonicalUrl: `${BRAND.websiteUrl}/pages/private-dining-sonipat`,
    hero: {
      eyebrow: "Private Dining · VIP Experiences · Sonipat",
      headline: "When the evening belongs",
      headlineAccent: "entirely to you.",
      subheadline:
        "Bella Nosh offers Sonipat's most coveted private dining experience — a dedicated space, a curated menu, and a team focused entirely on your table.",
      image:
        "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=2000&auto=format&fit=crop",
      imageAlt: "Private dining setup at Bella Nosh Sonipat",
      ctaLabel: "Enquire for Private Dining",
      ctaWhatsAppMsg:
        "Hi Bella Nosh! I'm interested in a private dining experience. Can you share what's available and for how many guests?",
    },
    introHeadline: "Sonipat's only true private dining experience",
    introBody:
      "Bella Nosh's private dining offering goes beyond a reserved table — it's an exclusive section of the lounge, dedicated service, a personalised menu, and the kind of attention to detail you'd expect from a five-star property. Whether it's a milestone anniversary, a corporate client dinner, a proposal dinner, or just an evening you want to feel like no one else exists — this is where Sonipat's most discerning guests come. Contact the team directly on WhatsApp for custom arrangements, dietary preferences, and availability.",
    faqs: [
      {
        question: "Does Bella Nosh offer private dining in Sonipat?",
        answer:
          "Yes. Bella Nosh offers private cabin seating and full private lounge section hire in Sonipat. Ideal for intimate dinners of 2–6 or larger private events of up to 50 guests.",
      },
      {
        question: "What occasions is private dining at Bella Nosh best for?",
        answer:
          "Private dining at Bella Nosh is popular for anniversaries, marriage proposals, corporate client dinners, VIP evenings, family celebrations, and milestone birthday dinners.",
      },
      {
        question: "Can I customise the menu for a private dinner?",
        answer:
          "Yes. The Bella Nosh chef's team can work with you on a customised set menu for private dining. Dietary preferences, allergies, and specific courses can all be accommodated with advance notice.",
      },
      {
        question: "How do I book private dining at Bella Nosh?",
        answer:
          "WhatsApp the events team at +91 90509 00233 with your date, guest count, and occasion. The team will confirm availability and arrange all details within 2 hours.",
      },
      {
        question: "What is the cost of private dining at Bella Nosh?",
        answer:
          "Private dining packages start from ₹4,000 per person (Gold tier) and go up to ₹6,500 per person (Premium, exclusive section). Custom pricing is available for corporate bookings. All packages include dedicated hosting and a curated menu.",
      },
    ],
    internalLinks: [
      { label: "Celebration Packages", href: "/#events", description: "Gold & Premium exclusive dining tiers" },
      { label: "Make a Reservation", href: "/#reservation", description: "Book your private table" },
      { label: "Contact the Team", href: "/#contact", description: "Speak directly with our events team" },
      { label: "View the Menu", href: "/#menu", description: "Curated menus for every private occasion" },
    ],
  },
];

export function getSeoPage(slug: string): SeoLandingPage | undefined {
  return SEO_LANDING_PAGES.find((p) => p.slug === slug);
}
