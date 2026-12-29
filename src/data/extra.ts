/* Long-form content: case studies, notes, legal pages, reviews and language pages.
 * Everything here is editable in the admin (Text & info). Results are only ones we can verify. */

export type Result = { value: string; label: string };
export type CaseStudy = {
  slug: string;
  client: string;
  sector: string;
  url?: string;
  img: string;
  summary: string;
  challenge: string;
  approach: string[];
  shipped: string[];
  results: Result[];
  resultsNote: string;
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "dr-darshana-reddy",
    client: "Dr. Darshana Reddy",
    sector: "Healthcare · Internal Medicine · Bengaluru",
    img: "/work/drdarshanareddy.jpg",
    summary: "A practice website where patients can read about each service in plain language and book online, with a 90-day health-education plan on Instagram.",
    challenge:
      "A new Bangalore practice needed patients to find it, trust it and book, without a big budget or an existing audience. There was no website, and the Instagram account had little reach.",
    approach: [
      "Built a conversion-focused website: clear service pages, an appointment flow on every page and plain-language answers to the questions patients ask before booking.",
      "Added structured data and local search optimisation so the practice can appear for nearby searches.",
      "Ran a 90-day Instagram plan: one consistent visual system, short educational reels and a regular posting rhythm.",
      "Reviewed reach and profile activity every month, kept what worked and cut what didn't.",
    ],
    shipped: ["Practice website with appointment booking", "Service pages and structured data", "90-day content plan", "Reels and post templates"],
    results: [
      { value: "0 → 50k", label: "Clicks in 90 days" },
      { value: "+40%", label: "Unique reach" },
      { value: "4,000+", label: "Views per video, benchmark" },
      { value: "+100%", label: "Profile visits" },
    ],
    resultsNote: "Instagram figures from the account's own insights over the 90-day plan.",
  },
  {
    slug: "koshys-admissions",
    client: "Koshys Group of Institutions & Koshys Global Academia",
    sector: "Education · Admissions · Bengaluru",
    img: "/work/kgi-admissions.jpg",
    summary: "Two mobile-first admissions sites where students find their program fast and every enquiry is followed up.",
    challenge:
      "Prospective students compare colleges on their phones in minutes. Programs were hard to find, enquiries were easy to lose, and the newer Koshys Global Academia needed its own identity without breaking the family brand.",
    approach: [
      "Designed mobile-first admissions journeys around one question: which program is right for me?",
      "Built a course finder for KGI and a program finder with scholarship sections for Koshys Global Academia.",
      "Structured lead capture on both sites, connected to a CRM, with an automated follow-up email so no enquiry waits.",
      "Kept a shared brand system so both institutions feel related but distinct.",
    ],
    shipped: ["KGI admissions website", "Koshys Global Academia admissions website", "Course and program finders", "CRM-connected enquiry forms with automated follow-up"],
    results: [],
    resultsNote: "Enquiry numbers belong to the institutions and are shared on request.",
  },
];

export type Note = { slug: string; title: string; date: string; summary: string; source?: { label: string; url: string }; body: { h: string; p: string }[] };

export const notes: Note[] = [
  {
    slug: "website-maintenance-cost-in-india",
    title: "What does website maintenance cost in India?",
    date: "2026-12-29",
    summary: "Indian web companies advertise maintenance from about ₹2,500 to ₹20,000 a month for small business websites. See what changes the price and how we charge.",
    body: [
      { h: "What companies charge", p: "When we looked in December 2026, Indian web companies advertised maintenance for small business websites from about ₹2,500 to ₹20,000 a month. Larger or custom websites cost more. These are advertised prices, and the work included differs a lot, so compare the list of tasks before the price." },
      { h: "How Graphikardia charges", p: "Every website we build comes with 3 months of support. After that, maintenance is usually billed every 3 months. The amount depends on your package, how many changes you need and how much new content or data you add. We agree the amount with you before the work starts." },
      { h: "What makes the price go up", p: "Frequent changes, new pages, new doctors or services, online booking, an AI assistant, more than one language and connections to other software all add work. A small website that rarely changes needs much less." },
      { h: "What maintenance should cover", p: "Ask for software and security updates, backups, checks that forms and booking still work, small text and photo changes, and help when something breaks. Ask how many changes are included and how quickly they are done." },
      { h: "What is billed separately", p: "Domain, hosting and AI or WhatsApp usage fees are not part of maintenance. You pay for them at cost. Large additions, such as a new section or a redesign, are quoted as new work." },
      { h: "Do you need it at all?", p: "If your website is simple and you can edit it yourself, you may only need occasional help. For a clinic, wrong timings, old fees or a broken booking form can cost you patients, so at least check the website every 3 months." },
      { h: "What to check every 3 months", p: "Send a test enquiry from your own form. Check the timings, fees, doctors and phone number. Open the website on a phone. Confirm when the domain and hosting renew, and that both are in your clinic's name." },
    ],
  },
  {
    slug: "can-doctors-advertise-in-india",
    title: "Can doctors advertise in India? The 2026 NMC rules",
    date: "2026-12-29",
    summary: "Doctors in India may not promote themselves or solicit patients, but clinics can publish facts such as services, timings and fees. New NMC guidelines apply from 6 October 2026.",
    source: {"label": "NMC public notice R-13014/01/2024-Ethics, 6 October 2026 (PDF)", "url": "https://medicaldialogues.in/pdf_upload/2026/10/07/nmc-guidelines-on-ethical-advertising-and-public-communication-478642.pdf"},
    body: [
      { h: "What changed in October 2026", p: "The National Medical Commission (NMC) published guidelines on ethical advertising and public communication on 6 October 2026, and they took effect at once. They cover websites, social media, search ads, WhatsApp, influencers and AI content. They are read together with the 2002 professional conduct regulations. This note is a plain summary, not legal advice." },
      { h: "What a doctor may not do", p: "A doctor may not solicit patients, promote their own services, or engage a third party to market their medical services (8.1 ii). Success rates, before and after photos and patient success stories are not allowed as promotion (8.1 iii and v). Words such as best, No.1, leading and top are not allowed unless the claim can be independently verified (8.1 ix)." },
      { h: "What a clinic or hospital can publish", p: "Factual information that can be checked: name, location, contact details, departments, facilities, services, accreditation and charges (8.3). A hospital website that lists its doctors with their qualifications, specialities, registration details and availability is treated differently from a promotional advertisement (9.1). State clinic laws also apply, and they come first if the two conflict (4.3)." },
      { h: "What a doctor can announce", p: "Starting a practice, changing address or type of practice, being away, returning to practice, and consultation fees (8.2 and 9.3). Keep these announcements factual. The guidelines do not fully settle how far a single doctor's own website can go, so stay with facts and ask your State Medical Council if you are unsure." },
      { h: "Reels and social media", p: "Doctors may take part in health education if it does not promote their practice or solicit patients (5.1). Every post should show the doctor's name, qualifications, registration status and registration number (3.2, Explanation III). Never share anything that could identify a patient (7.4)." },
      { h: "Reviews and testimonials", p: "A doctor may not ask for or share patient testimonials or reviews for professional promotion on social media. Fake, paid or misleading reviews are not allowed anywhere (3.2, Explanation V). A patient's consent does not make a prohibited testimonial acceptable (6.2)." },
      { h: "AI content", p: "AI-generated campaigns for commercial promotion are prohibited. AI-generated promotional content that does follow the rules must be labelled as AI (7.2). AI may not be used to create a patient's image, voice or testimonial, or a false endorsement." },
      { h: "Working with a marketing agency", p: "The doctor remains responsible for content they authorise, even when an agency publishes it (4.4). Payment may not be linked to individual patients, so avoid any agency that charges per patient or per lead (8.1 vii and viii)." },
      { h: "What happens if a doctor breaks the rules", p: "The State Medical Council can act after a notice and a chance to explain. The steps range from a warning and ethics training, to a penalty, to suspension, and to removal from the medical register for 1 to 3 years after repeated violations (section 10)." },
      { h: "What to check on your website today", p: "Remove words such as best and leading, testimonials, success rates and before and after photos. Add the doctor's qualifications and registration number. Keep services, timings and fees factual and up to date. Label any AI images or videos. Dentists and AYUSH doctors have their own councils, so check their rules too." },
    ],
  },
  {
    slug: "clinic-website-cost-in-india",
    title: "What does a clinic website cost in India?",
    date: "2026-12-29",
    summary: "Our clinic websites start from ₹35,000 for 5 pages and ₹55,000 for 10 pages. See what changes the price and what you pay for separately.",
    body: [
      { h: "What other companies charge", p: "Prices vary a lot. When we looked in December 2026, Indian web companies advertised clinic websites from about ₹10,000 to ₹2,50,000. The two ends are rarely the same product, so compare what is included before you compare the price." },
      { h: "What our starting prices include", p: "From ₹35,000 you get a 5-page website in 10 to 15 days. From ₹55,000 you get a 10-page website you can edit yourself, and from ₹75,000 a 10-page website with a blog and advanced SEO setup. Both of these take 25 to 40 days. Every website comes with 3 months of support. A simpler WordPress website starts from ₹20,000." },
      { h: "What makes the price go up", p: "The number of pages matters most: each doctor, treatment and branch may need its own. Online payments, a connection to your clinic software, more than one language and a custom design also add work. A hospital with many departments costs more than a single clinic for the same reasons." },
      { h: "What an AI assistant adds", p: "An assistant that answers common questions on your website and WhatsApp starts from ₹20,000 on its own. Together with a 5-page website, it starts from ₹55,000. It takes enquiries when the reception is closed. It does not give medical advice." },
      { h: "What you pay for separately", p: "Domain, hosting, content writing, stock photos and AI or WhatsApp usage fees are not part of our website price. You pay for them at cost. A .com or .in domain usually renews at about ₹600 to ₹1,500 a year. The first year is often discounted, so check the renewal price before you buy." },
      { h: "What to ask before you pay anyone", p: "Ask how many pages are included, who writes the content, and whether you can edit the site yourself. Ask how long support lasts and what it costs afterwards. Make sure the domain and hosting are registered in your clinic's name, so you can change companies later." },
      { h: "Which one should you choose?", p: "One doctor with a few services can start with 5 pages. Choose 10 pages if you have several treatments that patients search for by name. Pay for a blog and advanced SEO only if someone will keep adding to it. We send a fixed quote before any work begins, with 50% paid in advance and 50% on delivery." },
    ],
  },
  {
    slug: "what-a-clinic-website-needs",
    title: "What a clinic website needs before it brings in patients",
    date: "2026-12-05",
    summary: "Seven things patients look for in the first minute, and what to fix first if your site gets visits but no bookings.",
    body: [
      { h: "Start with the one action", p: "A clinic website has one job: help a nervous person book with you. Put a clear Book appointment button at the top of every page, and make it work on a phone with one thumb. Show the timings and the address right next to it." },
      { h: "Say who the doctor is", p: "Patients book doctors, not logos. Show the doctor's photo, qualifications, registration and the conditions they treat, in plain words. A short video introduction builds trust faster than a paragraph." },
      { h: "One page per service", p: "Someone searching for knee pain treatment in Jayanagar wants a page about knee pain, not a list of twenty services. A page per service, answering the questions patients ask, is also what helps you show up in Google." },
      { h: "Answer the worries", p: "Fees, waiting time, parking, insurance and what happens at the first visit. Answering these on the page stops the phone calls that never turn into bookings." },
      { h: "Be findable nearby", p: "Use the same clinic name, address and phone number on your website, Google Business Profile and directories. Add structured data so search engines understand you are a medical practice in a specific place." },
      { h: "Make it fast", p: "Most patients arrive on a phone, often on mobile data. Compress images, avoid heavy sliders and test the site on an average Android phone, not just a laptop." },
      { h: "Measure bookings, not visits", p: "Visits are only useful if they turn into appointments. Track how many people tap Book, call or message, and look at which pages they came from." },
    ],
  },
  {
    slug: "google-business-profile-for-doctors",
    title: "Google Business Profile for doctors: a practical checklist",
    date: "2026-12-05",
    summary: "The free listing that decides whether you appear in 'doctor near me' searches, and how to set it up properly.",
    body: [
      { h: "Claim and verify", p: "Search for your clinic on Google Maps. If a listing exists, claim it; if not, create one at business.google.com and complete verification. Use the clinic's real name, with no extra keywords." },
      { h: "Choose the right categories", p: "Pick the most specific primary category (for example Pediatrician rather than Doctor), then add secondary categories for the other services you genuinely offer." },
      { h: "Get the basics exactly right", p: "Address, phone, website and hours must match your website exactly. Add holiday hours before every festival so patients don't arrive to a closed door." },
      { h: "Add real photos", p: "The entrance from the street, the reception, a consultation room and the doctor. Real photos help patients find you and feel comfortable before they arrive." },
      { h: "Be careful with reviews", p: "Do not ask patients for reviews to promote yourself, and do not share them on social media. The National Medical Commission's October 2026 guidelines restrict this. Never buy, write or reward reviews. If patients leave them on their own, reply politely, without sharing medical details." },
      { h: "Post and answer questions", p: "Post updates about camps, new services or timings, and answer the questions patients ask on your profile. An active profile tells Google and patients the clinic is open and cared for." },
    ],
  },
  {
    slug: "more-admission-enquiries-from-your-college-website",
    title: "How colleges can get more admission enquiries from their website",
    date: "2026-12-05",
    summary: "Students decide on their phones in minutes. Here is how to make the admissions journey short, clear and followed up.",
    body: [
      { h: "Lead with programs", p: "Most visitors come to answer one question: do you have my course? Put a program finder on the home page, with filters for level, stream and duration." },
      { h: "One page per program", p: "Each program needs its own page: eligibility, fees or how to ask for them, duration, outcomes and placements, plus a clear Apply or Enquire button. These pages are also what ranks in search." },
      { h: "Keep the form short", p: "Name, phone or email and program of interest is enough to start. Ask for more later, once the student has heard back." },
      { h: "Reply within minutes", p: "Enquiries go cold quickly. Connect the form to a CRM or at least an automatic email that confirms receipt and tells the student what happens next." },
      { h: "Show campus life", p: "Short videos of classrooms, labs, hostels and events answer the questions parents ask. Keep them light so pages still load fast on mobile data." },
      { h: "Track every source", p: "Tag campaign links so you know which ads, posts and pages bring real enquiries, and put next year's budget where admissions actually came from." },
    ],
  },
];

export type LegalSection = { h: string; p: string[] };
export type LegalDoc = { title: string; updated: string; intro: string; sections: LegalSection[] };

export const privacy: LegalDoc = {
  title: "Privacy Policy",
  updated: "5 December 2026",
  intro:
    "This policy explains what personal data Graphikardia collects through graphikardia.com and gokula.graphikardia.com, why, and what you can ask us to do with it. It is written to follow India's Digital Personal Data Protection Act 2023 and the IT Act 2000, and the GDPR where it applies.",
  sections: [
    { h: "Who we are", p: ["Graphikardia is a web design and digital marketing studio in Bengaluru, Karnataka, India. We decide how the personal data described here is used. Contact: hello@graphikardia.com."] },
    {
      h: "What we collect",
      p: [
        "Contact form: your name, email address, website or clinic name (optional), the topic you choose, your message (optional) and the page you sent it from. We use it only to reply to you.",
        "Spam and abuse protection: to limit repeated messages we keep a one-way scrambled code made from your IP address, not the address itself. It can't be turned back into your IP address.",
        "Server logs: like every website, the server may briefly log technical data such as IP address, browser and pages requested, to keep the site secure and working.",
        "Visit statistics: we use Cloudflare Web Analytics to count visits and see which pages people read. It sets no cookies and doesn't follow you to other websites.",
      ],
    },
    { h: "Cookies", p: ["The public pages set no advertising or tracking cookies. Your browser remembers two small preferences on your own device: that you've already seen the intro animation, and whether you chose the light or dark theme. Neither is ever sent to us. The private admin area uses one essential sign-in cookie for the site owner only."] },
    { h: "How we use your data", p: ["To answer your enquiry and, if you work with us, to discuss and deliver the work. We do not sell personal data, use it for advertising, or make automated decisions about you."] },
    { h: "Where it is stored and who sees it", p: ["Enquiries are stored on the server that runs this website, or delivered to our inbox at hello@graphikardia.com. Only Graphikardia can read them, through a password- and two-factor-protected admin area. The company that hosts the website processes technical data on our behalf. We don't share your data with anyone else unless the law requires it."] },
    { h: "How long we keep it", p: ["We keep enquiries for up to 24 months after our last contact, or longer if you become a client and the law requires records (for example tax records). You can ask us to delete your enquiry at any time."] },
    { h: "Your rights", p: ["You can ask for a copy of your data, ask us to correct or delete it, withdraw consent, or complain. Email hello@graphikardia.com and we'll respond within 30 days, free of charge. In India you can also approach the Data Protection Board of India; in the UK or EU, your data protection authority."] },
    { h: "Security", p: ["The sites are served over HTTPS with strict security headers. The admin area needs a password and a code from an authenticator app, locks after repeated failed attempts and keeps no plain-text passwords."] },
    { h: "Children", p: ["Our services are for businesses and professionals. We don't knowingly collect data from anyone under 18."] },
    { h: "Grievance officer", p: ["For any privacy concern, write to our grievance officer at hello@graphikardia.com (Graphikardia, Bengaluru, Karnataka, India). We will respond within 30 days."] },
    { h: "Changes", p: ["If we change this policy, we'll update the date at the top of this page."] },
  ],
};

export const terms: LegalDoc = {
  title: "Terms of Use",
  updated: "5 December 2026",
  intro: "These terms cover your use of graphikardia.com and, in general terms, how we work with clients. Each project also has its own written proposal or agreement, which takes priority.",
  sections: [
    { h: "Our services", p: ["Graphikardia provides web design and development, branding, search engine optimisation, performance marketing, AI integration, social media and video. Scope, timeline, fees and payment milestones for each project are set out in a written proposal."] },
    { h: "Using this website", p: ["Use the site lawfully. Don't try to disrupt it, probe it for weaknesses without telling us first, or copy our case studies and designs to present as your own."] },
    { h: "Your responsibilities as a client", p: ["Provide accurate information, the access we need and timely feedback. You're responsible for making sure the content you give us doesn't infringe anyone else's rights. We'll decline work that is unlawful or misleading, including health claims that can't be supported."] },
    { h: "Ownership", p: ["Once paid in full, the designs, code and content we create for you are yours to use, unless the proposal says otherwise. Our proposals, audits and internal tools remain ours. We may show finished work in our portfolio unless you ask us in writing not to."] },
    { h: "Payments", p: ["Fees and milestones are in each proposal. Payments for completed milestones are generally non-refundable. Nothing here removes any right you have under India's Consumer Protection Act 2019 or other law that applies to you."] },
    { h: "Results", p: ["Search rankings, reach and sales depend on things outside our control, such as platform algorithms and markets. We share honest estimates, not guarantees. Results shown on this site are real results from specific projects; yours will differ."] },
    { h: "Liability", p: ["To the extent the law allows, we aren't liable for indirect or consequential losses, and our total liability for any claim is limited to the fees you paid for the work concerned."] },
    { h: "Law", p: ["These terms are governed by the laws of India, and the courts of Bengaluru, Karnataka have jurisdiction."] },
    { h: "Contact", p: ["Questions about these terms: hello@graphikardia.com."] },
  ],
};

export type Testimonial = { quote: string; name: string; role: string; consent: boolean };
/** Add only real quotes, with the person's permission. The section stays hidden while this list is empty. */
export const testimonials: Testimonial[] = [];

export type LangPage = {
  lang: string;
  label: string;
  title: string;
  description: string;
  headline: string;
  lede: string;
  servicesTitle: string;
  services: { t: string; d: string }[];
  faqTitle: string;
  faq: { q: string; a: string }[];
  ctaTitle: string;
  ctaText: string;
  emailLabel: string;
  englishLink: string;
};

/** Drafts: please have a native speaker review before relying on them. */
export const languages: { kn: LangPage; hi: LangPage } = {
  kn: {
    lang: "kn-IN",
    label: "ಕನ್ನಡ",
    title: "ಗ್ರಾಫಿಕಾರ್ಡಿಯಾ | ಬೆಂಗಳೂರಿನಲ್ಲಿ ವೆಬ್‌ಸೈಟ್‌ಗಳು ಮತ್ತು AI ಏಜೆಂಟ್‌ಗಳು",
    description: "ಬೆಂಗಳೂರಿನ ಕ್ಲಿನಿಕ್‌ಗಳು, ಕಾಲೇಜುಗಳು ಮತ್ತು ಸ್ಥಳೀಯ ಉದ್ಯಮಗಳಿಗೆ ವೆಬ್‌ಸೈಟ್, AI ಏಜೆಂಟ್, SEO, ಜಾಹೀರಾತು ಮತ್ತು ರೀಲ್ಸ್ ಸೇವೆಗಳು.",
    headline: "ಬುಕಿಂಗ್ ಪಡೆಯುವ, ಉತ್ತರಿಸುವ, ಫಾಲೋ-ಅಪ್ ಮಾಡುವ ವೆಬ್‌ಸೈಟ್‌ಗಳು.",
    lede: "ಗ್ರಾಫಿಕಾರ್ಡಿಯಾ ಬೆಂಗಳೂರಿನ ಕ್ಲಿನಿಕ್‌ಗಳು, ಕಾಲೇಜುಗಳು ಮತ್ತು ಸ್ಥಳೀಯ ಉದ್ಯಮಗಳಿಗೆ ವೆಬ್‌ಸೈಟ್‌ಗಳು ಮತ್ತು AI ಏಜೆಂಟ್‌ಗಳನ್ನು ನಿರ್ಮಿಸುತ್ತದೆ.",
    servicesTitle: "ನಮ್ಮ ಸೇವೆಗಳು",
    services: [
      { t: "ವೆಬ್‌ಸೈಟ್ ಅಭಿವೃದ್ಧಿ", d: "ವೇಗವಾದ, ಮೊಬೈಲ್‌ಗೆ ಹೊಂದುವ, ಅಪಾಯಿಂಟ್‌ಮೆಂಟ್ ಮತ್ತು ವಿಚಾರಣೆ ಸೌಲಭ್ಯವಿರುವ ವೆಬ್‌ಸೈಟ್‌ಗಳು." },
      { t: "ಬ್ರ್ಯಾಂಡಿಂಗ್ ಮತ್ತು ವಿನ್ಯಾಸ", d: "ಲೋಗೋ, ಬಣ್ಣ, ಅಕ್ಷರಶೈಲಿ ಮತ್ತು ನಿಮ್ಮ ಬ್ರ್ಯಾಂಡ್‌ನ ಧ್ವನಿ." },
      { t: "ಸರ್ಚ್ ಎಂಜಿನ್ ಆಪ್ಟಿಮೈಸೇಶನ್ (SEO)", d: "ಗೂಗಲ್ ಮತ್ತು ಗೂಗಲ್ ಮ್ಯಾಪ್ಸ್‌ನಲ್ಲಿ ಹತ್ತಿರದ ಜನರಿಗೆ ಕಾಣಿಸಲು." },
      { t: "ಪರ್ಫಾರ್ಮೆನ್ಸ್ ಮಾರ್ಕೆಟಿಂಗ್", d: "ಗೂಗಲ್ ಮತ್ತು ಮೆಟಾ ಜಾಹೀರಾತುಗಳು, ಪ್ರತಿಯೊಂದು ರೂಪಾಯಿಯ ಸ್ಪಷ್ಟ ವರದಿಯೊಂದಿಗೆ." },
      { t: "AI ಏಜೆಂಟ್‌ಗಳು", d: "ಪ್ರಶ್ನೆಗಳಿಗೆ ಉತ್ತರಿಸುವ ಮತ್ತು ಅಪಾಯಿಂಟ್‌ಮೆಂಟ್ ಬುಕ್ ಮಾಡುವ ಚಾಟ್‌ಬಾಟ್‌ಗಳು." },
      { t: "ಸೋಶಿಯಲ್ ಮೀಡಿಯಾ ಮತ್ತು ರೀಲ್ಸ್", d: "ಜನರು ಕೊನೆಯವರೆಗೂ ನೋಡುವ ವೀಡಿಯೊಗಳು." },
    ],
    faqTitle: "ಸಾಮಾನ್ಯ ಪ್ರಶ್ನೆಗಳು",
    faq: [
      { q: "ಗ್ರಾಫಿಕಾರ್ಡಿಯಾ ಎಲ್ಲಿದೆ?", a: "ಕರ್ನಾಟಕದ ಬೆಂಗಳೂರಿನಲ್ಲಿ. ನಾವು ಭಾರತದಾದ್ಯಂತ ಗ್ರಾಹಕರೊಂದಿಗೆ ಕೆಲಸ ಮಾಡುತ್ತೇವೆ." },
      { q: "ನೀವು ಕ್ಲಿನಿಕ್‌ಗಳು ಮತ್ತು ಆಸ್ಪತ್ರೆಗಳೊಂದಿಗೆ ಕೆಲಸ ಮಾಡುತ್ತೀರಾ?", a: "ಹೌದು. ಆರೋಗ್ಯ ಮತ್ತು ಶಿಕ್ಷಣ ಕ್ಷೇತ್ರಗಳು ನಮ್ಮ ಮುಖ್ಯ ಪರಿಣತಿ." },
      { q: "ಪ್ರಾಜೆಕ್ಟ್ ಹೇಗೆ ಪ್ರಾರಂಭಿಸುವುದು?", a: "ಕೆಳಗಿನ ಇಮೇಲ್‌ಗೆ ಬರೆಯಿರಿ. ಒಂದು ಕೆಲಸದ ದಿನದೊಳಗೆ ಉಚಿತ ಪ್ರಾಥಮಿಕ ಪರಿಶೀಲನೆಯೊಂದಿಗೆ ಉತ್ತರಿಸುತ್ತೇವೆ." },
    ],
    ctaTitle: "ನಿಮ್ಮ ವೆಬ್‌ಸೈಟ್‌ನ ಉಚಿತ ಪರಿಶೀಲನೆ ಪಡೆಯಿರಿ.",
    ctaText: "ನಿಮ್ಮ ವೆಬ್‌ಸೈಟ್, ಗೂಗಲ್‌ನಲ್ಲಿ ನೀವು ಕಾಣಿಸುವ ರೀತಿ ಮತ್ತು ಸೋಶಿಯಲ್ ಮೀಡಿಯಾವನ್ನು ನೋಡಿ, ಒಂದು ಕೆಲಸದ ದಿನದೊಳಗೆ ಉತ್ತರಿಸುತ್ತೇವೆ. ನೀವು ಕನ್ನಡ ಅಥವಾ ಇಂಗ್ಲಿಷ್‌ನಲ್ಲಿ ಬರೆಯಬಹುದು.",
    emailLabel: "ಇಮೇಲ್ ಮಾಡಿ",
    englishLink: "Read in English",
  },
  hi: {
    lang: "hi-IN",
    label: "हिन्दी",
    title: "ग्राफ़िकार्डिया | बेंगलुरु में वेबसाइट और AI एजेंट",
    description: "बेंगलुरु के क्लिनिक, कॉलेज और स्थानीय कारोबारों के लिए वेबसाइट, AI एजेंट, SEO, विज्ञापन और रील्स।",
    headline: "वेबसाइटें जो बुकिंग लें, जवाब दें और फ़ॉलो-अप करें।",
    lede: "ग्राफ़िकार्डिया बेंगलुरु के क्लिनिक, कॉलेज और स्थानीय कारोबारों के लिए वेबसाइट और AI एजेंट बनाता है।",
    servicesTitle: "हमारी सेवाएँ",
    services: [
      { t: "वेबसाइट डेवलपमेंट", d: "तेज़, मोबाइल-फ्रेंडली वेबसाइटें, अपॉइंटमेंट और पूछताछ की सुविधा के साथ।" },
      { t: "ब्रांडिंग और डिज़ाइन", d: "लोगो, रंग, टाइपोग्राफी और आपके ब्रांड की आवाज़।" },
      { t: "सर्च इंजन ऑप्टिमाइज़ेशन (SEO)", d: "गूगल और गूगल मैप्स पर आस-पास के लोगों को दिखने के लिए।" },
      { t: "परफ़ॉर्मेंस मार्केटिंग", d: "गूगल और मेटा विज्ञापन, हर रुपये की साफ़ रिपोर्ट के साथ।" },
      { t: "AI एजेंट", d: "चैटबॉट जो सवालों के जवाब दें और अपॉइंटमेंट बुक करें।" },
      { t: "सोशल मीडिया और रील्स", d: "ऐसे वीडियो जिन्हें लोग आख़िर तक देखें।" },
    ],
    faqTitle: "अक्सर पूछे जाने वाले सवाल",
    faq: [
      { q: "ग्राफ़िकार्डिया कहाँ है?", a: "बेंगलुरु, कर्नाटक में। हम पूरे भारत के ग्राहकों के साथ काम करते हैं।" },
      { q: "क्या आप क्लिनिक और अस्पतालों के साथ काम करते हैं?", a: "हाँ। स्वास्थ्य और शिक्षा हमारे मुख्य क्षेत्र हैं।" },
      { q: "प्रोजेक्ट कैसे शुरू करें?", a: "नीचे दिए ईमेल पर लिखें। हम एक कार्य-दिवस के भीतर एक मुफ़्त शुरुआती आकलन के साथ जवाब देंगे।" },
    ],
    ctaTitle: "अपनी वेबसाइट की मुफ़्त जाँच करवाएँ।",
    ctaText: "हम आपकी वेबसाइट, गूगल पर आपकी मौजूदगी और सोशल मीडिया देखकर एक कार्य-दिवस के भीतर जवाब देंगे। आप हिन्दी या अंग्रेज़ी में लिख सकते हैं।",
    emailLabel: "ईमेल करें",
    englishLink: "Read in English",
  },
};
