import { useEffect } from "react";

interface SEOProps {
  title?: string;
  description?: string;
  ogTitle?: string;
  ogDescription?: string;
  ogImage?: string;
  ogUrl?: string;
  keywords?: string;
}

const DEFAULT = {
  siteName: "BuildEstate India",
  description:
    "India's most trusted real estate partner. Discover premium residential projects across Mumbai, Bangalore, Pune, Hyderabad & more. RERA registered. 25 years of excellence.",
  ogImage: "/assets/generated/og-preview.jpg",
};

function setMeta(name: string, content: string, property = false) {
  const attr = property ? "property" : "name";
  let el = document.querySelector<HTMLMetaElement>(`meta[${attr}="${name}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, name);
    document.head.appendChild(el);
  }
  el.setAttribute("content", content);
}

export function useSEO({
  title,
  description,
  ogTitle,
  ogDescription,
  ogImage,
  ogUrl,
  keywords,
}: SEOProps = {}) {
  useEffect(() => {
    const fullTitle = title
      ? title.includes(DEFAULT.siteName)
        ? title
        : `${title} | ${DEFAULT.siteName}`
      : DEFAULT.siteName;
    document.title = fullTitle;

    const desc = description ?? DEFAULT.description;
    setMeta("description", desc);
    if (keywords) setMeta("keywords", keywords);

    setMeta("og:type", "website", true);
    setMeta("og:site_name", DEFAULT.siteName, true);
    setMeta("og:title", ogTitle ?? fullTitle, true);
    setMeta("og:description", ogDescription ?? desc, true);
    setMeta("og:image", ogImage ?? DEFAULT.ogImage, true);
    setMeta("og:url", ogUrl ?? window.location.href, true);

    setMeta("twitter:card", "summary_large_image");
    setMeta("twitter:title", ogTitle ?? fullTitle);
    setMeta("twitter:description", ogDescription ?? desc);
    setMeta("twitter:image", ogImage ?? DEFAULT.ogImage);
  }, [title, description, ogTitle, ogDescription, ogImage, ogUrl, keywords]);
}
