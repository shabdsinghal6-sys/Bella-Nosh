import { CONTACT } from "@/content/config";

export const OCCASIONS = [
  { id: "casual",      label: "Casual Dining",   emoji: "🍽️" },
  { id: "birthday",    label: "Birthday",         emoji: "🎂" },
  { id: "date",        label: "Date Night",       emoji: "🕯️" },
  { id: "anniversary", label: "Anniversary",      emoji: "💍" },
  { id: "group",       label: "Group Gathering",  emoji: "🥂" },
  { id: "corporate",   label: "Corporate Meetup", emoji: "💼" },
] as const;

export type OccasionId = (typeof OCCASIONS)[number]["id"];

export const TIME_SLOTS = [
  "2:00 PM", "2:30 PM", "3:00 PM", "3:30 PM",
  "4:00 PM", "4:30 PM", "5:00 PM", "5:30 PM",
  "6:00 PM", "6:30 PM", "7:00 PM", "7:30 PM",
  "8:00 PM", "8:30 PM", "9:00 PM", "9:30 PM",
  "10:00 PM", "10:30 PM", "11:00 PM",
];

export interface ReservationPayload {
  name: string;
  phone: string;
  date: string;
  time: string;
  guests: number;
  occasion: OccasionId | "";
}

export function buildReservationWhatsApp(payload: ReservationPayload): string {
  const occasionLabel =
    OCCASIONS.find((o) => o.id === payload.occasion)?.label ?? "Casual Dining";

  const lines = [
    `Hello Bella Nosh! I'd like to make a reservation.`,
    ``,
    `👤 Name: ${payload.name || "—"}`,
    `📞 Phone: ${payload.phone || "—"}`,
    `📅 Date: ${payload.date || "—"}`,
    `⏰ Time: ${payload.time || "—"}`,
    `👥 Guests: ${payload.guests}`,
    `🎉 Occasion: ${occasionLabel}`,
    ``,
    `Please confirm availability. Thank you!`,
  ];

  return `${CONTACT.whatsAppUrl}?text=${encodeURIComponent(lines.join("\n"))}`;
}

export interface QuickInquiry {
  id: string;
  label: string;
  sublabel: string;
  message: string;
}

export const QUICK_INQUIRIES: QuickInquiry[] = [
  {
    id: "table",
    label: "Reserve a Table",
    sublabel: "For tonight or upcoming",
    message: "Hello Bella Nosh! I'd like to reserve a table. Could you let me know availability?",
  },
  {
    id: "birthday",
    label: "Birthday Celebration",
    sublabel: "Special arrangements",
    message:
      "Hello Bella Nosh! I'm planning a birthday celebration and would love to know about special arrangements, decorations, and packages.",
  },
  {
    id: "group",
    label: "Group Gathering",
    sublabel: "6+ guests",
    message:
      "Hello Bella Nosh! I'm planning a group outing for 6+ people. Could you help with seating and arrangements?",
  },
  {
    id: "menu",
    label: "Ask About the Menu",
    sublabel: "Dishes, dietary options",
    message:
      "Hello Bella Nosh! Could you share details about your current menu, specials, and any dietary-friendly options?",
  },
];

export function buildQuickWhatsApp(message: string): string {
  return `${CONTACT.whatsAppUrl}?text=${encodeURIComponent(message)}`;
}
