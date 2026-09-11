import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/new/Header";
import { Footer } from "@/components/new/Footer";
import { Breadcrumbs } from "@/components/new/Breadcrumbs";
import { Marquee } from "@/components/new/Marquee";
import { AnimatedCounter } from "@/components/new/AnimatedCounter";
import { AboutAccent } from "@/components/new/AboutAccent";
import Reveal from "@/components/new/Reveal";

export const metadata: Metadata = {
  title: "About",
  description:
    "Graphikardia is a results-driven web design and digital marketing studio founded in Bangalore in 2023 — focused on measurable outcomes.",
  alternates: {
    canonical: "https://graphikardia.com/about",
  },
};

const stats = [
  { value: 2023, suffix: "", label: "Founded in Bangalore", static: true },
  { value: 5, suffix: "+", label: "Live projects" },
  { value: 7, suffix: "", label: "Core services" },
  { value: 1, suffix: "", label: "Studio, Bangalore" },
];

const studioServices = [
  "Website Design & Development",
  "Branding & Designing",
  "Search Engine Optimization (SEO)",
  "Social Media Handling",
  "Performance / Advertising Campaigns",
  "AI Chatbots",
  "Digital Strategy",
];

const process = [
  {
    step: "01",
    title: "Discovery",
    description: "We analyze your business, audience, and goals to understand your unique needs.",
  },
  {
    step: "02",
    title: "Strategy",
    description: "We develop a digital strategy aligned with your objectives and budget.",
  },
  {
    step: "03",
    title: "Execution",
    description: "The team implements the strategy with precision, creativity, and attention to detail.",
  },
  {
    step: "04",
    title: "Optimization",
    description: "We continuously monitor, analyze, and refine for maximum performance.",
  },
];

const whyChooseUs = [
  {
    title: "Results-Driven",
    description: "Every strategy is focused on measurable outcomes — leads, sales, and brand growth.",
  },
  {
    title: "Creative Excellence",
    description: "We blend creativity with data to craft work that captures attention and converts.",
  },
  {
    title: "Transparent Communication",
    description: "Regular updates, clear reporting, and open communication at every step.",
  },
  {
    title: "Industry Experience",
    description: "Deep experience across healthcare, education, e-commerce, and B2B sectors.",
  },
];

const industries = [
  "Healthcare",
  "Education",
  "E-commerce",
  "B2B",
  "Startups",
  "Local Business",
];

function SectionTitle({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="mb-8 flex items-center gap-4 border-b border-line pb-4 font-sans text-sm uppercase tracking-widest text-muted">
      <span className="dot-mark" aria-hidden="true" />
      {children}
    </h2>
  );
}

export default function AboutPage() {
  return (
    <>
      <Header />
      <main
        id="main-content"
        tabIndex={-1}
        className="container-page flex flex-1 flex-col items-center pt-32 pb-24 outline-none"
      >
        <Breadcrumbs crumbs={[{ name: "About", path: "/about" }]} />
        <section className="mb-20 w-full md:mb-28" aria-labelledby="about-title">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="mb-8 flex items-center gap-4 text-sm font-sans uppercase tracking-widest text-muted">
                <span className="size-2 bg-accent" aria-hidden="true" />
                Bangalore · Founded 2023
              </p>
              <h1
                id="about-title"
                className="mb-8 max-w-4xl font-serif text-balance text-[clamp(2.5rem,6vw,5rem)] font-black leading-[1.05] tracking-tighter text-fg"
              >
                About Graphikardia<span className="text-accent-fg">.</span>
              </h1>
              <p className="max-w-2xl font-sans text-lg leading-relaxed text-muted md:text-xl">
                We are a creative digital studio that transforms brands through strategic design,
                performance marketing, and digital products — measured, transparent, and built to last.
              </p>
            </div>
            <div className="lg:col-span-5">
              <div className="glass relative overflow-hidden rounded-3xl p-6">
                <div className="dot-grid absolute inset-0 opacity-30" aria-hidden="true" />
                <div className="relative">
                  <AboutAccent />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* MARQUEE TICKER */}
        <div className="mb-20 -mx-6 w-[calc(100%+3rem)] md:-mx-12 md:w-[calc(100%+6rem)] md:mb-24">
          <Marquee
            items={[
              "Website Design",
              "SEO",
              "Performance Marketing",
              "Social Media",
              "AI Chatbots",
              "Digital Strategy",
            ]}
          />
        </div>

        {/* REAL-FACT STATS */}
        <section className="mb-24 w-full" aria-label="Graphikardia at a glance">
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
            {stats.map((stat, i) => (
              <Reveal key={stat.label} delay={i * 80} className="h-full">
                <div className="glass card-premium h-full rounded-3xl p-8 text-center md:p-10">
                  <div className="mb-2 font-serif text-4xl font-black text-accent-fg md:text-5xl">
                    {stat.static ? (
                      stat.value
                    ) : (
                      <AnimatedCounter value={stat.value} suffix={stat.suffix} />
                    )}
                  </div>
                  <div className="font-mono text-[11px] uppercase tracking-widest text-muted">
                    {stat.label}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        <section className="mb-24 w-full" aria-labelledby="who-heading">
          <SectionTitle>Who we are</SectionTitle>
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
            <p className="font-sans text-lg leading-relaxed text-muted">
              Graphikardia is a results-driven digital marketing agency specializing in website design,
              SEO, social media marketing, performance advertising, and AI-powered chatbot solutions.
            </p>
            <p className="font-sans text-lg leading-relaxed text-muted">
              We started in 2023 because too many business websites were slow, hard to maintain, and
              invisible in search. Since then we&apos;ve helped businesses across India build digital
              presences that drive real results — with honest reporting on what was delivered and what
              the data shows.
            </p>
          </div>
        </section>

        <section className="mb-24 w-full" aria-labelledby="services-heading">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <SectionTitle>Our services</SectionTitle>
              <p className="mb-6 max-w-2xl font-sans text-lg leading-relaxed text-muted">
                Seven disciplines under one roof. Each has a clear scope, a clear audience, and
                reporting you can read — details live on the dedicated services page.
              </p>
              <Link href="/services" className="btn btn-outline">
                Explore services in detail
              </Link>
            </div>
            <div className="w-full lg:col-span-5">
              <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {studioServices.map((service) => (
                  <li
                    key={service}
                    className="flex items-center gap-3 rounded-2xl border border-line bg-surface px-5 py-4 font-sans text-sm font-medium text-fg"
                  >
                    <span className="dot-mark shrink-0" aria-hidden="true" />
                    {service}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="mb-24 w-full" aria-labelledby="process-heading">
          <SectionTitle>Our process</SectionTitle>
          <ol className="grid grid-cols-1 gap-4 md:grid-cols-4">
            {process.map((item) => (
              <li key={item.step} className="card p-8">
                <span className="mb-6 block font-mono text-4xl text-accent-fg">{item.step}</span>
                <h3 className="mb-3 font-serif text-xl text-fg">{item.title}</h3>
                <p className="font-sans text-sm leading-relaxed text-muted">{item.description}</p>
              </li>
            ))}
          </ol>
        </section>

        <section className="mb-24 w-full" aria-labelledby="why-heading">
          <SectionTitle>Why choose Graphikardia</SectionTitle>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {whyChooseUs.map((item) => (
              <div key={item.title} className="card p-8">
                <h3 className="mb-3 font-serif text-xl text-fg">{item.title}</h3>
                <p className="font-sans text-sm leading-relaxed text-muted">{item.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-24 w-full" aria-labelledby="industries-heading">
          <SectionTitle>Industries we serve</SectionTitle>
          <div className="flex flex-wrap gap-4">
            {industries.map((industry) => (
              <span
                key={industry}
                className="rounded-full border border-line px-5 py-3 font-sans text-sm font-medium text-fg transition-colors hover:border-accent hover:bg-accent hover:text-bg"
              >
                {industry}
              </span>
            ))}
          </div>
        </section>

        <section aria-labelledby="cta-title" className="w-full">
          <div className="glass card-premium relative flex flex-col items-start justify-between gap-6 overflow-hidden rounded-3xl p-8 md:flex-row md:items-center md:p-12">
            <div
              className="dot-grid-accent absolute inset-y-0 right-0 hidden w-1/2 lg:block"
              aria-hidden="true"
            />
            <div className="relative">
              <h2 id="cta-title" className="mb-2 font-serif text-3xl text-fg md:text-4xl">
                Let&apos;s work together<span className="text-accent-fg">.</span>
              </h2>
              <p className="max-w-xl font-sans leading-relaxed text-muted">
                Ready to transform your digital presence? Get in touch and let&apos;s discuss how we can
                help your business grow.
              </p>
              <div className="mt-6 flex flex-col gap-3 font-sans text-sm text-muted">
                <a href="mailto:hello@graphikardia.com" className="link-muted w-fit outline-none">
                  hello@graphikardia.com
                </a>
                <a href="tel:+917975594203" className="link-muted w-fit outline-none">
                  +91 7975594203
                </a>
              </div>
            </div>
            <div className="flex shrink-0 flex-col gap-4 sm:flex-row">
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