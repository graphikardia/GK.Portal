import type { Metadata } from "next";
import { ClinicPacks } from "@/components/ClinicPacks";
import { CallToAction, Ld, PageShell, breadcrumbLd } from "@/components/Page";

export const metadata: Metadata = { title: "Packages and starting prices", description: "Starting prices for websites, AI assistants, SEO, ads, social media and branding from Graphikardia, Bangalore.", alternates: { canonical: "/packages" } };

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

const FAQ = [
  ["What is billed separately?", "Domain, hosting, content writing, ad budgets, stock photos and AI or WhatsApp usage fees are paid separately, at cost."],
  ["What happens after the 3 months of support?", "Your website stays live as long as you renew the domain and hosting. If you want us to keep looking after it, maintenance is usually billed every 3 months. The amount depends on your package and how much you change or add."],
  ["Who owns the website?", "Once you have paid in full, the designs, code and content we create for you are yours to use, unless the proposal says otherwise."],
  ["How do I pay?", "One-time projects are paid 50% in advance and 50% on delivery."],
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
        <p className="lede">A website and an AI assistant that take enquiries when the reception is closed. <a href="/clinics">See how it works for clinics</a>.</p>
        <ClinicPacks />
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
        <h3 className="p-h">Common questions</h3>
        <div className="faq-list">{FAQ.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div>
        <p className="p-mid">Read next: <a href="/notes/clinic-website-cost-in-india">What does a clinic website cost in India?</a> and <a href="/notes/website-maintenance-cost-in-india">What does website maintenance cost in India?</a></p>
      </section>
      <CallToAction />
    </PageShell>
  );
}
