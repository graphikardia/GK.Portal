import type { Metadata } from "next";
import { loadSite } from "@/lib/site";
import { CallToAction, Ld, PageShell, breadcrumbLd } from "@/components/Page";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "About Graphikardia and its founder", description: "Graphikardia is a Bangalore studio led by Geetha Gokula P, building websites, AI agents and reels for healthcare and education.", alternates: { canonical: "/about" } };

export default function About() {
  const { content: c } = loadSite();
  const crumbs: [string, string][] = [["About", "/about"]];
  return (
    <PageShell crumbs={crumbs}>
      <Ld data={{ "@context": "https://schema.org", ...breadcrumbLd(crumbs) }} />
      <div className="fd">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={c.founder.photo} alt={`${c.founder.name}, founder of Graphikardia`} />
        <div><h1>You work with the founder</h1>{c.founder.paragraphs.map((p) => <p key={p}>{p}</p>)}<ul>{c.founder.facts.map((f) => <li key={f}>{f}</li>)}</ul></div>
      </div>
      <section className="sec"><h2>How we work</h2>
        <ol className="how"><li><h3>We study your business</h3><p>Your website, search visibility, audience and goals.</p></li><li><h3>We agree the plan</h3><p>Priorities, budget and what we will measure, before any money is spent.</p></li><li><h3>We build and launch</h3><p>Design, website, campaigns and content.</p></li><li><h3>We report and improve</h3><p>You see what changed and what we will do next.</p></li></ol>
      </section>
      <CallToAction />
    </PageShell>
  );
}
