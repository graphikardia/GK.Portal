import type { Metadata } from "next";
import { CallToAction, Ld, PageShell, breadcrumbLd } from "@/components/Page";
import { SITE_URL } from "@/lib/seo";

const title = "AI receptionist for clinics in Bangalore";
const description = "An AI assistant that answers common patient questions on your clinic website and WhatsApp, and sends you the enquiry. From ₹20,000. See what it does and does not do.";
const path = "/ai-receptionist-for-clinics";
export const metadata: Metadata = { title, description, alternates: { canonical: path }, openGraph: { title, description, url: path, images: ["/opengraph-image"] } };

const DOES = ["Answers questions about services, doctors, timings and fees, using the information you give us", "Works on your website and on WhatsApp", "Collects the patient’s name and contact details", "Sends the enquiry to Google Sheets or email"];
const DOES_NOT = ["Give medical advice, a diagnosis or a prescription", "Handle emergencies", "Answer phone calls", "Confirm an appointment. Your clinic does that"];
const LEVELS = [
  ["Price", "From ₹20,000", "From ₹50,000"],
  ["Questions a month", "Up to 100", "Up to 500"],
  ["Languages", "One", "More than one"],
  ["Enquiries go to", "Google Sheets or email", "Your CRM"],
  ["Hands the chat to your staff", "No", "Yes"],
  ["Ready in", "7 to 14 days", "14 to 30 days"],
];
const FAQ = [
  ["How much does an AI receptionist for a clinic cost?", "At Graphikardia it starts from ₹20,000 for up to 100 questions a month, and from ₹50,000 for up to 500 questions a month. This is a one-time price. AI and WhatsApp usage fees are paid separately, at cost."],
  ["Why not use a monthly tool?", "A monthly tool can cost less at the start. One vendor we checked in December 2026 listed a clinic WhatsApp plan at ₹1,499 a month. With a tool like that, you usually set up and update the answers yourself. We set the assistant up for you, using your clinic’s own information. If you are happy to do the setup, a monthly tool may be enough."],
  ["Will it replace my receptionist?", "No. It takes common questions and enquiries when your reception is busy or closed. Your staff still confirm appointments and speak to patients."],
  ["Can it give a wrong answer?", "Yes, any AI can. We limit it to the information you approve and test it with you before it goes live. Check the chats regularly, and tell us when timings or fees change."],
  ["What about patient privacy?", "It should ask only for what you need to call the patient back, such as a name and phone number. Tell patients they are talking to an AI assistant, and add it to your privacy policy."],
];

export default function AiReceptionist() {
  const crumbs: [string, string][] = [["For clinics", "/clinics"], ["AI receptionist", path]];
  return (
    <PageShell crumbs={crumbs}>
      <Ld data={{ "@context": "https://schema.org", "@graph": [
        { "@type": "Service", name: title, serviceType: "AI assistant for clinics", description, url: `${SITE_URL}${path}`, areaServed: { "@type": "City", name: "Bengaluru" }, provider: { "@id": `${SITE_URL}/#org`, "@type": "Organization", name: "Graphikardia", url: SITE_URL } },
        { "@type": "FAQPage", mainEntity: FAQ.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) },
        breadcrumbLd(crumbs),
      ] }} />
      <h1>AI receptionist for clinics</h1>
      <p className="lede">An AI receptionist answers common patient questions on your website and WhatsApp when your reception is busy or closed. It then takes the patient’s details and sends you the enquiry. Graphikardia sets one up for clinics in Bangalore from ₹20,000, or from ₹55,000 with a new website.</p>
      <div className="acts"><a className="btn" href="/contact">Get a free check</a><a className="btn line" href="#prices">See prices</a></div>
      <section className="sec"><h2>An example chat</h2>
        <div className="chat"><p>Is the doctor in on Saturday?</p><p>Yes, by appointment. Morning or evening?</p><p>Morning, please.</p><p>Please share your name and phone number. The clinic will call you to confirm the time.</p></div>
        <p className="p-mid">This is an example, not a real patient.</p>
      </section>
      <section className="sec svc-grid">
        <div><h2>What it does</h2><ul>{DOES.map((x) => <li key={x}>{x}</li>)}</ul></div>
        <div><h2>What it does not do</h2><ul>{DOES_NOT.map((x) => <li key={x}>{x}</li>)}</ul></div>
      </section>
      <section className="sec" id="prices"><h2>Prices</h2>
        <div className="p-table"><table>
          <thead><tr><th scope="col">What you get</th><th scope="col">Basic</th><th scope="col">Growth</th></tr></thead>
          <tbody>{LEVELS.map(([a, b, c]) => <tr key={a}><th scope="row">{a}</th><td>{b}</td><td>{c}</td></tr>)}</tbody>
        </table></div>
        <p className="p-mid">You get a fixed quote before any work begins. <a href="/clinics#prices">See prices with a website included</a>.</p>
      </section>
      <section className="sec"><h2>Questions clinics ask</h2>
        <div className="faq-list">{FAQ.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div>
        <p className="p-mid">Read next: <a href="/notes/can-doctors-advertise-in-india">Can doctors advertise in India?</a></p>
      </section>
      <CallToAction />
    </PageShell>
  );
}
