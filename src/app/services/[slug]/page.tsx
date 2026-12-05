import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { defaults } from "@/data/content";
import { getContent } from "@/lib/store";
import { SITE_URL, serviceUrl, slugify } from "@/lib/seo";

export const dynamic = "force-dynamic";

function find(slug: string) {
  const c = getContent("graphikardia", defaults);
  const i = c.vitals.findIndex((v) => slugify(v.title) === slug);
  return { c, v: i >= 0 ? c.vitals[i] : null, i };
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { v } = find((await params).slug);
  if (!v) return {};
  const title = `${v.title} in Bangalore`;
  return {
    title,
    description: v.lede,
    alternates: { canonical: serviceUrl(v) },
    openGraph: { title: `${title} · Graphikardia`, description: v.lede, url: serviceUrl(v) },
  };
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { c, v, i } = find((await params).slug);
  if (!v) notFound();
  const others = c.vitals.filter((x) => x !== v);
  const ld = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Service",
        name: v.title,
        serviceType: v.title,
        description: v.lede,
        url: serviceUrl(v),
        areaServed: [{ "@type": "City", name: "Bengaluru" }, { "@type": "Country", name: "India" }],
        provider: { "@id": `${SITE_URL}/#org`, "@type": "Organization", name: "Graphikardia", url: SITE_URL },
        hasOfferCatalog: { "@type": "OfferCatalog", name: `${v.title} includes`, itemListElement: v.includes.map((x) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: x } })) },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Graphikardia", item: SITE_URL },
          { "@type": "ListItem", position: 2, name: "Services", item: `${SITE_URL}/#vitals` },
          { "@type": "ListItem", position: 3, name: v.title, item: serviceUrl(v) },
        ],
      },
    ],
  };
  return (
    <main className="svc">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, "\\u003c") }} />
      <header className="svc-nav">
        <a href="/" className="nav-mark"><span className="nav-heart" aria-hidden />graphikardia</a>
        <nav className="mono" aria-label="Breadcrumb"><a href="/">Home</a> / <a href="/#vitals">Services</a> / <span>{v.title}</span></nav>
        <a href="/#contact" className="nav-cta">Book a check-up</a>
      </header>
      <p className="eyebrow mono"><span>CH {v.n}</span> {v.reading}</p>
      <h1 className="svc-title">{v.title} <em>in Bangalore</em></h1>
      <p className="svc-lede">{v.lede}</p>
      <section className="svc-grid">
        <div>
          <h2 className="mono">What&apos;s included</h2>
          <ul className="monitor-list svc-list">{v.includes.map((x) => <li key={x}>{x}</li>)}</ul>
        </div>
        <div>
          <h2 className="mono">How we work</h2>
          <ol className="svc-steps">{c.protocol.map((p) => <li key={p.k}><strong>{p.k}.</strong> {p.v}</li>)}</ol>
        </div>
      </section>
      <section className="svc-cta">
        <p>Want a free first reading of your {v.title.toLowerCase()}?</p>
        <a className="ct-mail" href="/#contact">Start with a check-up →</a>
      </section>
      <nav className="svc-more" aria-label="Other services">
        <h2 className="mono">Other services</h2>
        <ul>{others.map((o) => <li key={o.n}><a href={`/services/${slugify(o.title)}`}>{o.title} ↗</a></li>)}</ul>
      </nav>
      <p className="svc-foot mono">© Graphikardia · Bengaluru · <a href={`mailto:${c.studio.email}`}>{c.studio.email}</a> · Service {i + 1} of {c.vitals.length}</p>
    </main>
  );
}
