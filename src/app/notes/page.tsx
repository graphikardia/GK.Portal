import type { Metadata } from "next";
import { defaults } from "@/data/content";
import { getContent } from "@/lib/store";
import { SITE_URL } from "@/lib/seo";
import { Ld, PageShell, breadcrumbLd } from "@/components/Page";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "Notes: websites, search and marketing for clinics and colleges",
  description: "Practical answers for doctors, clinic owners and college admissions teams in Bangalore: websites, Google, ads and social media.",
  alternates: { canonical: "/notes" },
};

export default function NotesIndex() {
  const notes = [...getContent("graphikardia", defaults).notes].sort((a, b) => b.date.localeCompare(a.date));
  const crumbs: [string, string][] = [["Notes", "/notes"]];
  return (
    <PageShell crumbs={crumbs}>
      <Ld data={{ "@context": "https://schema.org", "@graph": [{ "@type": "Blog", name: "Graphikardia Notes", url: `${SITE_URL}/notes`, publisher: { "@id": `${SITE_URL}/#org` }, blogPost: notes.map((n) => ({ "@type": "BlogPosting", headline: n.title, url: `${SITE_URL}/notes/${n.slug}`, datePublished: n.date })) }, breadcrumbLd(crumbs)] }} />
      <p className="eyebrow mono"><span>Notes</span> Field notes for clinics, colleges and founders</p>
      <h1 className="svc-title">Straight <em>answers.</em></h1>
      <ul className="notes-list">
        {notes.map((n) => (
          <li key={n.slug}>
            <a href={`/notes/${n.slug}`}>
              <time className="mono" dateTime={n.date}>{new Date(n.date).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}</time>
              <h2>{n.title}</h2>
              <p>{n.summary}</p>
            </a>
          </li>
        ))}
      </ul>
    </PageShell>
  );
}
