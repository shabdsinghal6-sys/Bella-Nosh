import { motion } from "framer-motion";
import { FooterVIPStrip } from "@/components/footer/FooterVIPStrip";
import { FooterQuickActions } from "@/components/footer/FooterQuickActions";
import { FooterSeoLinks } from "@/components/footer/FooterSeoLinks";
import { FOOTER_NAV, SOCIAL_LINKS, HOURS_INFO, LOCATION_INFO } from "@/components/footer/footerData";

export function SiteFooter() {
  return (
    <footer
      data-testid="site-footer"
      className="border-t border-border/30 pt-16 pb-10"
      style={{ background: "hsl(0 0% 5%)" }}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8">

        {/* ── VIP retention strip ──────────────────────────────────── */}
        <FooterVIPStrip />

        {/* ── Quick actions ────────────────────────────────────────── */}
        <FooterQuickActions />

        {/* ── Main footer grid ─────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 md:gap-8 mb-14"
        >
          {/* Col 1: Brand */}
          <div className="lg:col-span-1">
            <p className="font-serif text-2xl text-foreground mb-1">Bella Nosh</p>
            <p className="text-[10px] uppercase tracking-widest text-primary font-medium mb-4">
              Dining · Lounge · Events
            </p>
            <p className="text-muted-foreground text-sm leading-relaxed max-w-xs mb-6">
              Sonipat's most talked-about table. Premium modern café & lounge on Murthal Road — where taste meets atmosphere.
            </p>

            {/* Social links */}
            <div className="flex gap-3">
              {SOCIAL_LINKS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid={s.testId}
                  aria-label={s.full}
                  className="text-[10px] uppercase tracking-widest font-semibold text-muted-foreground hover:text-primary transition-colors px-2.5 py-1.5 rounded-lg border border-border/30 hover:border-primary/25"
                >
                  {s.label}
                </a>
              ))}
            </div>
          </div>

          {/* Col 2: Explore nav */}
          <div>
            <p className="text-[10px] uppercase tracking-widest text-primary font-medium mb-5">
              Explore
            </p>
            <ul className="flex flex-col gap-3">
              {FOOTER_NAV.Explore.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    data-testid={`footer-link-${link.label.toLowerCase().replace(/\s+/g, "-")}`}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Hours & Location */}
          <div>
            <p className="text-[10px] uppercase tracking-widest text-primary font-medium mb-5">
              Visit Us
            </p>
            <div className="flex flex-col gap-5">
              {/* Hours */}
              <div>
                <p className="text-[10px] uppercase tracking-widest text-muted-foreground/60 mb-2">
                  Hours
                </p>
                {HOURS_INFO.map((h) => (
                  <div key={h.day} className="flex flex-col gap-0.5">
                    <p className="text-sm text-muted-foreground">{h.day}</p>
                    <p className="text-sm font-medium text-foreground">{h.hours}</p>
                  </div>
                ))}
              </div>

              {/* Address */}
              <div>
                <p className="text-[10px] uppercase tracking-widest text-muted-foreground/60 mb-2">
                  Location
                </p>
                <a
                  href={LOCATION_INFO.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid="footer-directions-link"
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors leading-relaxed group"
                >
                  {LOCATION_INFO.address}
                  <br />
                  {LOCATION_INFO.city}
                  <span className="block text-primary text-[10px] uppercase tracking-wider mt-1 group-hover:text-primary/80 transition-colors">
                    Get Directions →
                  </span>
                </a>
              </div>

              {/* Phone */}
              <div>
                <p className="text-[10px] uppercase tracking-widest text-muted-foreground/60 mb-2">
                  Phone
                </p>
                <a
                  href={LOCATION_INFO.callUrl}
                  data-testid="footer-phone-link"
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors font-medium"
                >
                  {LOCATION_INFO.phone}
                </a>
              </div>
            </div>
          </div>

          {/* Col 4: Connect */}
          <div>
            <p className="text-[10px] uppercase tracking-widest text-primary font-medium mb-5">
              Connect
            </p>
            <ul className="flex flex-col gap-3">
              {FOOTER_NAV.Connect.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-testid={`footer-connect-${link.label.toLowerCase()}`}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>

            {/* Hashtag */}
            <div className="mt-6 pt-5 border-t border-border/20">
              <p className="text-[10px] uppercase tracking-widest text-muted-foreground/60 mb-2">
                Tag your moments
              </p>
              <a
                href="https://instagram.com/explore/tags/BellaNosh"
                target="_blank"
                rel="noopener noreferrer"
                data-testid="footer-hashtag-link"
                className="text-primary text-sm font-medium hover:text-primary/80 transition-colors"
              >
                #BellaNosh
              </a>
              <br />
              <a
                href="https://instagram.com/bella.nosh"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground text-sm hover:text-foreground transition-colors"
              >
                @bella.nosh
              </a>
            </div>
          </div>
        </motion.div>

        {/* ── Popular Searches (SEO internal links) ────────────────── */}
        <FooterSeoLinks />

        {/* ── Bottom bar ───────────────────────────────────────────── */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-7 border-t border-border/20">
          <p className="text-[11px] text-muted-foreground/50">
            © {new Date().getFullYear()} Bella Nosh. Murthal Road, Sonipat.
          </p>
          <div className="flex gap-5">
            {["Privacy Policy", "Terms of Use"].map((item) => (
              <a
                key={item}
                href="#"
                className="text-[11px] text-muted-foreground/40 hover:text-muted-foreground transition-colors"
              >
                {item}
              </a>
            ))}
          </div>
        </div>

      </div>
    </footer>
  );
}
