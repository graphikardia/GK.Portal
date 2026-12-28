import type { Reel } from "./Videos";

/** The four main services, each shown with the real thing. */
export function ServiceTiles({ reels }: { reels: Reel[] }) {
  return (
    <div className="tiles">
      <a className="tile t-web" href="/services/website-development">
        <div className="tx"><h3>Websites</h3><p>Fast, mobile-first sites with a booking or enquiry form on every page.</p></div>
        <div className="phones" aria-hidden>
          {["raksha", "reddy", "tashvi"].map((n) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={n} src={`/work/${n}-m.webp`} alt="" loading="lazy" />
          ))}
        </div>
      </a>
      <a className="tile t-ai" href="/services/ai-integration">
        <div className="tx"><h3>AI agents</h3><p>Chatbots trained on your content that answer questions, qualify leads and book appointments.</p></div>
        <div className="chat" aria-hidden><p>Is the doctor in on Saturday?</p><p>Yes, by appointment. Morning or evening?</p><p>Morning, please.</p></div>
      </a>
      <a className="tile t-seo" href="/services/search-engine-optimization">
        <div className="tx"><h3>Search and ads</h3><p>Local SEO, Google Business Profile, and Google and Meta campaigns.</p></div>
        <div className="serp" aria-hidden>
          <div className="q"><svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7" /><path d="M16.5 16.5L21 21" /></svg>internal medicine doctor bangalore</div>
          <div className="hit"><span>drdarshanareddy.com</span><b>Dr. Darshana Reddy</b><i>Senior Consultant, Internal Medicine. Book an appointment.</i></div>
        </div>
      </a>
      <a className="tile t-reel" href="/services/social-media-and-reels">
        <div className="tx"><h3>Reels and social</h3><p>Scripts, editing, captions and publishing, with monthly reporting.</p></div>
        <div className="strip" aria-hidden>
          {reels.filter((r) => r.poster).slice(0, 4).map((r) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={r.id} src={r.poster} alt="" loading="lazy" />
          ))}
        </div>
      </a>
    </div>
  );
}
