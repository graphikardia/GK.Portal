import type { GraphikardiaContent, Vital } from "@/data/content";

export const SITE_URL = process.env.SITE_URL || "https://www.graphikardia.com";
export const slugify = (s: string) => s.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
export const serviceUrl = (v: Vital) => `${SITE_URL}/services/${slugify(v.title)}`;

/** One connected graph: Organization ↔ WebSite ↔ Founder ↔ Services ↔ FAQ, so search and AI engines see a single entity. */
export function orgGraph(c: GraphikardiaContent) {
  const org = `${SITE_URL}/#org`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["Organization", "ProfessionalService"],
        "@id": org,
        name: "Graphikardia",
        url: SITE_URL,
        logo: `${SITE_URL}/icon-512.png`,
        image: `${SITE_URL}/opengraph-image`,
        email: c.studio.email,
        description: c.seo.description,
        slogan: "Brands with a pulse",
        foundingDate: String(c.studio.founded),
        areaServed: [{ "@type": "City", name: "Bengaluru" }, { "@type": "Country", name: "India" }],
        address: { "@type": "PostalAddress", addressLocality: "Bengaluru", addressRegion: "Karnataka", addressCountry: "IN" },
        founder: { "@type": "Person", "@id": "https://gokula.graphikardia.com/#person", name: c.founder.name, url: c.studio.founderSite },
        sameAs: [c.studio.instagram, c.studio.founderSite],
        knowsAbout: ["Web design", "Next.js", "Search engine optimization", "Healthcare marketing", "Performance marketing", "Instagram reels", "AI chatbots"],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Services",
          itemListElement: c.vitals.map((v) => ({
            "@type": "Offer",
            itemOffered: { "@type": "Service", name: v.title, description: v.lede, url: serviceUrl(v), provider: { "@id": org } },
          })),
        },
      },
      { "@type": "WebSite", "@id": `${SITE_URL}/#site`, url: SITE_URL, name: "Graphikardia", publisher: { "@id": org }, inLanguage: "en-IN" },
      {
        "@type": "FAQPage",
        "@id": `${SITE_URL}/#faq`,
        mainEntity: c.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
      },
    ],
  };
}
