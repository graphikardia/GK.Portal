import { CallToAction, Ld, PageShell } from "@/components/Page";
import { Projects } from "@/components/Projects";
import { ServiceTiles } from "@/components/ServiceTiles";
import { RunPanel } from "@/components/RunPanel";
import { Videos } from "@/components/Videos";
import { orgGraph } from "@/lib/seo";
import { loadSite } from "@/lib/site";

export const dynamic = "force-dynamic";

const NIGHT = [
  ["9:40 pm", "Sees your reel", "A doctor explains knee pain in under a minute."],
  ["9:52 pm", "Searches on Google", "Your clinic’s profile and website come up to read."],
  ["10:05 pm", "Asks a question", "The AI agent answers from your own content."],
  ["10:07 pm", "Requests a visit", "They choose the doctor and give a reason."],
  ["9:00 am", "You open the clinic", "The request is waiting, with the details filled in."],
];

export default function Home() {
  const { content: c, reels } = loadSite();
  return (
    <PageShell home>
      <Ld data={orgGraph(c)} />
      <section className="hero"><div className="wrap hero-g">
        <div>
          <h1>Websites that book, reply and follow up.</h1>
          <p className="lede">{c.hero.lede}</p>
          <div className="acts"><a className="btn" href="/contact">Get a free check</a><a className="btn line" href="/work">See our work</a></div>
        </div>
        <RunPanel />
      </div></section>
      <section className="sec wrap"><div className="vhead"><h2>Sites we built</h2><a className="btn line" href="/work">See all work</a></div><Projects list={c.caseStudies.slice(0, 5)} /></section>
      <section className="sec night"><div className="wrap">
        <h2>Your clinic closes at 8. Patients keep looking.</h2>
        <p className="lede">Here is one evening with everything we run switched on.</p>
        <ol>{NIGHT.map(([t, h, d]) => <li key={t}><time>{t}</time><h3>{h}</h3><p>{d}</p></li>)}</ol>
        <p className="eg">An example evening, to show how the parts work together.</p>
        <a className="btn" href="/clinics">See how it works for clinics</a>
      </div></section>
      <section className="sec wrap"><h2>What we run for you</h2><ServiceTiles reels={reels} /></section>
      <section className="sec wrap who-g">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/founder.jpg" alt={`${c.founder.name}, founder of Graphikardia`} loading="lazy" />
        <div><h2>You work with the founder</h2><p>{c.founder.paragraphs[0]}</p><a className="btn line" href="/about">About Graphikardia</a></div>
      </section>
      <section className="sec film"><div className="wrap"><div className="vhead"><h2>Videos we made</h2><a className="btn line" href="/videos">See all videos</a></div><Videos reels={reels.slice(0, 5)} /></div></section>
      <section className="sec wrap"><h2>Common questions</h2>
        <div className="faq-list">{c.faq.map((f) => <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>)}</div>
      </section>
      <div className="wrap"><CallToAction /></div>
    </PageShell>
  );
}
