import { useState } from "react";
import { BellaNav } from "@/components/bella/BellaNav";
import { SiteFooter } from "@/components/sections/SiteFooter";
import { StickyMobileCTA } from "@/components/nav/StickyMobileCTA";
import { WhatsAppFAB } from "@/components/whatsapp/WhatsAppFAB";
import { WhatsAppInquiryDrawer } from "@/components/whatsapp/WhatsAppInquiryDrawer";

interface HomeLayoutProps {
  children: React.ReactNode;
}

export function HomeLayout({ children }: HomeLayoutProps) {
  const [waDrawerOpen, setWaDrawerOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col overflow-x-hidden">
      <BellaNav />

      {/*
        pb-[72px] on mobile reserves space so the sticky CTA bar
        never overlaps the footer content. Removed on md+.
      */}
      <main className="flex-1 flex flex-col pb-[72px] md:pb-0">
        {children}
      </main>

      <SiteFooter />

      {/* Sticky bottom conversion bar — mobile only, appears after hero */}
      <StickyMobileCTA onWhatsAppClick={() => setWaDrawerOpen(true)} />

      {/* ── WhatsApp Conversion Funnel ─────────────────────────────────────── */}
      {/* FAB — always visible, toggles inquiry drawer */}
      <WhatsAppFAB
        open={waDrawerOpen}
        onToggle={() => setWaDrawerOpen((v) => !v)}
      />

      {/* Inquiry drawer — preset-driven, mobile bottom-sheet / desktop card */}
      <WhatsAppInquiryDrawer
        open={waDrawerOpen}
        onClose={() => setWaDrawerOpen(false)}
      />
    </div>
  );
}
