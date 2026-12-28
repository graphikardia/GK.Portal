// Starting prices from the owner's proposals. Clinic price = website + AI assistant: 35+20, 55+20, 75+50 (thousand rupees).
const CLINIC = [
  { name: "Basic", price: "₹55,000", for: "For one doctor or a small clinic", time: "Website in 10 to 15 days, AI assistant in 7 to 14 days", list: ["5-page website, built for phones first", "AI assistant on your website and WhatsApp, up to 100 questions a month", "Trained on your services and common questions", "Enquiries sent to Google Sheets or email", "Google Maps, WhatsApp and Analytics set up", "3 months of support for the website"] },
  { name: "Mid", price: "₹75,000", for: "For a growing clinic", time: "Website in 25 to 40 days, AI assistant in 7 to 14 days", list: ["10-page website you can edit yourself", "AI assistant on your website and WhatsApp, up to 100 questions a month", "Trained on your services and common questions", "Enquiries sent to Google Sheets or email", "Google Analytics and Search Console set up", "3 months of support for the website"] },
  { name: "Growth", price: "₹1,25,000", for: "For clinics with several doctors", time: "Website in 25 to 40 days, AI assistant in 14 to 30 days", list: ["10-page website with a blog and advanced SEO setup", "AI assistant on your website and WhatsApp, up to 500 questions a month", "Answers in more than one language", "Hands the chat to your staff when needed", "Enquiries connected to your CRM", "Dashboard of chats and enquiries", "3 months of support for the website"] },
];

/** The three clinic package cards, shown on /packages and /clinics. */
export const ClinicPacks = () => (
    <div className="packs">{CLINIC.map((p) => (
      <div key={p.name} className="pack">
        <h3>{p.name}</h3><p>{p.for}</p>
        <p className="price"><span>From</span> {p.price}</p>
        <ul>{p.list.map((x) => <li key={x}>{x}</li>)}</ul>
        <p className="when">{p.time}</p>
        <a className="btn" href="/contact">Ask for a quote</a>
      </div>
    ))}</div>
);
