/**
 * Re-exports from the centralized content layer.
 * Existing imports like `@/components/footer/footerData` continue to work unchanged.
 */
export type { QuickAction, SocialLink, BusinessHours } from "@/content/types";
export {
  FOOTER_NAV,
  SOCIAL_LINKS,
  QUICK_ACTIONS,
  VIP_WHATSAPP_MSG,
} from "@/content/config";

export { HOURS as HOURS_INFO } from "@/content/config";

import { LOCATION, CONTACT, SOCIAL } from "@/content/config";

export const LOCATION_INFO = {
  address:   LOCATION.street,
  city:      `${LOCATION.city}, ${LOCATION.state} ${LOCATION.pin}`,
  mapUrl:    LOCATION.mapUrl,
  phone:     CONTACT.phone,
  callUrl:   CONTACT.phoneUrl,
  whatsApp:  CONTACT.whatsAppUrl,
  instagram: SOCIAL.instagram,
};
