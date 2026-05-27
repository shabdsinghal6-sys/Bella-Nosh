import { BellaNav } from "@/components/bella/BellaNav";
import { SiteFooter } from "@/components/sections/SiteFooter";
import { StickyMobileCTA } from "@/components/nav/StickyMobileCTA";

interface HomeLayoutProps {
  children: React.ReactNode;
}

export function HomeLayout({ children }: HomeLayoutProps) {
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
      <StickyMobileCTA />
    </div>
  );
}
