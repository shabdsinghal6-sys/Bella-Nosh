import { BellaNav } from "@/components/bella/BellaNav";
import { SiteFooter } from "@/components/sections/SiteFooter";
import { StickyMobileCTA } from "@/components/nav/StickyMobileCTA";

interface SeoPageLayoutProps {
  children: React.ReactNode;
}

export function SeoPageLayout({ children }: SeoPageLayoutProps) {
  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col overflow-x-hidden">
      <BellaNav />
      <main className="flex-1 flex flex-col pb-[72px] md:pb-0">
        {children}
      </main>
      <SiteFooter />
      <StickyMobileCTA />
    </div>
  );
}
