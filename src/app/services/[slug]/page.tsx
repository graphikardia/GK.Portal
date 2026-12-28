import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { defaults } from "@/data/content";
import { getContent } from "@/lib/store";
import { SITE_URL, serviceUrl, slugify } from "@/lib/seo";
import { CallToAction, PageShell } from "@/components/Page";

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
  const { slug } = await params;
  const { c, v } = find(slug);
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
          { "@type": "ListItem", position: 2, name: "Services", item: `${SITE_URL}/services` },
          { "@type": "ListItem", position: 3, name: v.title, item: serviceUrl(v) },
        ],
      },
    ],
  };
  return (
    <PageShell crumbs={[["Services", "/services"], [v.title, `/services/${slug}`]]}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, "\\u003c") }} />
      <h1 className="svc-title">{v.title} in Bangalore</h1>
      <p className="svc-lede">{v.lede}</p>
      <section className="svc-grid">
        <div>
          <h2>What&apos;s included</h2>
          <ul className="monitor-list svc-list">{v.includes.map((x) => <li key={x}>{x}</li>)}</ul>
        </div>
        <div>
          <h2>How we work</h2>
          <ol className="svc-steps">{c.protocol.map((p) => <li key={p.k}><strong>{p.k}.</strong> {p.v}</li>)}</ol>
        </div>
      </section>
      <CallToAction />
      <nav className="svc-more" aria-label="Other services">
        <h2>Other services</h2>
        <ul>{others.map((o) => <li key={o.n}><a href={`/services/${slugify(o.title)}`}>{o.title}</a></li>)}</ul>
      </nav>
    </PageShell>
  );
}
