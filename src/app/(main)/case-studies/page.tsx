import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/new/Header";
import { Footer } from "@/components/new/Footer";
import { Breadcrumbs } from "@/components/new/Breadcrumbs";

export const metadata: Metadata = {
  title: "Case Studies",
  description:
    "Behind-the-scenes on websites Graphikardia has built — the challenge, the approach, and the reported results. Plus reference design concepts, clearly labelled.",
  alternates: {
    canonical: "https://graphikardia.com/case-studies",
  },
};

type CaseStudy = {
  client: string;
  website: string;
  category: string;
  year: string;
  kind?: "concept";
  description: string;
  challenge: string;
  solution: string;
  results: string[];
  services: string[];
  metrics: { value: string; label: string }[];
};

const caseStudies: CaseStudy[] = [
  {
    client: "Dr. Darshana Reddy",
    website: "https://drdarshanareddy.com",
    category: "Healthcare Website",
    year: "2024",
    description:
      "A medical website for a Senior Consultant in Internal Medicine and Diabetology — appointment booking, service listings, patient information, and local SEO.",
    challenge:
      "Needed a clear, trustworthy online presence for a new Bangalore practice, with an easy way for patients to book appointments.",
    solution:
      "Built a conversion-focused website with an appointment booking flow, detailed service pages, structured data markup, and local search optimisation.",
    results: [
      "Appointment booking system integrated with the practice's workflow",
      "Structured data markup (schema.org) explaining the site to search engines",
      "Service pages with original content written for the practice",
    ],
    services: ["Website Development", "Local SEO", "Google Business Profile", "Appointment System"],
    metrics: [
      { value: "Live", label: "Booking system" },
      { value: "Delivered", label: "Structured data" },
      { value: "1 codebase", label: "Maintained since launch" },
    ],
  },
  {
    client: "Koshys Group of Institutions",
    website: "https://kims-git-main-graphikardias-projects.vercel.app/",
    category: "Educational Portal",
    year: "2024",
    description:
      "An admissions website for an educational institution in Bangalore — course information, inquiry forms, and an enrollment flow.",
    challenge:
      "Required a modern, mobile-responsive admissions site that makes program information easy to find and inquiries simple to submit.",
    solution:
      "Created an admissions site with course listings, inquiry forms, campus information, and an automated follow-up flow.",
    results: [
      "Course listings with program information in one place",
      "Inquiry forms with structured lead capture",
      "Automated follow-up email flow for new inquiries",
    ],
    services: ["Website Development", "UX Design", "Lead Generation", "SEO"],
    metrics: [
      { value: "Mobile-first", label: "Responsive design" },
      { value: "Live", label: "Inquiry flow" },
      { value: "Automated", label: "Follow-up emails" },
    ],
  },
  {
    client: "Koshys Global Academia",
    website: "https://landingpage-3ykf.vercel.app/",
    category: "Educational Website",
    year: "2024",
    description:
      "A website for Koshys Global Academia — program listings, faculty details, and an inquiry management flow.",
    challenge:
      "Needed a distinct online identity alongside KGI while keeping brand consistency, plus reliable inquiry capture.",
    solution:
      "Developed a modern educational site with a program finder, and a CRM-integrated inquiry system.",
    results: [
      "Program finder and scholarship information sections",
      "Inquiry forms wired to the institution's workflow",
      "Brand-consistent design shared with the KGI site",
    ],
    services: ["Web Development", "CRM Integration", "Brand Identity", "Digital Marketing"],
    metrics: [
      { value: "Live", label: "Program finder" },
      { value: "Integrated", label: "Inquiry CRM" },
      { value: "Consistent", label: "Brand system" },
    ],
  },
  {
    client: "Gokula Portfolio",
    website: "https://gokula.graphikardia.com",
    category: "Personal Portfolio",
    year: "2024",
    description:
      "A portfolio website for a creative lead and digital marketing professional — case studies, service showcases, and contact integration.",
    challenge:
      "Needed to show a range of skills and project types in a design that stands out, with clear paths to contact.",
    solution:
      "Built a portfolio with case studies, service breakdowns, and a direct contact flow.",
    results: [
      "Case study pages for the projects we spoke about",
      "Service breakdowns and work samples in one place",
      "Direct contact integration with the portfolio owner",
    ],
    services: ["Portfolio Design", "SEO", "Content Strategy", "Social Media"],
    metrics: [
      { value: "Live", label: "Portfolio site" },
      { value: "Curated", label: "Work samples" },
      { value: "Direct", label: "Contact flow" },
    ],
  },
  {
    client: "Graphikardia Agency",
    website: "https://graphikardia.com",
    category: "Agency Website",
    year: "2024",
    description:
      "The studio's own website — showcasing web development, digital marketing, and creative services with a project showcase and contact flow.",
    challenge:
      "Required a distinctive, professional presence that communicates our services clearly and converts visitors into inquiries.",
    solution:
      "Created an editorial-style site with a service showcase, project case studies, and a simple quote request flow.",
    results: [
      "Service pages covering each offering we provide",
      "Case studies describing the work we have shipped",
      "Direct inquiry path through the contact page",
    ],
    services: ["Web Development", "Branding", "SEO", "Digital Strategy"],
    metrics: [
      { value: "Live", label: "Service site" },
      { value: "6", label: "Core service pages" },
      { value: "Public", label: "Work references" },
    ],
  },
  {
    client: "Namma Bengaluru Trekkers",
    website: "https://nbtrekkers.vercel.app/",
    category: "Travel & Adventure Concept",
    year: "2024",
    kind: "concept",
    description:
      "A reference design concept for a Bangalore trekking community — a complete marketing site with a trail library, upcoming expeditions, popular trek showcases, testimonials, and a booking flow. Built as a dummy project to explore an energetic, adventure-first brand.",
    challenge:
      "As a concept, the brief was to prove how a trekking outfit could present its trail catalogue, earn trust through stats and community stories, and move visitors toward booking — without a real client or live data.",
    solution:
      "Designed and built a mobile-first concept site: a hero leading with 'Discover Karnataka's Hidden Trails', a stats bar (trekkers, trails, safety record), a trail library filterable by count and duration, popular trek cards, testimonials, a group-discount banner, and reservation and contact flows.",
    results: [
      "Trail library with filters by trek count and duration",
      "Community trust section — stats and real-style testimonials",
      "Upcoming expeditions and reservation flow",
      "Contact links across phone, email, and location",
    ],
    services: ["UI/UX Design", "Web Development", "Brand Concept", "Conversion Layout"],
    metrics: [
      { value: "Concept", label: "Reference design" },
      { value: "4+ pages", label: "Home, treks, about, contact" },
      { value: "Public", label: "Reference link" },
    ],
  },
  {
    client: "Vruksho Health Care Clinic",
    website: "https://vruksho-vercel.vercel.app/",
    category: "Healthcare Concept",
    year: "2026",
    kind: "concept",
    description:
      "A reference design concept for a multi-specialty clinic in Byrathi, Bangalore — a full site across home, services, doctors, about, reviews, and booking. Named divisions, doctor profiles, and a confident 'precision + ethics' tone. Built as a dummy project.",
    challenge:
      "As a concept, the goal was to show how a clinic can feel both advanced and trustworthy — organising multiple specialties, doctors, and patient reviews into clear paths, with appointment booking as the primary action.",
    solution:
      "Designed and built a mobile-first concept site: a bold hero ('Birth, Bones & Beyond.'), a precision-medicine workflow section, three service divisions (Orthopedic Surgery, Maternal Health, Lifestyle Diabetology), doctor contact hours, reviews, and an appointment-booking flow with a WhatsApp shortcut.",
    results: [
      "Service divisions with clear, evidence-based positioning",
      "Doctor profiles with timings and booking paths",
      "Appointment booking and WhatsApp call-to-action throughout",
      "Reviews section as social proof for the clinic",
    ],
    services: ["UI/UX Design", "Web Development", "Health Brand Concept", "Booking Flow"],
    metrics: [
      { value: "Concept", label: "Reference design" },
      { value: "7 pages", label: "Services, doctors, reviews, book" },
      { value: "Public", label: "Reference link" },
    ],
  },
];

export default function CaseStudiesPage() {
  return (
    <>
      <Header />
      <main
        id="main-content"
        tabIndex={-1}
        className="container-page flex flex-1 flex-col items-center pt-32 pb-24 outline-none"
      >
        <Breadcrumbs crumbs={[{ name: "Case Studies", path: "/case-studies" }]} />
        <section className="mb-16 w-full md:mb-24" aria-labelledby="case-studies-title">
          <p className="mb-8 flex items-center gap-4 text-sm font-sans uppercase tracking-widest text-muted">
            <span className="size-2 bg-accent" aria-hidden="true" />
            Behind the work
          </p>
          <h1
            id="case-studies-title"
            className="mb-8 font-serif text-[clamp(2.5rem,6vw,5rem)] font-black leading-[1.05] tracking-tighter text-fg"
          >
            Case Studies<span className="text-accent-fg">.</span>
          </h1>
          <p className="max-w-2xl font-sans text-lg leading-relaxed text-muted md:text-xl">
            For each project: the challenge the client brought, the approach we took, and the results
            that were reported. Concept entries below are reference designs we built as internal
            exploration — clearly labelled so they&apos;re not mistaken for client work.
          </p>
        </section>

        <section aria-label="Case studies" className="flex w-full flex-col gap-16 md:gap-20">
          {caseStudies.map((study) => (
            <article
              key={study.client}
              aria-label={`${study.client} case study`}
              className="card grid grid-cols-1 gap-10 p-6 md:p-10 lg:grid-cols-12 lg:gap-14"
            >
              <div className="lg:col-span-5">
                <p className="mb-4 flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-[0.3em] text-accent-fg">
                  <span>[{study.category}]</span>
                  {study.kind === "concept" && (
                    <span className="rounded-full border border-brass/50 bg-brass/10 px-2 py-0.5 text-brass">
                      Reference design
                    </span>
                  )}
                  <span className="rounded-full border border-line px-2 py-0.5 text-muted">{study.year}</span>
                </p>
                <h2 className="mb-3 font-serif text-3xl text-fg md:text-4xl">{study.client}</h2>
                <a
                  href={study.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-accent mb-5 inline-flex items-center gap-2 font-mono text-xs text-muted outline-none"
                >
                  {study.website.replace("https://", "")}
                  <svg
                    className="size-3 text-accent-fg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="square"
                    aria-hidden="true"
                  >
                    <path d="M7 17L17 7M9 7h8v8" />
                  </svg>
                </a>

                <p className="mb-6 font-sans leading-relaxed text-muted">{study.description}</p>

                <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="rounded-2xl border border-line p-5">
                    <h3 className="mb-3 text-xs font-bold uppercase tracking-widest text-fg">
                      Challenge
                    </h3>
                    <p className="font-sans text-sm leading-relaxed text-muted">{study.challenge}</p>
                  </div>
                  <div className="rounded-2xl border border-line p-5">
                    <h3 className="mb-3 text-xs font-bold uppercase tracking-widest text-fg">
                      Solution
                    </h3>
                    <p className="font-sans text-sm leading-relaxed text-muted">{study.solution}</p>
                  </div>
                </div>

                <div className="mb-6">
                  <h3 className="mb-3 text-xs font-bold uppercase tracking-widest text-fg">
                    {study.kind === "concept" ? "Design highlights" : "Key results"}
                  </h3>
                  <ul className="space-y-2">
                    {study.results.map((result, i) => (
                      <li key={i} className="flex items-start gap-3 font-sans text-sm text-muted">
                        <span className="dot-mark mt-1.5 shrink-0" aria-hidden="true" />
                        {result}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap gap-2" aria-label="Services used">
                  {study.services.map((service) => (
                    <span
                      key={service}
                      className="rounded-full border border-line px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-muted"
                    >
                      {service}
                    </span>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-7">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3" aria-label="Key metrics">
                  {study.metrics.map((metric) => (
                    <div key={metric.label} className="rounded-2xl border border-line bg-bg p-6 text-center shadow-card">
                      <div className="mb-2 font-serif text-3xl font-black text-accent-fg">
                        {metric.value}
                      </div>
                      <div className="font-mono text-[11px] uppercase tracking-wider text-muted">
                        {metric.label}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-line bg-bg p-6 md:flex-nowrap md:gap-6 md:p-8">
                  <div>
                    <p className="mb-1 font-mono text-[11px] uppercase tracking-widest text-muted">
                      {study.kind === "concept" ? "Reference design" : "Live website"}
                    </p>
                    <p className="font-serif text-xl text-fg">{study.client}</p>
                  </div>
                  <a
                    href={study.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary shrink-0"
                  >
                    {study.kind === "concept" ? "View reference" : "Visit website"}
                  </a>
                </div>
              </div>
            </article>
          ))}
        </section>

        <section aria-labelledby="next-cta-title" className="mt-20 w-full">
          <div className="glass card-premium relative flex flex-col items-start justify-between gap-6 overflow-hidden rounded-3xl p-8 md:flex-row md:items-center md:p-12">
            <div
              className="dot-grid-accent absolute inset-y-0 right-0 hidden w-1/2 lg:block"
              aria-hidden="true"
            />
            <div className="relative">
              <h2 id="next-cta-title" className="mb-2 font-serif text-3xl text-fg md:text-4xl">
                Your project could be next<span className="text-accent-fg">.</span>
              </h2>
              <p className="max-w-xl font-sans leading-relaxed text-muted">
                Have a website or growth goal in mind? Tell us where you want to be and we&apos;ll map the
                path to get there.
              </p>
            </div>
            <Link href="/contact" className="btn btn-primary relative shrink-0">
              Start a project
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}