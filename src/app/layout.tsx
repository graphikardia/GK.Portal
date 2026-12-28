import type { Metadata, Viewport } from "next";
import { Schibsted_Grotesk } from "next/font/google";
import { headers } from "next/headers";
import { defaults } from "@/data/content";
import { getContent } from "@/lib/store";
import { SITE_URL } from "@/lib/seo";
import { Analytics } from "@/components/Analytics";
import "./globals.css";

const sans = Schibsted_Grotesk({ subsets: ["latin"], variable: "--f-sans" });

export async function generateMetadata(): Promise<Metadata> {
  const { seo } = getContent("graphikardia", defaults);
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: seo.title, template: "%s · Graphikardia" },
    description: seo.description,
    keywords: seo.keywords.split(",").map((k) => k.trim()),
    alternates: { canonical: "/", languages: { "en-IN": "/", "kn-IN": "/kn", "hi-IN": "/hi", "x-default": "/" } },
    applicationName: "Graphikardia",
    authors: [{ name: "Graphikardia", url: SITE_URL }],
    creator: "Graphikardia",
    icons: { icon: "/favicon.png", apple: "/apple-touch-icon.png" },
    openGraph: { type: "website", url: SITE_URL, siteName: "Graphikardia", title: seo.title, description: seo.description, locale: "en_IN" },
    twitter: { card: "summary_large_image", title: seo.title, description: seo.description },
    robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
    other: { "geo.region": "IN-KA", "geo.placename": "Bengaluru" },
  };
}

export const viewport: Viewport = { themeColor: "#ff4a2e" };

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const lang = (await headers()).get("x-lang") ?? "en-IN";
  return (
    <html lang={lang} className={sans.variable}>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
