import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { defaults } from "@/data/content";
import { getContent } from "@/lib/store";
import { SITE_URL } from "@/lib/seo";
import { Ld, PageShell, breadcrumbLd } from "@/components/Page";

export const dynamic = "force-dynamic";
const find = (slug: string) => getContent("graphikardia", defaults).caseStudies.find((c) => c.slug === slug);

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const c = find((await params).slug);
  if (!c) return {};
  return { title: `${c.client}: case study`, description: c.summary, alternates: { canonical: `/work/${c.slug}` }, openGraph: { title: `${c.client} · Graphikardia case study`, description: c.summary, images: c.img ? [c.img] : undefined } };
}

export default async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const c = find((await params).slug);
  if (!c) notFound();
  const all = getContent("graphikardia", defaults).caseStudies;
  const crumbs: [string, string][] = [["Case studies", "/#cases"], [c.client, `/work/${c.slug}`]];
  return (
    <PageShell crumbs={crumbs}>
      <Ld data={{ "@context": "https://schema.org", "@graph": [
        { "@type": "Article", headline: `${c.client}: case study`, description: c.summary, image: c.img ? `${SITE_URL}${c.img}` : undefined, author: { "@id": `${SITE_URL}/#org` }, publisher: { "@id": `${SITE_URL}/#org` }, about: { "@type": "Organization", name: c.client, url: c.url || undefined }, mainEntityOfPage: `${SITE_URL}/work/${c.slug}` },
        breadcrumbLd(crumbs),
      ] }} />
      <p className="eyebrow mono"><span>Case study</span> {c.sector}</p>
      <h1 className="svc-title cs-title">{c.client}</h1>
      <p className="svc-lede">{c.summary}</p>
      {c.img && (
        // eslint-disable-next-line @next/next/no-img-element
        <img className="cs-hero" src={c.img} alt={`${c.client} website`} />
      )}
      {c.results.length > 0 && (
        <section className="cs-results" aria-label="Results">
          {c.results.map((r) => <div key={r.label}><strong>{r.value}</strong><span className="mono">{r.label}</span></div>)}
        </section>
      )}
      <section className="svc-grid cs-body">
        <div>
          <h2 className="mono">The challenge</h2>
          <p className="cs-p">{c.challenge}</p>
          <h2 className="mono cs-h">What we shipped</h2>
          <ul className="monitor-list svc-list">{c.shipped.map((x) => <li key={x}>{x}</li>)}</ul>
        </div>
        <div>
          <h2 className="mono">What we did</h2>
          <ol className="svc-steps">{c.approach.map((x) => <li key={x}>{x}</li>)}</ol>
          {c.resultsNote && <p className="cs-note">{c.resultsNote}</p>}
          {c.url && <p><a className="cs-live" href={c.url} target="_blank" rel="noopener noreferrer">Visit the live site ↗</a></p>}
        </div>
      </section>
      <section className="svc-cta">
        <p>Want results like these for your practice or institution?</p>
        <a className="ct-mail" href="/#contact">Start with a free check-up →</a>
      </section>
      {all.length > 1 && (
        <nav className="svc-more" aria-label="More case studies">
          <h2 className="mono">More case studies</h2>
          <ul>{all.filter((x) => x.slug !== c.slug).map((x) => <li key={x.slug}><a href={`/work/${x.slug}`}>{x.client} ↗</a></li>)}</ul>
        </nav>
      )}
    </PageShell>
  );
}
