import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { defaults } from "@/data/content";
import { getContent } from "@/lib/store";
import { SITE_URL } from "@/lib/seo";
import { CallToAction, Ld, PageShell, breadcrumbLd } from "@/components/Page";
import { NoteCards, noteLook, readTime } from "@/components/NoteCards";

export const dynamic = "force-dynamic";
const find = (slug: string) => getContent("graphikardia", defaults).notes.find((n) => n.slug === slug);

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const n = find((await params).slug);
  if (!n) return {};
  return { title: n.title, description: n.summary, alternates: { canonical: `/notes/${n.slug}` }, openGraph: { type: "article", title: n.title, description: n.summary, publishedTime: n.date, images: ["/opengraph-image"] } };
}

export default async function NotePage({ params }: { params: Promise<{ slug: string }> }) {
  const { founder, studio, notes } = getContent("graphikardia", defaults);
  const n = find((await params).slug);
  if (!n) notFound();
  const look = noteLook(n.slug);
  // Same topic first, then the newest.
  const more = notes.filter((x) => x.slug !== n.slug).sort((a, b) => Number(noteLook(b.slug).topic === look.topic) - Number(noteLook(a.slug).topic === look.topic) || b.date.localeCompare(a.date)).slice(0, 2);
  const crumbs: [string, string][] = [["Notes", "/notes"], [n.title, `/notes/${n.slug}`]];
  return (
    <PageShell crumbs={crumbs}>
      <Ld data={{ "@context": "https://schema.org", "@graph": [
        { "@type": "BlogPosting", headline: n.title, description: n.summary, datePublished: n.date, dateModified: n.date, author: { "@type": "Person", "@id": "https://gokula.graphikardia.com/#person", name: founder.name, url: studio.founderSite }, publisher: { "@id": `${SITE_URL}/#org` }, mainEntityOfPage: `${SITE_URL}/notes/${n.slug}`, inLanguage: "en-IN" },
        breadcrumbLd(crumbs),
      ] }} />
      <article className="art">
        <header className={look.dark ? "dark" : undefined} style={{ background: look.bg }}>
          <h1>{n.title}</h1>
          <p className="lede">{n.summary}</p>
          <p className="by"><time dateTime={n.date}>{new Date(n.date).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}</time> · {readTime(n)} · By <a href="/about">{founder.name}</a>, founder of Graphikardia</p>
        </header>
        <div className="art-b">
          <nav aria-label="In this note"><b>In this note</b><ol>{n.body.map((b, i) => <li key={b.h}><a href={`#s${i + 1}`}>{b.h}</a></li>)}</ol></nav>
          <div>
            {n.body.map((b, i) => (
              <section key={b.h} id={`s${i + 1}`}>
                <h2>{b.h}</h2>
                <p>{b.p}</p>
              </section>
            ))}
            {n.source && <p className="p-mid">Source: <a href={n.source.url} target="_blank" rel="noopener noreferrer">{n.source.label}</a></p>}
            <p className="p-mid">See our <a href="/packages">packages and starting prices</a> and our <a href="/clinics">websites for clinics</a>.</p>
          </div>
        </div>
      </article>
      {more.length > 0 && <section className="more"><h2>Read next</h2><NoteCards notes={more} /></section>}
      <CallToAction />
    </PageShell>
  );
}
