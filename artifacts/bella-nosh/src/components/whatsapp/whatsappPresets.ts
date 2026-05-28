/**
 * Bella Nosh — WhatsApp Conversion Presets
 *
 * Single source of truth for all inquiry preset messages.
 * Each preset generates a unique pre-filled WhatsApp message.
 * Analytics tracking is stubbed and ready for GTM / GA4 hookup.
 */

import { CONTACT } from "@/content/config";

export interface WAPreset {
  id: string;
  emoji: string;
  label: string;
  sublabel: string;
  message: string;
  badge?: string;
}

export const WA_PRESETS: WAPreset[] = [
  {
    id: "reserve",
    emoji: "🍽️",
    label: "Reserve a Table",
    sublabel: "For tonight or an upcoming visit",
    badge: "Most Popular",
    message: [
      "Hello Bella Nosh! 🍽️",
      "",
      "I'd like to reserve a table.",
      "Could you please let me know your availability?",
      "",
      "I'll share the date, time, and guest count once we're in touch.",
      "Thank you!",
    ].join("\n"),
  },
  {
    id: "birthday",
    emoji: "🎂",
    label: "Birthday Booking",
    sublabel: "Special arrangements & decorations",
    message: [
      "Hello Bella Nosh! 🎂",
      "",
      "I'm planning a birthday celebration and would love to know about your special packages,",
      "decorations, and cake arrangements.",
      "",
      "Looking forward to celebrating with you!",
    ].join("\n"),
  },
  {
    id: "couple",
    emoji: "🕯️",
    label: "Couple / Date Night",
    sublabel: "Anniversary, date, romantic evening",
    message: [
      "Hello Bella Nosh! 🕯️",
      "",
      "I'm planning a special evening for two — an anniversary or a date night.",
      "",
      "Could you suggest your best table arrangements and any romantic packages you offer?",
    ].join("\n"),
  },
  {
    id: "corporate",
    emoji: "💼",
    label: "Corporate Event",
    sublabel: "Team lunches, meetings, brand events",
    message: [
      "Hello Bella Nosh! 💼",
      "",
      "I'm looking to organise a corporate gathering at your venue.",
      "",
      "Could you share your capacity, catering menu, AV options,",
      "and availability for private bookings?",
    ].join("\n"),
  },
  {
    id: "menu",
    emoji: "📋",
    label: "Menu Inquiry",
    sublabel: "Dishes, dietary needs, daily specials",
    message: [
      "Hello Bella Nosh! 📋",
      "",
      "I'd love to learn more about your current menu —",
      "especially specials, dietary-friendly options, and any seasonal dishes.",
      "",
      "Could you help?",
    ].join("\n"),
  },
  {
    id: "general",
    emoji: "💬",
    label: "General Inquiry",
    sublabel: "Any question about Bella Nosh",
    message: [
      "Hello Bella Nosh! 👋",
      "",
      "I have a question and would love to chat.",
      "Could someone get back to me on WhatsApp?",
    ].join("\n"),
  },
];

export function buildPresetUrl(preset: WAPreset): string {
  return `${CONTACT.whatsAppUrl}?text=${encodeURIComponent(preset.message)}`;
}

/**
 * Analytics tracking — fire-and-forget.
 * Stores click events in sessionStorage.
 * Replace the stub with your GTM / GA4 call when ready.
 */
export function trackWAClick(presetId: string): void {
  try {
    // window.gtag?.("event", "whatsapp_click", { preset_id: presetId });
    // window.dataLayer?.push({ event: "wa_funnel_click", preset_id: presetId });
    const key = "bn_wa_clicks";
    const existing: Array<{ id: string; ts: number }> = JSON.parse(
      sessionStorage.getItem(key) ?? "[]"
    );
    existing.push({ id: presetId, ts: Date.now() });
    sessionStorage.setItem(key, JSON.stringify(existing.slice(-50)));
  } catch {
    // never throw for analytics
  }
}
