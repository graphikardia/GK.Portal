import type { Reel } from "./Videos";

const MORE = [
  ["Branding and design", "/services/branding-and-design", "One consistent look across web, social and print.", ["Logo and brand mark", "Colour and type system", "Brand guidelines", "Social templates", "Print material"]],
  ["Performance marketing", "/services/performance-marketing", "Paid campaigns with clear reporting on spend and results.", ["Google Ads", "Instagram and Facebook ads", "Pixel and tag setup", "Campaign landing pages", "Cost-per-result reports"]],
  ["Digital strategy", "/services/digital-strategy", "A clear plan before any money is spent.", ["Website, SEO and social audit", "Goals and KPIs", "Channel and budget priorities", "90-day roadmap", "Quarterly reviews"]],
] as const;

/** All seven services: four shown with the real thing, three with what is included. */
export function ServiceTiles({ reels }: { reels: Reel[] }) {
  return (
    <div className="tiles">
      <a className="tile t-web" href="/services/website-development">
        <div className="tx"><h3>Website development</h3><p>Fast, mobile-first sites with a booking or enquiry form on every page.</p></div>
        <div className="phones" aria-hidden>
          {["raksha", "reddy", "vruksho"].map((n) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={n} src={`/work/${n}-m.webp`} alt="" loading="lazy" />
          ))}
        </div>
      </a>
      <a className="tile t-ai" href="/services/ai-integration">
        <div className="tx"><h3>AI agents and automation</h3><p>Chatbots trained on your content, connected to your CRM, email and WhatsApp.</p></div>
        <div className="chat" aria-hidden><p>Is the doctor in on Saturday?</p><p>Yes, by appointment. Morning or evening?</p><p>Morning, please.</p></div>
      </a>
      <a className="tile t-seo" href="/services/search-engine-optimization">
        <div className="tx"><h3>Search engine optimization</h3><p>Technical, on-page and local SEO, with your Google Business Profile.</p></div>
        <div className="serp" aria-hidden>
          <div className="q"><svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7" /><path d="M16.5 16.5L21 21" /></svg>internal medicine doctor bangalore</div>
          <div className="hit"><span>drdarshanareddy.com</span><b>Dr. Darshana Reddy</b><i>Senior Consultant, Internal Medicine. Book an appointment.</i></div>
        </div>
      </a>
      <a className="tile t-reel" href="/services/social-media-and-reels">
        <div className="tx"><h3>Social media and reels</h3><p>Scripts, editing, captions, publishing and replies, with monthly reporting.</p></div>
        <div className="strip" aria-hidden>
          {reels.filter((r) => r.poster).slice(0, 4).map((r) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={r.id} src={r.poster} alt="" loading="lazy" />
          ))}
        </div>
      </a>
      {MORE.map(([t, h, d, list]) => (
        <a key={h} className="tile t-more" href={h}>
          <div className="tx"><h3>{t}</h3><p>{d}</p></div>
          <ul>{list.map((x) => <li key={x}>{x}</li>)}</ul>
        </a>
      ))}
    </div>
  );
}
