/**
 * Re-exports from the centralized content layer.
 * Existing imports like `@/components/events/eventData` continue to work unchanged.
 */
export type { EventType, EventTypeItem, EventPackage } from "@/content/events";
export { WHATSAPP_NUMBER, buildWhatsAppUrl, EVENT_TYPES, EVENT_PACKAGES } from "@/content/events";
