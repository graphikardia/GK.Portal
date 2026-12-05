import type { Metadata, Viewport } from "next";
import { Instrument_Serif, Geist, Geist_Mono } from "next/font/google";
import { defaults } from "@/data/content";
import { getContent } from "@/lib/store";
import { SITE_URL } from "@/lib/seo";
import { Analytics } from "@/components/Analytics";
import { themeScript } from "@/lib/theme";
import "./globals.css";

const serif = Instrument_Serif({ subsets: ["latin"], weight: "400", style: ["normal", "italic"], variable: "--f-serif" });
const sans = Geist({ subsets: ["latin"], variable: "--f-sans" });
const mono = Geist_Mono({ subsets: ["latin"], variable: "--f-mono" });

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

export const viewport: Viewport = { themeColor: "#0d0b0a" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" suppressHydrationWarning className={`${serif.variable} ${sans.variable} ${mono.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
