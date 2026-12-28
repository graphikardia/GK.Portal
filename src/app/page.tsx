import { CallToAction, Ld, PageShell } from "@/components/Page";
import { Projects } from "@/components/Projects";
import { RunPanel } from "@/components/RunPanel";
import { Videos } from "@/components/Videos";
import { orgGraph } from "@/lib/seo";
import { loadSite } from "@/lib/site";

export const dynamic = "force-dynamic";

const SERVICES = [
  ["Websites", "Fast, mobile-first sites with a booking or enquiry form on every page.", "/services/website-development"],
  ["AI agents", "Chatbots trained on your content that answer questions, qualify leads and book appointments.", "/services/ai-integration"],
  ["Search and ads", "Local SEO, Google Business Profile, and Google and Meta campaigns.", "/services/search-engine-optimization"],
  ["Reels and social", "Scripts, editing, captions and publishing, with monthly reporting.", "/services/social-media-and-reels"],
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
      <section className="sec wrap"><div className="vhead"><h2>Sites we built</h2><a className="btn line" href="/work">See all work</a></div><Projects list={c.caseStudies.slice(0, 2)} /></section>
      <section className="sec result"><div className="wrap">
        <p className="big"><span className="sweep">Dr. Darshana Reddy’s account views went from <em>12k to 24k</em> in 90 days.</span></p>
        <p>From the account’s own Instagram insights, during a 90-day plan of reels and posts. <a href="/work/dr-darshana-reddy">Read the case study</a></p>
      </div></section>
      <section className="sec across"><div className="wrap across-in"><h2>What we run for you</h2>
        <div className="rows">{SERVICES.map(([t, d, h]) => <a key={h} href={h}><h3>{t}</h3><p>{d}</p></a>)}</div>
      </div></section>
      <p className="glide" aria-hidden>Websites, agents, search, reels</p>
      <section className="sec wash"><div className="wrap"><div className="vhead"><h2>Videos we made</h2><a className="btn line" href="/videos">See all videos</a></div><Videos reels={reels.slice(0, 5)} /></div></section>
      <div className="wrap"><CallToAction /></div>
    </PageShell>
  );
}
