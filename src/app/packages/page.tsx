import type { Metadata } from "next";
import { CallToAction, Ld, PageShell, breadcrumbLd } from "@/components/Page";

export const metadata: Metadata = { title: "Packages and starting prices", description: "Starting prices for websites, AI assistants, SEO, ads, social media and branding from Graphikardia, Bangalore.", alternates: { canonical: "/packages" } };

// Starting prices from the owner's proposals. Clinic price = website + AI assistant: 35+20, 55+20, 75+50 (thousand rupees).
const CLINIC = [
  { name: "Basic", price: "₹55,000", for: "For one doctor or a small clinic", time: "Website in 10 to 15 days, AI assistant in 7 to 14 days", list: ["5-page website, built for phones first", "AI assistant on your website and WhatsApp, up to 100 questions a month", "Trained on your services and common questions", "Enquiries sent to Google Sheets or email", "Google Maps, WhatsApp and Analytics set up", "1 year of support for the website"] },
  { name: "Mid", price: "₹75,000", for: "For a growing clinic", time: "Website in 25 to 40 days, AI assistant in 7 to 14 days", list: ["10-page website you can edit yourself", "AI assistant on your website and WhatsApp, up to 100 questions a month", "Trained on your services and common questions", "Enquiries sent to Google Sheets or email", "Google Analytics and Search Console set up", "2 years of support for the website"] },
  { name: "Growth", price: "₹1,25,000", for: "For clinics with several doctors", time: "Website in 25 to 40 days, AI assistant in 14 to 30 days", list: ["10-page website with a blog and advanced SEO setup", "AI assistant on your website and WhatsApp, up to 500 questions a month", "Answers in more than one language", "Hands the chat to your staff when needed", "Enquiries connected to your CRM", "Dashboard of chats and enquiries", "2 years of support for the website"] },
];
const PRICES = [
  ["Website development", "₹35,000", "₹75,000"],
  ["WordPress website", "₹20,000", "₹40,000"],
  ["Online store", "₹60,000", "₹1,25,000"],
  ["Website design only", "₹25,000", "₹50,000"],
  ["AI assistant", "₹20,000", "₹50,000"],
  ["Logo and branding", "₹7,500", "₹15,000"],
  ["SEO", "₹10,000 a month", "₹25,000 a month"],
  ["Google Ads", "₹10,000 a month", "₹25,000 a month"],
  ["Facebook and Instagram ads", "₹10,000 a month", "₹25,000 a month"],
  ["Social media", "₹10,000 a month", "₹20,000 a month"],
  ["Video editing", "₹10,000", "On request"],
  ["Email marketing", "₹5,000 a month", "₹15,000 a month"],
];

export default function Packages() {
  const crumbs: [string, string][] = [["Packages", "/packages"]];
  return (
    <PageShell crumbs={crumbs}>
      <Ld data={{ "@context": "https://schema.org", ...breadcrumbLd(crumbs) }} />
      <h1>Packages and starting prices</h1>
      <p className="lede">Every project is different, so these are starting points. Tell us what you need and we send a fixed quote before any work begins.</p>
      <section aria-labelledby="clinic">
        <h2 id="clinic">The after-hours clinic</h2>
        <p className="lede">A website and an AI assistant that take enquiries when the reception is closed.</p>
        <div className="packs">{CLINIC.map((p) => (
          <div key={p.name} className="pack">
            <h3>{p.name}</h3><p>{p.for}</p>
            <p className="price"><span>From</span> {p.price}</p>
            <ul>{p.list.map((x) => <li key={x}>{x}</li>)}</ul>
            <p className="when">{p.time}</p>
            <a className="btn" href="/contact">Ask for a quote</a>
          </div>
        ))}</div>
      </section>
      <section className="sec">
        <h2>Single services</h2>
        <div className="p-table"><table>
          <thead><tr><th scope="col">Service</th><th scope="col">Basic from</th><th scope="col">Growth from</th></tr></thead>
          <tbody>{PRICES.map(([s, a, b]) => <tr key={s}><th scope="row">{s}</th><td>{a}</td><td>{b}</td></tr>)}</tbody>
        </table></div>
        <p className="p-mid">A Mid website starts from ₹55,000. For other services, Mid is quoted to fit what you need.</p>
        <h3 className="p-h">Taking several services together?</h3>
        <p className="p-mid">Tell us which services you want and the level: Basic, Mid or Growth. We quote them as one package.</p>
        <a className="btn" href="/contact">Ask for a group price</a>
        <h3 className="p-h">Good to know</h3>
        <ul className="p-notes">
          <li>Domain, hosting, content writing, ad budgets, stock photos and AI or WhatsApp usage fees are paid separately, at cost.</li>
          <li>One-time projects are paid 50% in advance and 50% on delivery.</li>
        </ul>
      </section>
      <CallToAction />
    </PageShell>
  );
}
