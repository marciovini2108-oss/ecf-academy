import { useEffect } from "react";
import { HOME_DOCUMENT_TITLE, SITE_NAME, SITE_URL } from "../data/seo";
import { getPageDescription } from "./pageDescription";
import { getPageTitle } from "./pageTitle";

export function useNoIndex() {
  useEffect(() => {
    const meta = document.createElement("meta");
    meta.setAttribute("name", "robots");
    meta.setAttribute("content", "noindex");
    document.head.appendChild(meta);
    return () => meta.remove();
  }, []);
}

export function useDocumentMetadata(pathname: string) {
  useEffect(() => {
    const title = getPageTitle(pathname);
    const documentTitle =
      pathname === "/" ? HOME_DOCUMENT_TITLE : `${title} · ${SITE_NAME}`;
    document.title = documentTitle;
    const description = getPageDescription(pathname);
    let meta = document.querySelector<HTMLMetaElement>(
      'meta[name="description"]',
    );
    if (!meta) {
      meta = document.createElement("meta");
      meta.setAttribute("name", "description");
      document.head.appendChild(meta);
    }
    meta.setAttribute("content", description);

    let canonical = document.querySelector<HTMLLinkElement>(
      'link[rel="canonical"]',
    );
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.setAttribute("rel", "canonical");
      document.head.appendChild(canonical);
    }
    canonical.setAttribute("href", `${SITE_URL}${pathname}`);

    const setProperty = (property: string, content: string) => {
      let element = document.querySelector<HTMLMetaElement>(
        `meta[property="${property}"]`,
      );
      if (!element) {
        element = document.createElement("meta");
        element.setAttribute("property", property);
        document.head.appendChild(element);
      }
      element.setAttribute("content", content);
    };
    setProperty("og:title", documentTitle);
    setProperty("og:description", description);
    setProperty("og:url", `${SITE_URL}${pathname}`);

    let structured = document.querySelector<HTMLScriptElement>(
      "script[data-seo-topic]",
    );
    if (!structured) {
      structured = document.createElement("script");
      structured.type = "application/ld+json";
      structured.setAttribute("data-seo-topic", "true");
      document.head.appendChild(structured);
    }
    structured.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@type": pathname.startsWith("/guias/") ? "TechArticle" : "WebPage",
      name: title,
      description,
      url: `${SITE_URL}${pathname}`,
      inLanguage: "pt-BR",
      isPartOf: { "@type": "WebSite", name: SITE_NAME },
    });
  }, [pathname]);
}

export function useScrollToHash(pathname: string, hash: string) {
  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        // jsdom não implementa scrollIntoView
        // eslint-disable-next-line @typescript-eslint/no-unnecessary-condition
        target.scrollIntoView?.();
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [hash, pathname]);
}
