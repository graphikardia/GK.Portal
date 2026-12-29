/* All copy and facts come from the graphikardia/portfolio and gk-portfolio-v2 repos.
   Concept work is labelled as concept, as it was on the previous site. */

export const studio = {
  name: "Graphikardia",
  city: "Bangalore",
  founded: 2023,
  email: "hello@graphikardia.com",
  instagram: "https://www.instagram.com/graphikardia",
  founderSite: "https://gokula.graphikardia.com",
};

export type Vital = {
  n: string;
  title: string;
  reading: string; // the "monitor" label
  lede: string;
  includes: string[];
  wave: "sinus" | "spike" | "climb" | "square" | "pulse" | "noise" | "steady";
};

export const vitals: Vital[] = [
  {
    n: "01",
    title: "Website Development",
    reading: "STRUCTURE",
    lede: "We design and build websites for clinics, colleges and local businesses in Bangalore. Each one is made for phones first, loads fast, and has a booking or enquiry form on every page.",
    includes: ["Custom design and build, no locked templates", "Mobile-first layouts", "On-page SEO foundations", "Analytics and conversion tracking", "Launch and 3 months of support"],
    wave: "sinus",
  },
  {
    n: "02",
    title: "Branding & Design",
    reading: "IDENTITY",
    lede: "Logos, identity systems and visual design that give a brand one consistent, professional voice across web, social and print.",
    includes: ["Logo and brand mark", "Colour and type system", "Brand guidelines", "Social template sets", "Print collateral"],
    wave: "steady",
  },
  {
    n: "03",
    title: "Search Engine Optimization",
    reading: "VISIBILITY",
    lede: "We help people in Bangalore find your business on Google. We fix what stops your pages from showing, write pages that answer real searches, and set up your Google Business Profile.",
    includes: ["Technical audit and fixes", "Keyword research by intent", "On-page optimization", "Local SEO and Google Business Profile", "Monthly reporting on what changed"],
    wave: "climb",
  },
  {
    n: "04",
    title: "Performance Marketing",
    reading: "ACQUISITION",
    lede: "Paid campaigns across search and social, tracked to conversions, with honest reporting on spend, results and the changes that moved the numbers.",
    includes: ["Google Ads: search, display, remarketing", "Meta campaigns on Instagram and Facebook", "Pixel and tag setup", "Campaign landing pages", "Cost-per-result reporting"],
    wave: "spike",
  },
  {
    n: "05",
    title: "AI Integration",
    reading: "AUTOMATION",
    lede: "We build AI assistants that answer common questions on your website and WhatsApp, take the person’s details and send you the enquiry. We also connect your forms to your CRM and email.",
    includes: ["Chatbots trained on your content", "Lead qualification and routing", "Appointment and inquiry booking", "CRM, email and WhatsApp connections", "Conversation reporting"],
    wave: "square",
  },
  {
    n: "06",
    title: "Social Media & Reels",
    reading: "PRESENCE",
    lede: "Content calendars, design, short-video editing, publishing and community management, with per-platform strategy and real reporting.",
    includes: ["Calendar tied to business goals", "Design and reel editing", "Captions in your brand voice", "Publishing and community replies", "Monthly growth reporting"],
    wave: "pulse",
  },
  {
    n: "07",
    title: "Digital Strategy",
    reading: "DIRECTION",
    lede: "A clear plan before spend: goals, KPIs, channel priorities, a 90-day roadmap and a measurement framework.",
    includes: ["Audit of web, SEO and social", "Goals and KPIs that fit the business", "Channel and budget priorities", "90-day roadmap with owners", "Quarterly reviews"],
    wave: "noise",
  },
];

export type CaseFile = {
  id: string;
  client: string;
  sector: string;
  status: "Live" | "Delivered" | "Concept";
  img: string;
  url?: string;
  brief: string;
  treatment: string;
  notes: string[];
};

export const cases: CaseFile[] = [
  {
    id: "001",
    client: "Dr. Darshana Reddy",
    sector: "Healthcare · Internal Medicine",
    status: "Delivered",
    img: "/work/drdarshanareddy.jpg",
    brief: "A new Bangalore practice needed a clear, trustworthy presence and an easy way for patients to book.",
    treatment: "Conversion-focused site with an appointment flow, service pages, schema markup and local search optimisation.",
    notes: ["Appointment booking", "Structured data", "Original service content"],
  },
  {
    id: "002",
    client: "Koshys Group of Institutions",
    sector: "Education · Admissions",
    status: "Delivered",
    img: "/work/kgi-admissions.jpg",
    brief: "A modern, mobile-first admissions site where programs are easy to find and inquiries simple to submit.",
    treatment: "Course listings, structured lead capture, campus information and an automated follow-up email flow.",
    notes: ["Course finder", "Lead capture", "Automated follow-up"],
  },
  {
    id: "003",
    client: "Koshys Global Academia",
    sector: "Education · Programs",
    status: "Delivered",
    img: "/work/kga.jpg",
    brief: "A distinct identity alongside KGI, while keeping the family brand consistent and inquiries reliable.",
    treatment: "Program finder, scholarship sections and a CRM-integrated inquiry system.",
    notes: ["Program finder", "CRM inquiries", "Shared brand system"],
  },
  {
    id: "004",
    client: "Vruksho Health Care",
    sector: "Healthcare · Multi-specialty",
    status: "Live",
    img: "/work/vruksho.jpg",
    brief: "A multi-specialty clinic site where patients find the right doctor, with booking as the primary action.",
    treatment: "Doctor profiles with timings, online booking and four languages.",
    notes: ["Doctor profiles", "Booking paths", "Reviews"],
  },
  {
    id: "005",
    client: "NB Trekkers",
    sector: "Travel · Adventure",
    status: "Concept",
    img: "/work/nbtrekkers.jpg",
    brief: "Concept: how a trekking outfit could present its trails, earn trust and move visitors toward booking.",
    treatment: "Filterable trail library, community proof, upcoming expeditions and a reservation flow.",
    notes: ["Trail library", "Community proof", "Reservations"],
  },
];

export const protocol = [
  { k: "Check-up", v: "We study your business, audience and goals until we understand what your brand actually needs, not what a template assumes." },
  { k: "Diagnosis", v: "A digital strategy aligned to your objectives and budget, with KPIs agreed before a rupee is spent." },
  { k: "Treatment", v: "Design, build, campaigns and content, carried out with precision, craft and attention to detail." },
  { k: "Recovery", v: "We monitor, report and refine, continuously, so growth compounds instead of flatlining." },
];

/** Bundled reels, registered as videos on first run. Manage them afterwards in /admin. */
export const seedReels = [
  { src: "reel-02", tag: "Doctor explainer", topic: "Allergies" },
  { src: "reel-03", tag: "Neurosurgery", topic: "Inside the OT" },
  { src: "reel-12", tag: "B-roll hook", topic: "Hunger" },
  { src: "reel-08", tag: "Lifestyle medicine", topic: "Weak bones" },
  { src: "reel-16", tag: "Neurosurgery", topic: "Brain tumour" },
  { src: "reel-09", tag: "Doctor explainer", topic: "Dr. Google" },
  { src: "reel-15", tag: "B-roll hook", topic: "Hangover" },
  { src: "reel-20", tag: "Doctor explainer", topic: "Migraine" },
  { src: "reel-05", tag: "B-roll hook", topic: "Low battery" },
  { src: "reel-17", tag: "Neurosurgery", topic: "Syringomyelia" },
  { src: "reel-11", tag: "Brand film", topic: "Even without" },
  { src: "reel-10", tag: "Doctor explainer", topic: "That sudden crack" },
  { src: "reel-18", tag: "Hospital", topic: "It is usually" },
  { src: "reel-07", tag: "Doctor explainer", topic: "Joint pain" },
  { src: "reel-13", tag: "Lifestyle", topic: "Self-discipline" },
];

export const seo = {
  title: "Graphikardia — Web Design, SEO & Digital Marketing Studio in Bangalore",
  description:
    "Graphikardia is a Bangalore web design and digital marketing studio for clinics, colleges and growing businesses: websites, branding, SEO, performance marketing, AI chatbots and reels.",
  keywords: "web design Bangalore, digital marketing agency Bangalore, healthcare marketing agency, hospital website design, college admissions marketing, SEO agency Bangalore, Instagram reels for doctors",
};

export const hero = {
  kicker: "(Web · Search · Growth · AI) — a studio in Bangalore, est. 2023",
  lede: "We design websites people trust, get them found on search, and run the campaigns and reels that keep the enquiries coming. For clinics, colleges and founders who are better than their online presence makes them look.",
};

export const manifesto =
  "Most brands don't die loudly. They flatline: a website nobody finds, posts nobody stops for, ads that quietly leak budget. We bring the signal back with design people trust, search that finds them, campaigns that convert and stories that make a thumb stop.";

export const ward = {
  title: "Stories that stop the scroll.",
  lede: "We script, direct and edit short-form video for doctors, hospitals and brands: explainers that earn trust, hooks that earn the next three seconds, and edits that respect a patient's attention.",
};

export const founder = {
  name: "Geetha Gokula P",
  title: "Founder & Managing Director",
  photo: "/founder.jpg",
  paragraphs: [
    "Graphikardia is led by Geetha Gokula P, Founder & Managing Director, who also leads social media for Koshys Group of Institutions and was previously Senior Graphic Designer & Video Editor at Altius Multi-speciality Hospital.",
    "That mix of creative direction and hands-on marketing is why the studio speaks fluent healthcare and education, and why every engagement is measured against enquiries, not likes.",
  ],
  facts: ["YUVA Summit India — Winner, 2024", "RANVITA 2024 — Best Core Organizing Team", "NCC ‘C’ Certificate"],
};

/** Answers written to be quoted directly by search and AI assistants (AEO/GEO). */
export const faq = [
  {
    q: "What does Graphikardia do?",
    a: "Graphikardia is a web design and digital marketing studio in Bangalore, India. It builds websites in Next.js and React, designs brand identities, runs SEO and performance marketing on Google and Meta, builds AI chatbots and automations, and produces short-form video and reels.",
  },
  {
    q: "Who does Graphikardia work with?",
    a: "Mostly clinics, doctors and hospitals, schools and colleges, and founder-led local businesses in Bangalore and across India that need more qualified enquiries, not just more followers.",
  },
  {
    q: "Does Graphikardia do healthcare marketing?",
    a: "Yes. Healthcare is the studio's main specialty: doctor websites with appointment booking, local SEO for clinics, and health-education reels. We keep to factual clinic information, in line with the National Medical Commission's October 2026 guidelines on advertising.",
  },
  {
    q: "How do I start a project with Graphikardia?",
    a: "Send a message through the contact form or email hello@graphikardia.com. The studio replies within one working day with a free first reading of your website, search visibility and social presence.",
  },
  {
    q: "Where is Graphikardia based?",
    a: "Graphikardia is based in Bangalore (Bengaluru), Karnataka, India, and works with clients across India. It has no walk-in office: every meeting is by appointment.",
  },
  {
    q: "How can I meet Graphikardia?",
    a: "By appointment. Most meetings happen online by video call. In Bangalore, the studio can also meet you at your clinic, college or office, or at a café or restaurant that suits you. Ask for a time through the contact form or email hello@graphikardia.com.",
  },
  {
    q: "Who founded Graphikardia?",
    a: "Graphikardia was founded in 2023 by Geetha Gokula P (GK), a creative lead and digital marketer with an MBA in Digital Marketing & Business Analytics.",
  },
];

export const contact = {
  title: "Let's take your pulse.",
  lede: "Tell us where the brand is today and where it should be in a year. We reply within one working day with an honest first reading, free.",
  topics: ["Website", "Branding", "SEO", "Performance marketing", "AI chatbot / automation", "Social media & reels", "Not sure yet"],
};

/** Everything the admin can edit. Keys here are what the editor shows. */
import { caseStudies, notes, privacy, terms, testimonials, languages } from "./extra";

export const defaults = { seo, studio, hero, manifesto, vitals, cases, protocol, ward, founder, faq, contact, caseStudies, testimonials, notes, privacy, terms, languages };
export type GraphikardiaContent = typeof defaults;
