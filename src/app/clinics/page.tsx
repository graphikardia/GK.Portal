import type { Metadata } from "next";
import { ClinicPacks } from "@/components/ClinicPacks";
import { CallToAction, Ld, PageShell, breadcrumbLd } from "@/components/Page";
import { Projects } from "@/components/Projects";
import { RunPanel } from "@/components/RunPanel";
import { SITE_URL } from "@/lib/seo";
import { loadSite } from "@/lib/site";

export const dynamic = "force-dynamic";
const title = "Website design for clinics and doctors in Bangalore";
const description = "Clinic websites with online booking and an AI assistant that takes enquiries after hours. See doctor websites we built in Bangalore, and prices from ₹35,000.";
export const metadata: Metadata = { title, description, alternates: { canonical: "/clinics" }, openGraph: { title, description, url: "/clinics", images: ["/opengraph-image"] } };

const CLINICS = ["dr-raksha-madhu", "dr-darshana-reddy", "vruksho-health-care"];
const FAQ = [
  ["How much does a clinic website cost?", "A 5-page clinic website starts from ₹35,000. A 10-page website you can edit yourself starts from ₹55,000, and one with a blog and advanced SEO setup starts from ₹75,000. With an AI assistant included, clinic packages start from ₹55,000. You get a fixed quote before any work begins."],
  ["How long does it take?", "A 5-page website takes 10 to 15 days. A 10-page website takes 25 to 40 days. The AI assistant takes 7 to 14 days, or 14 to 30 days if it connects to your CRM."],
  ["What does the AI assistant do?", "It answers common questions about your clinic, such as services and timings, using the information you give us. It then collects the patient’s name and contact details and sends the enquiry to you. It is for enquiries, not for medical advice."],
  ["Can patients book an appointment on the website?", "Yes. Patients can send a booking request with the doctor and the reason, and your clinic confirms the time. The clinic websites we have built work this way."],
  ["What do I pay for separately?", "Domain, hosting, content writing, stock photos and AI or WhatsApp usage fees are paid separately, at cost."],
  ["What happens after the website goes live?", "Every website comes with 3 months of support. After that, maintenance is usually billed every 3 months, and the amount depends on your package and how much you change or add."],
];

export default function Clinics() {
  const { content: c } = loadSite();
  const crumbs: [string, string][] = [["For clinics", "/clinics"]];
  return (
    <PageShell crumbs={crumbs}>
      <Ld data={{ "@context": "https://schema.org", "@graph": [
        { "@type": "Service", name: title, serviceType: "Clinic website design", description, url: `${SITE_URL}/clinics`, areaServed: { "@type": "City", name: "Bengaluru" }, audience: { "@type": "Audience", audienceType: "Clinics and doctors" }, provider: { "@id": `${SITE_URL}/#org`, "@type": "Organization", name: "Graphikardia", url: SITE_URL } },
        { "@type": "FAQPage", mainEntity: FAQ.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) },
        breadcrumbLd(crumbs),
      ] }} />
      <h1>Websites for clinics and doctors</h1>
      <p className="lede">Graphikardia builds clinic websites in Bangalore that help patients find the right doctor, ask a question and request a visit, even when your reception is closed. Websites start from ₹35,000. A website with an AI assistant starts from ₹55,000.</p>
      <div className="acts"><a className="btn" href="/contact">Get a free check</a><a className="btn line" href="#prices">See prices</a></div>
      <section className="sec"><h2>See a booking request</h2><RunPanel /></section>
      <section className="sec"><h2>Doctor and clinic websites we built</h2><Projects list={c.caseStudies.filter((s) => CLINICS.includes(s.slug))} /></section>
      <section className="sec" id="prices"><h2>Website and AI assistant together</h2>
        <p className="lede">These are starting prices. Tell us what you need and we send a fixed quote.</p>
        <ClinicPacks />
        <p className="p-mid"><a href="/packages">See prices for single services</a> or <a href="/ai-receptionist-for-clinics">what the AI assistant can and cannot do</a>.</p>
      </section>
      <section className="sec"><h2>Questions clinics ask</h2>
        <div className="faq-list">{FAQ.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div>
        <p className="p-mid">Read next: <a href="/notes/clinic-website-cost-in-india">What a clinic website costs</a>, <a href="/notes/can-doctors-advertise-in-india">Can doctors advertise in India?</a>, <a href="/notes/what-a-clinic-website-needs">What a clinic website needs</a> and <a href="/notes/google-business-profile-for-doctors">Google Business Profile for doctors</a>.</p>
      </section>
      <CallToAction />
    </PageShell>
  );
}
