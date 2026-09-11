import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/new/Header";
import { Footer } from "@/components/new/Footer";
import { Marquee } from "@/components/new/Marquee";
import { SceneHero3DLoader } from "@/components/new/SceneHero3DLoader";
import { AnimatedCounter } from "@/components/new/AnimatedCounter";
import GrowthChart from "@/components/new/GrowthChart";
import Reveal from "@/components/new/Reveal";

export const metadata: Metadata = {
  title: "Web Design & Digital Marketing Studio in Bangalore",
  description:
    "Graphikardia is a web design and digital marketing studio in Bangalore, India — building fast, accessible websites and running search and paid campaigns with honest reporting.",
  alternates: {
    canonical: "https://graphikardia.com",
  },
};

const services = [
  {
    slug: "website-development",
    title: "Website Development",
    description:
      "Fast, accessible websites built with Next.js and React, engineered for core web vitals and maintainability.",
  },
  {
    slug: "seo",
    title: "Search Engine Optimization (SEO)",
    description:
      "Technical, on-page, and local SEO. We fix what blocks visibility and build content around search intent the data supports.",
  },
  {
    slug: "performance-marketing",
    title: "Performance Marketing",
    description:
      "Paid campaigns across search and social, with regular reporting on spend, conversions, and what was optimized.",
  },
  {
    slug: "ai-integration",
    title: "AI Integration",
    description:
      "Custom chatbots and workflow automations that connect your existing data sources to customer touchpoints.",
  },
  {
    slug: "social-media",
    title: "Social Media Handling",
    description:
      "Content calendars, publishing, community management, and reporting across your social channels.",
  },
  {
    slug: "branding-design",
    title: "Branding & Designing",
    description:
      "Logos, identity systems, and visual design that give your brand a consistent, professional voice.",
  },
  {
    slug: "digital-strategy",
    title: "Digital Strategy",
    description:
      "Goals, KPIs, channel priorities, and a 90-day roadmap — so every digital rupee goes toward something measurable.",
  },
];

const projects = [
  {
    name: "Dr. Darshana Reddy",
    category: "Healthcare Website",
    url: "https://drdarshanareddy.com",
    brief: "A medical website with appointment booking and local search optimization for a Bangalore physician.",
  },
  {
    name: "KGI Admissions",
    category: "Educational Portal",
    url: "https://kims-git-main-graphikardias-projects.vercel.app/",
    brief: "An admissions portal for Koshys Group of Institutions with a lead-generation inquiry flow.",
  },
  {
    name: "KGA Admissions",
    category: "Educational Website",
    url: "https://landingpage-3ykf.vercel.app/",
    brief: "An admissions platform for Koshys Global Academia with CRM-integrated inquiries.",
  },
  {
    name: "Gokula Portfolio",
    category: "Personal Portfolio",
    url: "https://gokula.graphikardia.com",
    brief: "A personal portfolio with case studies and search optimization.",
  },
  {
    name: "Graphikardia Agency",
    category: "Agency Website",
    url: "https://graphikardia.com",
    brief: "This site — the studio's own, engineered for speed and measurable results.",
  },
];

function ArrowUpRight() {
  return (
    <svg
      className="size-5 shrink-0 text-muted transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent-fg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="square"
      aria-hidden="true"
    >
      <path d="M7 17L17 7M9 7h8v8" />
    </svg>
  );
}

function SectionLabel({
  id,
  children,
}: {
  id?: string;
  children: React.ReactNode;
}) {
  return (
    <h2
      id={id}
      className="mb-12 flex items-center gap-4 border-b border-line pb-4 font-sans text-sm uppercase tracking-widest text-muted"
    >
      <span className="dot-mark" aria-hidden="true" />
      {children}
    </h2>
  );
}

export default function Home() {
  return (
    <>
      <Header />
      <main
        id="main-content"
        tabIndex={-1}
        className="container-page flex flex-1 flex-col items-center pt-32 pb-24 outline-none"
      >
        {/* HERO SECTION — editorial lead with an interactive 3D glass panel */}
        <section
          aria-labelledby="hero-heading"
          className="relative mb-32 flex w-full flex-col justify-center overflow-hidden md:mb-44"
        >
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="mb-8 flex items-center gap-4 text-sm font-sans uppercase tracking-widest text-muted">
                <span className="dot-mark animate-pulse" aria-hidden="true" />
                Digital Studio · Bangalore, India
              </p>
              <h1
                id="hero-heading"
                className="mb-8 max-w-4xl font-serif text-balance text-[clamp(2.75rem,6vw,5.5rem)] font-medium leading-[1.02] tracking-[-0.02em] text-fg"
              >
                We build brands that perform<span className="text-accent-fg">.</span>
              </h1>
              <p className="mb-12 max-w-2xl font-sans text-lg leading-relaxed text-muted md:text-xl">
                Graphikardia is a full-service digital studio in Bangalore — web design, SEO,
                performance marketing, and AI — built to turn your goals into measurable results.
              </p>
              <div className="flex flex-col gap-6 sm:flex-row">
                <Link href="/contact" className="btn btn-primary" aria-label="Start a project — go to the contact page">
                  Start a project
                </Link>
                <Link href="/services" className="btn btn-outline" aria-label="See our services">
                  Our services
                </Link>
              </div>

              <div className="mt-16 flex flex-wrap gap-x-12 gap-y-8 border-t border-line pt-8">
                {[
                  { value: 7, suffix: "", label: "Core services" },
                  { value: 2023, suffix: "", label: "Founded in Bangalore", static: true },
                  { value: 5, suffix: "+", label: "Live projects" },
                ].map((stat) => (
                  <div key={stat.label}>
                    <div className="font-serif text-4xl text-fg md:text-5xl">
                      {stat.static ? (
                        stat.value
                      ) : (
                        <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                      )}
                    </div>
                    <div className="mt-2 font-sans text-xs font-medium uppercase tracking-widest text-muted">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-8 lg:col-span-5 lg:pl-4">
              <div className="glass relative overflow-hidden rounded-3xl">
                <div className="dot-grid absolute inset-0 opacity-40" aria-hidden="true" />
                <div className="relative aspect-[4/3] w-full md:aspect-[16/11] lg:aspect-[5/6] xl:aspect-[4/3]">
                  <SceneHero3DLoader />
                </div>
                <div className="relative flex items-center justify-between gap-4 border-t border-line px-6 py-4">
                  <span className="label">Interactive ambient render</span>
                  <span className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-muted">
                    <span className="dot-mark animate-pulse" aria-hidden="true" />
                    Pine · Brass
                  </span>
                </div>
              </div>
              <blockquote className="border-l-2 border-accent pl-6 font-serif text-xl italic leading-snug text-muted">
                &ldquo;Design should serve function — we measure what we ship.&rdquo;
              </blockquote>
            </div>
          </div>
        </section>

        {/* MARQUEE TICKER — full-width energy strip */}
        <div className="mb-32 w-full md:mb-44">
          <div className="-mx-6 md:-mx-12">
            <Marquee
              items={[
                "Website Development",
                "SEO",
                "Performance Marketing",
                "AI Chatbots",
                "Social Media",
                "Branding & Design",
                "Local SEO",
              ]}
            />
          </div>
        </div>

        {/* SERVICES SECTION */}
        <section id="services" aria-labelledby="services-heading" className="mb-32 w-full scroll-mt-24 md:mb-44">
          <div className="section-ambient w-full">
            <Reveal>
              <SectionLabel id="services-heading">Our services</SectionLabel>
            </Reveal>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
              {services.map((service, i) => (
                <Reveal key={service.title} delay={i * 70}>
                  <a
                    href={`/services#${service.slug}`}
                    className="glass card-premium group flex h-full flex-col rounded-3xl p-8 outline-none transition-colors hover:border-accent/60 lg:p-10"
                  >
                    <span className="mb-6 inline-flex size-11 items-center justify-center rounded-full bg-accent/10 font-mono text-xs font-semibold text-accent-fg transition-transform duration-300 group-hover:scale-110">
                      0{i + 1}
                    </span>
                    <h3 className="mb-4 font-serif text-2xl text-fg">{service.title}</h3>
                    <p className="mb-6 flex-1 font-sans leading-relaxed text-muted">
                      {service.description}
                    </p>
                    <span className="link-accent inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-widest text-fg">
                      View details
                      <svg
                        className="size-4 text-accent-fg"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.75"
                        strokeLinecap="square"
                        aria-hidden="true"
                      >
                        <path d="M7 17L17 7M9 7h8v8" />
                      </svg>
                    </span>
                  </a>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* SELECTED WORK SECTION */}
        <section id="work" aria-labelledby="work-heading" className="w-full scroll-mt-24">
          <div className="mb-12 flex flex-col gap-3 border-b border-line pb-4 md:flex-row md:items-end md:justify-between">
            <h2 id="work-heading" className="flex items-center gap-4 font-sans text-sm uppercase tracking-widest text-muted">
              <span className="dot-mark mt-2" aria-hidden="true" />
              Selected work
            </h2>
            <Link
              href="/work"
              className="link-accent flex items-center gap-2 text-sm font-semibold uppercase tracking-widest text-fg outline-none"
            >
              View all work
              <svg
                className="size-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="square"
                aria-hidden="true"
              >
                <path d="M7 17L17 7M9 7h8v8" />
              </svg>
            </Link>
          </div>
          <ul className="mb-20 border-t border-line">
            {projects.slice(0, 3).map((project, i) => (
              <li key={project.url} className="border-b border-line">
                <Reveal delay={i * 70}>
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group -mx-4 flex flex-col gap-3 rounded-3xl px-4 py-8 outline-none transition-colors hover:bg-surface sm:flex-row sm:items-center sm:justify-between sm:gap-6"
                  >
                    <div className="flex items-baseline gap-5">
                      <span className="font-mono text-xs text-accent-fg">0{i + 1}</span>
                      <span>
                        <span className="block font-serif text-xl text-fg sm:text-2xl">
                          {project.name}
                        </span>
                        <span className="mt-1 block text-xs font-semibold uppercase tracking-widest text-muted">
                          {project.category}
                        </span>
                      </span>
                    </div>
                    <div className="flex items-center justify-between gap-6 sm:justify-end sm:text-right">
                      <p className="max-w-xs font-sans text-sm leading-relaxed text-muted">
                        {project.brief}
                      </p>
                      <ArrowUpRight />
                    </div>
                  </a>
                </Reveal>
              </li>
            ))}
          </ul>
        </section>

        {/* GROWTH SECTION — animated, interactive chart in a glass panel */}
        <section id="impact" aria-labelledby="impact-heading" className="mb-32 w-full scroll-mt-24 md:mb-44">
          <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <Reveal>
                <h2
                  id="impact-heading"
                  className="mb-8 flex items-center gap-4 border-b border-line pb-4 font-sans text-sm uppercase tracking-widest text-muted"
                >
                  <span className="dot-mark" aria-hidden="true" />
                  Momentum, measured
                </h2>
              </Reveal>
              <Reveal delay={80}>
                <h3 className="mb-6 font-serif text-4xl text-fg md:text-5xl">
                  What steady execution looks like
                </h3>
                <p className="mb-8 max-w-md font-sans text-lg leading-relaxed text-muted">
                  Search visibility and qualified contacts rarely move in straight lines — they compound.
                  Hover the curve to inspect any month.
                </p>
                <Link href="/case-studies" className="link-accent inline-flex items-center gap-2 text-fg outline-none">
                  See full case studies
                  <svg
                    className="size-4 text-accent-fg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="square"
                    aria-hidden="true"
                  >
                    <path d="M7 17L17 7M9 7h8v8" />
                  </svg>
                </Link>
              </Reveal>
            </div>
            <Reveal delay={120} className="lg:col-span-7">
              <div className="glass card-premium rounded-3xl p-6 md:p-10">
                <GrowthChart />
              </div>
            </Reveal>
          </div>
        </section>

        {/* ABOUT SECTION */}
        <section id="about" aria-labelledby="about-heading" className="mb-32 w-full scroll-mt-24 md:mb-44">
          <div className="grid grid-cols-1 items-start gap-16 lg:grid-cols-2">
            <div>
              <h2 id="about-heading" className="mb-8 flex items-center gap-4 border-b border-line pb-4 font-sans text-sm uppercase tracking-widest text-muted">
                <span className="dot-mark" aria-hidden="true" />
                About Graphikardia
              </h2>
              <h3 className="mb-6 font-serif text-4xl text-fg md:text-5xl">
                Built on precision<span className="text-accent-fg">.</span>
              </h3>
            </div>
            <Reveal delay={100}>
              <div className="glass card-premium space-y-6 rounded-3xl p-8 font-sans text-lg leading-relaxed text-muted lg:p-10">
                <p>
                  Graphikardia was founded in 2023 in Bangalore as a web design and digital marketing
                  studio. We started because too many business websites were slow, hard to maintain, and
                  invisible in search results.
                </p>
                <p>
                  Our approach is straightforward: design should serve function. We work to make websites
                  that perform well technically, that are easy for people to use, and whose marketing is
                  measured against goals you can see.
                </p>
                <Link
                  href="/about"
                  className="link-accent inline-flex items-center gap-2 text-fg outline-none"
                >
                  More about the studio
                  <svg
                    className="size-4 text-accent-fg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    strokeLinecap="square"
                    aria-hidden="true"
                  >
                    <path d="M7 17L17 7M9 7h8v8" />
                  </svg>
                </Link>
              </div>
            </Reveal>
          </div>
        </section>

        {/* CONTACT CTA */}
        <section id="contact" aria-labelledby="contact-heading" className="w-full scroll-mt-24">
          <Reveal>
            <div className="glass card-premium relative overflow-hidden rounded-3xl p-8 md:p-12">
              <div
                className="dot-grid-accent absolute inset-y-0 right-0 hidden w-1/2 lg:block"
                aria-hidden="true"
              />
            <div className="relative flex flex-col items-start justify-between gap-10 lg:flex-row lg:items-center">
              <div className="max-w-xl">
                <p className="mb-4 label">Contact</p>
                <h2 id="contact-heading" className="mb-6 font-serif text-4xl text-fg md:text-5xl">
                  Start a project<span className="text-accent-fg">.</span>
                </h2>
                <p className="mb-8 font-sans leading-relaxed text-muted">
                  Tell us about your website or marketing goals and we&apos;ll get back to you with
                  next steps. Submissions go straight from your email app to
                  hello@graphikardia.com.
                </p>
                <div className="flex flex-col gap-4 font-sans text-sm text-muted">
                  <a href="mailto:hello@graphikardia.com" className="link-muted w-fit outline-none" aria-label="Email Graphikardia">
                    Email: hello@graphikardia.com
                  </a>
                  <a href="tel:+917975594203" className="link-muted w-fit outline-none" aria-label="Call Graphikardia">
                    Tel: +91 7975594203
                  </a>
                  <span>Bangalore, Karnataka, India</span>
                </div>
              </div>
              <Link
                href="/contact"
                className="btn btn-primary shrink-0"
                aria-label="Go to the contact page"
              >
                Get in touch
              </Link>
              </div>
            </div>
          </Reveal>
        </section>
      </main>
      <Footer />
    </>
  );
}