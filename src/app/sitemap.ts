import type { MetadataRoute } from "next";
import { defaults } from "@/data/content";
import { getContent } from "@/lib/store";
import { SITE_URL, serviceUrl } from "@/lib/seo";

export const dynamic = "force-dynamic";

export default function sitemap(): MetadataRoute.Sitemap {
  const c = getContent("graphikardia", defaults);
  const langs = { languages: { "en-IN": SITE_URL, "kn-IN": `${SITE_URL}/kn`, "hi-IN": `${SITE_URL}/hi` } };
  return [
    { url: SITE_URL, changeFrequency: "weekly", priority: 1, alternates: langs },
    { url: `${SITE_URL}/kn`, changeFrequency: "monthly", priority: 0.6, alternates: langs },
    { url: `${SITE_URL}/hi`, changeFrequency: "monthly", priority: 0.6, alternates: langs },
    { url: `${SITE_URL}/clinics`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE_URL}/ai-receptionist-for-clinics`, changeFrequency: "monthly", priority: 0.9 },
    { url: `${SITE_URL}/packages`, changeFrequency: "monthly", priority: 0.8 },
    ...c.vitals.map((v) => ({ url: serviceUrl(v), changeFrequency: "monthly" as const, priority: 0.8 })),
    ...c.caseStudies.map((s) => ({ url: `${SITE_URL}/work/${s.slug}`, changeFrequency: "monthly" as const, priority: 0.8 })),
    ...["work", "services", "videos", "about", "contact"].map((p) => ({ url: `${SITE_URL}/${p}`, changeFrequency: "monthly" as const, priority: 0.8 })),
    { url: `${SITE_URL}/notes`, changeFrequency: "weekly", priority: 0.7 },
    ...c.notes.map((n) => ({ url: `${SITE_URL}/notes/${n.slug}`, lastModified: n.date, changeFrequency: "monthly" as const, priority: 0.7 })),
    { url: `${SITE_URL}/privacy`, changeFrequency: "yearly", priority: 0.2 },
    { url: `${SITE_URL}/terms`, changeFrequency: "yearly", priority: 0.2 },
    { url: `${SITE_URL}/llms.txt`, changeFrequency: "monthly", priority: 0.3 },
  ];
}
