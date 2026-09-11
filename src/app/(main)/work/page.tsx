import type { Metadata } from "next";
import Link from "next/link";
import { Header } from "@/components/new/Header";
import { Footer } from "@/components/new/Footer";
import { Breadcrumbs } from "@/components/new/Breadcrumbs";
import InstagramReels from "@/components/new/InstagramReels";
import WorkFilter from "@/components/new/WorkFilter";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Live websites built by Graphikardia — healthcare, education, and portfolio projects in Bangalore and beyond.",
  alternates: {
    canonical: "https://graphikardia.com/work",
  },
};

export default function WorkPage() {
  return (
    <>
      <Header />
      <main
        id="main-content"
        tabIndex={-1}
        className="container-page flex flex-1 flex-col items-center pt-32 pb-24 outline-none"
      >
        <Breadcrumbs crumbs={[{ name: "Work", path: "/work" }]} />
        <section className="mb-20 w-full md:mb-28" aria-labelledby="work-title">
          <p className="mb-8 flex items-center gap-4 text-sm font-sans uppercase tracking-widest text-muted">
            <span className="size-2 bg-accent" aria-hidden="true" />
            Live projects
          </p>
          <h1
            id="work-title"
            className="mb-8 font-serif text-[clamp(2.5rem,6vw,5rem)] font-black leading-[1.05] tracking-tighter text-fg"
          >
            Work<span className="text-accent-fg">.</span>
          </h1>
          <p className="max-w-2xl font-sans text-lg leading-relaxed text-muted md:text-xl">
            A selection of live sites built by Graphikardia — each one engineered for speed, search,
            and conversion. Filter by category, then click through to the live projects.
          </p>
        </section>

        <section aria-label="Project list" className="w-full">
          <WorkFilter />

          <div className="glass card-premium mt-16 flex flex-col items-start justify-between gap-6 rounded-3xl p-8 md:flex-row md:items-center md:p-10">
            <div>
              <h2 className="mb-2 font-serif text-3xl text-fg">
                Want the details<span className="text-accent-fg">?</span>
              </h2>
              <p className="font-sans leading-relaxed text-muted">
                Read the full background, approach, and results for each project.
              </p>
            </div>
            <Link href="/case-studies" className="btn btn-outline shrink-0">
              Case studies
            </Link>
          </div>

          <div className="mt-24 md:mt-32">
            <InstagramReels />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}