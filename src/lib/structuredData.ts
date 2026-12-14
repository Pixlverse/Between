import { faqs, team } from "@/content/home";
import { site } from "./site";

/** schema.org data describing the business, its people and its FAQ, for search engines and AI answers. */
export function structuredData() {
  const orgId = `${site.url}/#organization`;
  const sameAs = Object.values(site.social).filter(Boolean);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["Organization", "ProfessionalService"],
        "@id": orgId,
        name: "between global",
        alternateName: site.name,
        url: site.url,
        logo: `${site.url}/brand/icon-512.png`,
        image: `${site.url}/brand/logo-reversed.png`,
        slogan: site.tagline,
        description: site.description,
        email: site.email,
        telephone: site.phones.map((p) => p.label),
        address: { "@type": "PostalAddress", addressRegion: site.region, addressCountry: site.country },
        areaServed: ["Kerala", "India", "Worldwide"],
        knowsAbout: [
          "Branding",
          "Brand strategy",
          "Business consulting",
          "Digital marketing",
          "Social media marketing",
          "Meta Ads",
          "Google Ads",
          "Website development",
          "Search engine optimisation (SEO)",
          "Answer engine optimisation (AEO)",
          "Generative engine optimisation (GEO)",
          "Content writing in Malayalam and English",
        ],
        member: team.map((m) =>
          m.org
            ? { "@type": "Organization", name: m.name, description: m.role, url: "https://pixlverse.in" }
            : { "@type": "Person", name: m.name, jobTitle: m.role },
        ),
        ...(sameAs.length ? { sameAs } : {}),
      },
      {
        "@type": "WebSite",
        "@id": `${site.url}/#website`,
        url: site.url,
        name: site.name,
        publisher: { "@id": orgId },
        inLanguage: "en",
      },
      {
        "@type": "FAQPage",
        "@id": `${site.url}/#faq`,
        mainEntity: faqs.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };
}
