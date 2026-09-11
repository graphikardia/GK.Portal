import type { Metadata, Viewport } from "next";
import { Inter, Newsreader } from "next/font/google";
import "@/app/globals.css";
import { CookieConsentBanner } from "@/components/new/CookieConsentBanner";
import RouteScroll from "@/components/new/RouteScroll";
import { ThemeProvider } from "@/components/new/theme";

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

const serif = Newsreader({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#050505" },
    { media: "(prefers-color-scheme: light)", color: "#f7f5f2" },
  ],
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://graphikardia.com"),
  title: {
    default: "Graphikardia — Web Design & Digital Marketing in Bangalore",
    template: "%s | Graphikardia",
  },
  description:
    "Graphikardia is a web design, SEO, and performance marketing studio in Bangalore, India. We build fast, accessible websites and run campaigns that report on results.",
  icons: {
    icon: "/favicon.png",
    apple: "/apple-touch-icon.png",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://graphikardia.com",
    siteName: "Graphikardia",
    title: "Graphikardia — Web Design & Digital Marketing in Bangalore",
    description:
      "Web design, SEO, and performance marketing in Bangalore, India — with honest reporting on results.",
    images: [
      {
        url: "https://graphikardia.com/opengraph-image.png",
        width: 1200,
        height: 630,
        alt: "Graphikardia — web design and digital marketing studio in Bangalore, India.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Graphikardia — Web Design & Digital Marketing in Bangalore",
    description:
      "Web design, SEO, and performance marketing in Bangalore, India — with honest reporting on results.",
    images: ["/twitter-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  "@id": "https://graphikardia.com/#organization",
  "name": "Graphikardia",
  "alternateName": "Graphikardia Branding & Digital Marketing Agency",
  "url": "https://graphikardia.com",
  "logo": "https://graphikardia.com/logo-light.png",
  "image": "https://graphikardia.com/opengraph-image.png",
  "telephone": "+917975594203",
  "email": "hello@graphikardia.com",
  "address": {
    "@type": "PostalAddress",
    "addressLocality": "Bangalore",
    "addressRegion": "Karnataka",
    "addressCountry": "IN",
  },
  "areaServed": "IN",
  "priceRange": "$$",
  "sameAs": [
    "https://instagram.com/graphikardia",
    "https://linkedin.com/company/graphikardia",
    "https://facebook.com/graphikardia",
  ],
  "hasOfferCatalog": {
    "@type": "OfferCatalog",
    "name": "Graphikardia services",
    "itemListElement": [
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Website Development",
          "description":
            "Fast, accessible websites built with Next.js and React, engineered for core web vitals and maintainability.",
        },
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Search Engine Optimization (SEO)",
          "description":
            "Technical, on-page, and local SEO that removes blockers to visibility and builds content around search intent.",
        },
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Performance Marketing",
          "description":
            "Paid campaigns across search and social with regular reporting on spend, conversions, and what was optimized.",
        },
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "AI Integration",
          "description":
            "Custom chatbots and workflow automations that connect existing data sources to customer touchpoints.",
        },
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Social Media Handling",
          "description":
            "Content calendars, publishing, community management, and reporting across social channels.",
        },
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "Service",
          "name": "Branding & Designing",
          "description":
            "Logos, identity systems, and visual design that give a brand a consistent, professional voice.",
        },
      },
    ],
  },
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": "https://graphikardia.com/#website",
  "url": "https://graphikardia.com",
  "name": "Graphikardia",
  "publisher": { "@id": "https://graphikardia.com/#organization" },
  "inLanguage": "en-IN",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${inter.variable} ${serif.variable} scroll-smooth antialiased bg-bg text-fg`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var s=localStorage.getItem('graphikardia-theme');var t=(s==='light'||s==='dark')?s:'light';var r=document.documentElement;r.setAttribute('data-theme',t);r.style.colorScheme=t;r.style.backgroundColor=t==='light'?'#f7f5f2':'#050505';}catch(e){document.documentElement.setAttribute('data-theme','light');}}());`,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
      </head>
      <body className="flex min-h-screen flex-col font-sans">
        <ThemeProvider>{children}</ThemeProvider>
        <RouteScroll />
        <CookieConsentBanner />
        <div className="grain" aria-hidden="true" />
      </body>
    </html>
  );
}