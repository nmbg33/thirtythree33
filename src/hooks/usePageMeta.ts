import { useEffect } from "react";

type PageMeta = {
  title: string;
  description?: string;
  ogImage?: string;
  canonical?: string;
  /** Set to "noindex" for thin pages (404, drafts). Default: index,follow */
  robots?: string;
  /** Optional schema.org JSON-LD object(s) appended to <head> */
  jsonLd?: Record<string, unknown> | Record<string, unknown>[];
};

const SITE_NAME = "thirtythree";
const SITE_ORIGIN = "https://thirtythree.agency";
const JSON_LD_ID = "page-jsonld";

function setMeta(selector: string, attr: string, value: string) {
  let el = document.head.querySelector<HTMLMetaElement | HTMLLinkElement>(selector);
  if (!el) {
    if (selector.startsWith("link")) {
      el = document.createElement("link");
      const rel = selector.match(/rel="([^"]+)"/)?.[1];
      if (rel) (el as HTMLLinkElement).rel = rel;
    } else {
      el = document.createElement("meta");
      const name = selector.match(/name="([^"]+)"/)?.[1];
      const prop = selector.match(/property="([^"]+)"/)?.[1];
      if (name) (el as HTMLMetaElement).name = name;
      if (prop) el.setAttribute("property", prop);
    }
    document.head.appendChild(el);
  }
  el.setAttribute(attr, value);
}

function setJsonLd(data: Record<string, unknown> | Record<string, unknown>[]) {
  let script = document.head.querySelector<HTMLScriptElement>(`script#${JSON_LD_ID}`);
  if (!script) {
    script = document.createElement("script");
    script.id = JSON_LD_ID;
    script.type = "application/ld+json";
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(data);
}

function clearJsonLd() {
  const script = document.head.querySelector(`script#${JSON_LD_ID}`);
  if (script) script.remove();
}

export function usePageMeta({
  title,
  description,
  ogImage,
  canonical,
  robots = "index,follow",
  jsonLd,
}: PageMeta) {
  useEffect(() => {
    const fullTitle = title.includes(SITE_NAME) ? title : `${title} — ${SITE_NAME}`;
    document.title = fullTitle;

    setMeta('meta[name="robots"]', "content", robots);
    setMeta('meta[property="og:title"]', "content", fullTitle);
    setMeta('meta[name="twitter:title"]', "content", fullTitle);

    if (description) {
      setMeta('meta[name="description"]', "content", description);
      setMeta('meta[property="og:description"]', "content", description);
      setMeta('meta[name="twitter:description"]', "content", description);
    }

    const path = typeof window !== "undefined" ? window.location.pathname : "/";
    const url = canonical || `${SITE_ORIGIN}${path}`;
    setMeta('link[rel="canonical"]', "href", url);
    setMeta('meta[property="og:url"]', "content", url);

    if (ogImage) {
      const img = ogImage.startsWith("http") ? ogImage : `${SITE_ORIGIN}${ogImage}`;
      setMeta('meta[property="og:image"]', "content", img);
      setMeta('meta[name="twitter:image"]', "content", img);
    }

    if (jsonLd) {
      setJsonLd(jsonLd);
    } else {
      clearJsonLd();
    }

    return () => {
      clearJsonLd();
    };
  }, [title, description, ogImage, canonical, robots, jsonLd]);
}
