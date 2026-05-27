import { SEO_LANDING_PAGES } from "@/content/seo-pages";

export function FooterSeoLinks() {
  return (
    <div className="pt-8 pb-10 border-t border-border/20">
      <p className="text-[10px] uppercase tracking-widest text-muted-foreground/50 font-medium mb-4">
        Popular Searches
      </p>
      <div className="flex flex-wrap gap-x-5 gap-y-2">
        {SEO_LANDING_PAGES.map((page) => (
          <a
            key={page.slug}
            href={`/pages/${page.slug}`}
            className="text-[12px] text-muted-foreground/60 hover:text-primary transition-colors whitespace-nowrap"
          >
            {page.targetKeyword}
          </a>
        ))}
      </div>
    </div>
  );
}
