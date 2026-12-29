import type { Metadata } from "next";
import { defaults } from "@/data/content";
import { getContent } from "@/lib/store";
import { SITE_URL } from "@/lib/seo";
import { CallToAction, Ld, PageShell, breadcrumbLd } from "@/components/Page";
import { NoteCards } from "@/components/NoteCards";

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
      <h1>Notes for clinics and colleges</h1>
      <p className="lede">Straight answers on websites, prices, Google and the rules for doctors.</p>
      <NoteCards notes={notes} />
      <CallToAction />
    </PageShell>
  );
}
