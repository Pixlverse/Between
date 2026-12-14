import { site } from "./site";

const orgId = `${site.url}/#organization`;

/** A page of the site, with its place in the breadcrumb trail. */
export function pageSchema({ path, name, description }: { path: string; name: string; description: string }) {
  const url = `${site.url}${path}`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name,
        description,
        isPartOf: { "@id": `${site.url}/#website` },
        about: { "@id": orgId },
        inLanguage: "en",
        breadcrumb: { "@id": `${url}#breadcrumb` },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: site.url },
          { "@type": "ListItem", position: 2, name, item: url },
        ],
      },
    ],
  };
}

/** Questions and answers shown on a page. */
export function faqSchema(path: string, items: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${site.url}${path}#faq`,
    mainEntity: items.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

/** The services offered, as a catalogue. */
export function servicesSchema(items: { title: string; text: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "OfferCatalog",
    "@id": `${site.url}/what-we-do#services`,
    name: "What we do",
    itemListElement: items.map((s) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: s.title, description: s.text, provider: { "@id": orgId } },
    })),
  };
}
