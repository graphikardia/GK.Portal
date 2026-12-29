import type { Metadata } from "next";
import { defaults } from "@/data/content";
import { getContent } from "@/lib/store";
import { SITE_URL } from "@/lib/seo";
import { LangPage } from "@/components/LangPage";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const d = getContent("graphikardia", defaults).languages.kn;
  return {
    title: { absolute: d.title },
    description: d.description,
    alternates: { canonical: "/kn", languages: { "en-IN": SITE_URL, "kn-IN": `${SITE_URL}/kn`, "hi-IN": `${SITE_URL}/hi`, "x-default": SITE_URL } },
    openGraph: { title: d.title, description: d.description, locale: d.lang.replace("-", "_"), images: ["/opengraph-image"] },
  };
}

export default function Page() {
  return <LangPage d={getContent("graphikardia", defaults).languages.kn} />;
}
