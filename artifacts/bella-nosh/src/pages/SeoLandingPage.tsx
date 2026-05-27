import { useParams } from "wouter";
import { SeoPageLayout } from "@/layouts/SeoPageLayout";
import { SeoHead } from "@/components/seo/SeoHead";
import { JsonLd } from "@/components/seo/JsonLd";
import { SeoPageHero } from "@/components/seo/SeoPageHero";
import { SeoIntroSection } from "@/components/seo/SeoIntroSection";
import { SeoFaqSection } from "@/components/seo/SeoFaqSection";
import { SeoInternalLinks } from "@/components/seo/SeoInternalLinks";
import { SeoCtaSection } from "@/components/seo/SeoCtaSection";
import { SocialProofBar } from "@/components/sections/SocialProofBar";
import { ContactSection } from "@/components/sections/ContactSection";
import { SEO_LANDING_PAGES, getSeoPage } from "@/content/seo-pages";
import { buildFaqSchema, JSON_LD_LOCAL_BUSINESS } from "@/content/seo";
import NotFound from "@/pages/not-found";

export default function SeoLandingPage() {
  const { slug } = useParams<{ slug: string }>();
  const page = getSeoPage(slug);

  if (!page) return <NotFound />;

  const faqSchema = buildFaqSchema(page.faqs);

  return (
    <SeoPageLayout>
      <SeoHead
        title={page.metaTitle}
        description={page.metaDescription}
        ogImage={page.ogImage}
        canonicalUrl={page.canonicalUrl}
        keywords={page.localKeywords}
      />

      <JsonLd schema={JSON_LD_LOCAL_BUSINESS as Record<string, unknown>} id="local-business" />
      <JsonLd schema={faqSchema as Record<string, unknown>} id={`faq-${page.slug}`} />

      <SeoPageHero hero={page.hero} />
      <SocialProofBar />
      <SeoIntroSection
        headline={page.introHeadline}
        body={page.introBody}
        targetKeyword={page.targetKeyword}
      />
      <SeoFaqSection faqs={page.faqs} targetKeyword={page.targetKeyword} />
      <SeoInternalLinks links={page.internalLinks} />
      <SeoCtaSection ctaWhatsAppMsg={page.hero.ctaWhatsAppMsg} />
      <ContactSection />
    </SeoPageLayout>
  );
}

export { SEO_LANDING_PAGES };
