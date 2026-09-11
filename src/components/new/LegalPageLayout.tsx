import Link from "next/link";
import { Header } from "@/components/new/Header";
import { Footer } from "@/components/new/Footer";

const BASE_URL = "https://graphikardia.com";

export function LegalPageLayout({
  pageTitle,
  path,
  lastUpdated,
  children,
}: Readonly<{
  pageTitle: string;
  path: string;
  lastUpdated: string;
  children: React.ReactNode;
}>) {
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: BASE_URL,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: pageTitle,
        item: `${BASE_URL}${path}`,
      },
    ],
  };

  return (
    <>
      <Header />
      <main
        id="main-content"
        tabIndex={-1}
        className="mx-auto w-full max-w-4xl flex-1 px-6 pt-32 pb-24 outline-none md:px-12"
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
        />
        <nav aria-label="Breadcrumb" className="mb-6 w-full">
          <ol className="flex flex-wrap items-center gap-2 text-sm font-sans text-muted">
            <li className="flex items-center gap-2">
              <Link href="/" className="link-muted outline-none">
                Home
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-muted">
              {pageTitle}
            </li>
          </ol>
        </nav>
        <article className="w-full font-sans text-muted">
          <h1 className="mb-2 font-serif text-4xl font-bold text-fg md:text-5xl">{pageTitle}</h1>
          <p className="mb-12 border-b border-line pb-4 text-sm uppercase tracking-widest text-muted">
            Last Updated: {lastUpdated}
          </p>
          {children}
        </article>
      </main>
      <Footer />
    </>
  );
}