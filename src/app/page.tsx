import { CallToAction, Ld, PageShell } from "@/components/Page";
import { Projects } from "@/components/Projects";
import { ServiceTiles } from "@/components/ServiceTiles";
import { RunPanel } from "@/components/RunPanel";
import { Videos } from "@/components/Videos";
import { orgGraph } from "@/lib/seo";
import { loadSite } from "@/lib/site";

export const dynamic = "force-dynamic";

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
      <section className="sec result"><div className="wrap res-g">
        <div>
          <p className="big">Dr. Darshana Reddy’s account views doubled in 90 days.</p>
          <p>From the account’s own Instagram insights, during a 90-day plan of reels and posts. Profile visits also doubled.</p>
          <a className="btn" href="/work/dr-darshana-reddy">Read the case study</a>
        </div>
        <div className="bars" role="img" aria-label="Account views: 12 thousand before, 24 thousand after 90 days">
          <div><i style={{ height: "50%" }}><b>12k</b></i><span>Before</span></div>
          <div><i style={{ height: "100%" }}><b>24k</b></i><span>After 90 days</span></div>
        </div>
      </div></section>
      <section className="sec wrap"><h2>What we run for you</h2><ServiceTiles reels={reels} /></section>
      <section className="sec wrap who-g">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/founder.jpg" alt={`${c.founder.name}, founder of Graphikardia`} loading="lazy" />
        <div><h2>You work with the founder</h2><p>{c.founder.paragraphs[0]}</p><a className="btn line" href="/about">About Graphikardia</a></div>
      </section>
      <section className="sec film"><div className="wrap"><div className="vhead"><h2>Videos we made</h2><a className="btn line" href="/videos">See all videos</a></div><Videos reels={reels.slice(0, 5)} /></div></section>
      <div className="wrap"><CallToAction /></div>
    </PageShell>
  );
}
