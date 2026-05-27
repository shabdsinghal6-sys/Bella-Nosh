import { useEffect } from "react";

interface SeoHeadProps {
  title: string;
  description: string;
  ogImage?: string;
  canonicalUrl?: string;
  keywords?: string[];
}

function setMeta(attr: string, key: string, value: string) {
  let el = document.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", value);
}

const DEFAULT_TITLE = "Bella Nosh | Dining · Lounge · Events · Sonipat";

export function SeoHead({ title, description, ogImage, canonicalUrl, keywords }: SeoHeadProps) {
  useEffect(() => {
    const prev = document.title;
    document.title = title;

    setMeta("name", "description", description);
    setMeta("name", "robots", "index, follow");
    if (keywords?.length) setMeta("name", "keywords", keywords.join(", "));

    setMeta("property", "og:title", title);
    setMeta("property", "og:description", description);
    setMeta("property", "og:type", "website");
    setMeta("property", "og:site_name", "Bella Nosh");
    if (ogImage) setMeta("property", "og:image", ogImage);
    if (canonicalUrl) setMeta("property", "og:url", canonicalUrl);

    setMeta("name", "twitter:card", "summary_large_image");
    setMeta("name", "twitter:title", title);
    setMeta("name", "twitter:description", description);
    if (ogImage) setMeta("name", "twitter:image", ogImage);

    let link = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (canonicalUrl) {
      if (!link) {
        link = document.createElement("link");
        link.rel = "canonical";
        document.head.appendChild(link);
      }
      link.href = canonicalUrl;
    }

    return () => {
      document.title = prev || DEFAULT_TITLE;
      const canon = document.querySelector('link[rel="canonical"]');
      if (canon && canonicalUrl) canon.remove();
    };
  }, [title, description, ogImage, canonicalUrl, keywords?.join(",")]);

  return null;
}
