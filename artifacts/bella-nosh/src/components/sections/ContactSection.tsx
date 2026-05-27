import { buttonVariants } from "@/components/bella/BellaButton";
import { BellaSectionHeader } from "@/components/bella/BellaSectionHeader";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { CONTACT, LOCATION, BRAND, SOCIAL } from "@/content/config";

const ICON_MAP = { MapPin, Clock, Phone, Mail } as const;

const WHATSAPP_EVENTS_URL =
  `${CONTACT.whatsAppUrl}?text=` +
  encodeURIComponent(
    "Hi Bella Nosh! 🎉 I'd like to enquire about a special occasion or private event. Can we talk?"
  );

const contactDetails = [
  {
    icon: "MapPin" as const,
    label: "Location",
    value: LOCATION.fullAddress,
    action: { label: "Get Directions", href: LOCATION.mapUrl },
  },
  {
    icon: "Clock" as const,
    label: "Hours",
    value: "Monday – Sunday · 2:00 PM – 11:30 PM",
    action: null,
  },
  {
    icon: "Phone" as const,
    label: "Phone",
    value: CONTACT.phone,
    action: { label: "Call Now", href: CONTACT.phoneUrl },
  },
  {
    icon: "Mail" as const,
    label: "Website",
    value: BRAND.website,
    action: { label: "Visit Site", href: BRAND.websiteUrl },
  },
];

export function ContactSection() {
  return (
    <section
      id="contact"
      data-testid="section-contact"
      className="py-20 md:py-28 bg-card/20 border-t border-border/40"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <BellaSectionHeader
              eyebrow="Find Us"
              headline="Come as you are."
              headingClassName="text-3xl md:text-4xl lg:text-4xl mb-8"
            />

            <div className="flex flex-col gap-7">
              {contactDetails.map((item, i) => {
                const Icon = ICON_MAP[item.icon];
                return (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -12 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: i * 0.08 }}
                    data-testid={`contact-item-${i}`}
                    className="flex gap-4 items-start"
                  >
                    <div className="mt-0.5 shrink-0 w-9 h-9 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                      <Icon size={16} />
                    </div>
                    <div className="flex-1">
                      <p className="text-[11px] uppercase tracking-widest text-muted-foreground font-medium mb-1">
                        {item.label}
                      </p>
                      <p className="text-sm text-foreground leading-relaxed">{item.value}</p>
                      {item.action && (
                        <a
                          href={item.action.href}
                          className="text-primary text-xs font-medium hover:underline mt-1 inline-block"
                          data-testid={`contact-action-${i}`}
                          target={item.action.href.startsWith("http") ? "_blank" : undefined}
                          rel={item.action.href.startsWith("http") ? "noopener noreferrer" : undefined}
                        >
                          {item.action.label} →
                        </a>
                      )}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="flex flex-col gap-5"
          >
            {/* Google Maps embed */}
            <div
              data-testid="contact-map"
              className="w-full rounded-xl overflow-hidden border border-border/50"
              aria-label="Bella Nosh location on Google Maps"
            >
              <iframe
                title={`${BRAND.name} — ${LOCATION.shortAddress}`}
                src={LOCATION.googleMapsIframe}
                width="100%"
                height="280"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                style={{ border: 0, display: "block" }}
                allowFullScreen
              />
            </div>

            <div className="p-6 rounded-xl border border-border/50 bg-card/40">
              <p className="text-xs uppercase tracking-widest text-primary font-medium mb-2">
                Private enquiries
              </p>
              <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                Planning a special occasion or corporate event? Our events team
                responds within 2 hours on WhatsApp.
              </p>
              <a
                href={WHATSAPP_EVENTS_URL}
                target="_blank"
                rel="noopener noreferrer"
                data-testid="contact-whatsapp-cta"
                className={cn(buttonVariants({ variant: "secondary" }), "w-full inline-flex")}
              >
                WhatsApp Events Team
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
