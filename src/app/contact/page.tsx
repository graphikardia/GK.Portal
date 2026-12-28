import type { Metadata } from "next";
import { loadSite } from "@/lib/site";
import { Ld, PageShell, breadcrumbLd } from "@/components/Page";
import ContactForm from "@/components/ContactForm";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Contact Graphikardia", description: "Ask Graphikardia for a free check of your website, Google visibility and social media.", alternates: { canonical: "/contact" } };

export default function Contact() {
  const { content: c } = loadSite();
  const crumbs: [string, string][] = [["Contact", "/contact"]];
  return (
    <PageShell crumbs={crumbs}>
      <Ld data={{ "@context": "https://schema.org", ...breadcrumbLd(crumbs) }} />
      <div className="ct-g">
        <div><h1>{c.contact.title}</h1><p className="lede">{c.contact.lede}</p><a href={`mailto:${c.studio.email}`}>{c.studio.email}</a></div>
        <ContactForm topics={c.contact.topics} cta="Send my request" />
      </div>
      <section className="sec"><h2>Before you write to us</h2>
        <div className="faq-list">{c.faq.map((f) => <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>)}</div>
      </section>
    </PageShell>
  );
}
