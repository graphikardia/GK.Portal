import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { defaults } from "@/data/content";
import { getContent } from "@/lib/store";
import { SITE_URL } from "@/lib/seo";
import { Ld, PageShell, breadcrumbLd } from "@/components/Page";

export const dynamic = "force-dynamic";
const find = (slug: string) => getContent("graphikardia", defaults).notes.find((n) => n.slug === slug);

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const n = find((await params).slug);
  if (!n) return {};
  return { title: n.title, description: n.summary, alternates: { canonical: `/notes/${n.slug}` }, openGraph: { type: "article", title: n.title, description: n.summary, publishedTime: n.date, images: ["/opengraph-image"] } };
}

export default async function NotePage({ params }: { params: Promise<{ slug: string }> }) {
  const { founder, studio } = getContent("graphikardia", defaults);
  const n = find((await params).slug);
  if (!n) notFound();
  const crumbs: [string, string][] = [["Notes", "/notes"], [n.title, `/notes/${n.slug}`]];
  return (
    <PageShell crumbs={crumbs}>
      <Ld data={{ "@context": "https://schema.org", "@graph": [
        { "@type": "BlogPosting", headline: n.title, description: n.summary, datePublished: n.date, dateModified: n.date, author: { "@type": "Person", "@id": "https://gokula.graphikardia.com/#person", name: founder.name, url: studio.founderSite }, publisher: { "@id": `${SITE_URL}/#org` }, mainEntityOfPage: `${SITE_URL}/notes/${n.slug}`, inLanguage: "en-IN" },
        breadcrumbLd(crumbs),
      ] }} />
      <article className="note">
        <p className="byline"><time dateTime={n.date}>{new Date(n.date).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}</time> · By <a href="/about">{founder.name}</a>, founder of Graphikardia</p>
        <h1 className="note-title">{n.title}</h1>
        <p className="svc-lede note-lede">{n.summary}</p>
        {n.body.map((b) => (
          <section key={b.h}>
            <h2>{b.h}</h2>
            <p>{b.p}</p>
          </section>
        ))}
        {n.source && <p className="p-mid">Source: <a href={n.source.url} target="_blank" rel="noopener noreferrer">{n.source.label}</a></p>}
        <p className="p-mid">See our <a href="/packages">packages and starting prices</a> and our <a href="/clinics">websites for clinics</a>.</p>
      </article>
      <section className="svc-cta">
        <p>Want us to look at yours?</p>
        <a className="btn" href="/contact">Get a free check</a>
      </section>
    </PageShell>
  );
}
