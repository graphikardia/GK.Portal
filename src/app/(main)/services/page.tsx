import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/new/Header";
import { Footer } from "@/components/new/Footer";
import { Breadcrumbs } from "@/components/new/Breadcrumbs";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Graphikardia's services — web development, SEO, performance marketing, AI integration, social media, branding, and digital strategy. What's included, and who each service is for.",
  alternates: {
    canonical: "https://graphikardia.com/services",
  },
};

interface Service {
  slug: string;
  number: string;
  title: string;
  lede: string;
  includes: string[];
  audience: string;
}

const services: Service[] = [
  {
    slug: "website-development",
    number: "01",
    title: "Website Development",
    lede: "Fast, accessible websites built with Next.js and React — engineered around core web vitals so a great design is also a fast, searchable, maintainable one.",
    includes: [
      "Custom design and build, no locked templates",
      "Mobile-first responsive layouts",
      "Performance optimization toward strong Core Web Vitals",
      "On-page SEO foundations — semantic markup, meta, structure",
      "Analytics and conversion tracking set up",
      "Hosting, deployment, and one month of support",
      "Optional ongoing maintenance and content updates",
    ],
    audience:
      "Best for clinics, schools and colleges, local businesses, and startups that need a site that is both beautiful and easy to run.",
  },
  {
    slug: "seo",
    number: "02",
    title: "Search Engine Optimization (SEO)",
    lede: "Technical, on-page, and local SEO. We fix what blocks visibility and build content around search intent the data actually supports — with clear reports on what changed.",
    includes: [
      "Technical audit and fixes — speed, crawlability, indexing",
      "Keyword research grounded in your market and intent",
      "On-page optimization for the pages that matter",
      "Local SEO and Google Business Profile setup",
      "Content structure and briefs, written by your team or ours",
      "Monthly reporting — rankings, traffic, and what we changed",
    ],
    audience:
      "For businesses that rank poorly today and want predictable, compounding visibility — especially local service providers and educational institutions.",
  },
  {
    slug: "performance-marketing",
    number: "03",
    title: "Performance Marketing",
    lede: "Paid campaigns across search and social, tracked to conversions — with regular reporting on spend, results, and the optimizations that moved the numbers.",
    includes: [
      "Google Ads — search, display, and remarketing",
      "Meta campaigns — Instagram and Facebook",
      "Conversion tracking, pixel and tag setup",
      "Landing pages built for the campaign's message",
      "Budget planning that fits your numbers",
      "Monthly reporting on spend, conversions, and cost per result",
    ],
    audience:
      "For businesses that want a predictable flow of inquiries and measured return on ad spend, not vanity metrics.",
  },
  {
    slug: "ai-integration",
    number: "04",
    title: "AI Integration",
    lede: "Custom chatbots and workflow automations that connect to your existing data sources — answering customer questions, qualifying leads, and booking appointments.",
    includes: [
      "Custom chatbots trained on your business content",
      "Lead qualification and conversation routing",
      "Appointment or inquiry booking flows",
      "Connections to your CRM, email, or WhatsApp",
      "Workflow automations that remove manual data entry",
      "Reporting on conversations and outcomes",
    ],
    audience:
      "For clinics (appointment booking), schools and colleges (admissions inquiries), and e-commerce or service businesses flooded with repetitive questions.",
  },
  {
    slug: "social-media",
    number: "05",
    title: "Social Media Handling",
    lede: "Content calendars, design and copy, publishing, and community management — with per-platform strategy and reporting on what each channel actually returns.",
    includes: [
      "Content calendar aligned to your business goals",
      "Design and short-video editing for each platform",
      "Captions and copy in your brand voice",
      "Scheduling and publishing",
      "Community management — replies, comments, and DMs",
      "Monthly engagement and growth reporting",
    ],
    audience:
      "For doctors, educators, and local brands that know content works but don't have the time or production skill to sustain it.",
  },
  {
    slug: "branding-design",
    number: "06",
    title: "Branding & Designing",
    lede: "Logos, identity systems, and visual design that give your brand a consistent, professional voice across your website, social channels, and print.",
    includes: [
      "Logo design and brand mark",
      "Color palette and typography system",
      "Brand guidelines document",
      "Social media template sets",
      "Business cards, letterheads, and print collateral",
      "Visual direction that feeds into your website build",
    ],
    audience:
      "For new businesses that need an identity from scratch, and established ones whose visuals no longer match their ambition.",
  },
  {
    slug: "digital-strategy",
    number: "07",
    title: "Digital Strategy",
    lede: "A clear plan before spend: goals, KPIs, channel priorities, a roadmap, and a measurement framework — so every rupee goes toward something measurable.",
    includes: [
      "Audit of your current web, SEO, and social presence",
      "Goal setting and KPI definition that match your business",
      "Channel priority and budget recommendations",
      "A 90-day roadmap with owners and timelines",
      "A measurement framework — what we'll track and report",
      "Quarterly strategy reviews",
    ],
    audience:
      "For founders and marketing leads who want confidence that their digital budget is spent on the right things, in the right order.",
  },
];

export default function ServicesPage() {
  return (
    <>
      <Header />
      <main
        id="main-content"
        tabIndex={-1}
        className="container-page flex flex-1 flex-col items-center pt-32 pb-24 outline-none"
      >
        <Breadcrumbs crumbs={[{ name: "Services", path: "/services" }]} />
        <section className="mb-20 w-full md:mb-28" aria-labelledby="services-title">
          <p className="mb-8 flex items-center gap-4 text-sm font-sans uppercase tracking-widest text-muted">
            <span className="size-2 bg-accent" aria-hidden="true" />
            What we do
          </p>
          <h1
            id="services-title"
            className="mb-8 max-w-4xl font-serif text-balance text-[clamp(2.5rem,6vw,5rem)] font-black leading-[1.05] tracking-tighter text-fg"
          >
            Services, in detail<span className="text-accent-fg">.</span>
          </h1>
          <p className="max-w-2xl font-sans text-lg leading-relaxed text-muted md:text-xl">
            Seven disciplines under one roof — from design and development to search, paid media,
            AI, and social. Each one has a clear scope, a clear audience, and reporting you can read.
          </p>
        </section>

        <section className="w-full" aria-label="Service details">
          <div className="flex flex-col gap-6">
            {services.map((service) => (
              <article
                key={service.slug}
                id={service.slug}
                className="card-premium glass scroll-mt-28 rounded-3xl p-8 md:p-10 lg:p-12"
              >
                <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14">
                  <div className="lg:col-span-5">
                    <span className="mb-6 inline-flex items-center gap-3 font-mono text-xs uppercase tracking-widest text-accent-fg">
                      <span className="size-2 bg-accent" aria-hidden="true" />
                      {service.number}
                    </span>
                    <h2 className="mb-4 font-serif text-3xl text-fg md:text-4xl">
                      {service.title}
                    </h2>
                    <p className="mb-6 font-sans text-lg leading-relaxed text-muted">
                      {service.lede}
                    </p>
                    <p className="mb-8 rounded-2xl border border-line bg-surface p-5 font-sans text-sm leading-relaxed text-muted">
                      <span className="mb-1 block text-xs font-semibold uppercase tracking-widest text-fg">
                        Who it&apos;s for
                      </span>
                      {service.audience}
                    </p>
                    <Link href="/contact" className="btn btn-outline">
                      Discuss this service
                    </Link>
                  </div>
                  <div className="lg:col-span-7 lg:pl-8 lg:border-l lg:border-line">
                    <h3 className="mb-6 font-sans text-xs font-semibold uppercase tracking-widest text-muted">
                      What&apos;s included
                    </h3>
                    <ul className="flex flex-col gap-3">
                      {service.includes.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-4 rounded-2xl border border-line bg-bg/60 p-4 font-sans text-sm leading-relaxed text-fg"
                        >
                          <span className="mt-2 size-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section aria-labelledby="cta-title" className="mt-20 w-full">
          <div className="glass card-premium relative flex flex-col items-start justify-between gap-6 overflow-hidden rounded-3xl p-8 md:flex-row md:items-center md:p-12">
            <div
              className="dot-grid-accent absolute inset-y-0 right-0 hidden w-1/2 lg:block"
              aria-hidden="true"
            />
            <div className="relative max-w-xl">
              <h2 id="cta-title" className="mb-2 font-serif text-3xl text-fg md:text-4xl">
                Not sure where to start<span className="text-accent-fg">?</span>
              </h2>
              <p className="font-sans leading-relaxed text-muted">
                Tell us your goals and we&apos;ll recommend the smallest set of services that gets you
                there — no upsells, just a plan.
              </p>
            </div>
            <div className="relative flex shrink-0 flex-col gap-4 sm:flex-row">
              <Link href="/work" className="btn btn-outline">
                See our work
              </Link>
              <Link href="/contact" className="btn btn-primary">
                Start a project
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}