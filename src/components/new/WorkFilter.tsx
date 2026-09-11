"use client";

import { useState } from "react";
import Image from "next/image";

interface Project {
  name: string;
  category: string;
  filter: string;
  url: string;
  brief: string;
  image?: string;
}

const projects: Project[] = [
  {
    name: "Dr. Darshana Reddy",
    category: "Healthcare",
    filter: "Healthcare",
    url: "https://drdarshanareddy.com",
    brief: "A medical website with appointment booking and local search optimization for a Bangalore physician.",
    image: "/work/drdarshanareddy.jpg",
  },
  {
    name: "Vruksho Health Care",
    category: "Healthcare",
    filter: "Healthcare",
    url: "https://vruksho-vercel.vercel.app/",
    brief: "A multi-specialty clinic site for Vruksho Health Care, Byrathi — orthopedics, maternal health, and diabetology, with doctor profiles and appointment booking.",
    image: "/work/vruksho.jpg",
  },
  {
    name: "KGI Admissions",
    category: "Education",
    filter: "Education",
    url: "https://kims-git-main-graphikardias-projects.vercel.app/",
    brief: "An admissions portal for Koshys Group of Institutions with a lead-generation inquiry flow.",
    image: "/work/kgi-admissions.jpg",
  },
  {
    name: "KGA Admissions",
    category: "Education",
    filter: "Education",
    url: "https://landingpage-3ykf.vercel.app/",
    brief: "An admissions platform for Koshys Global Academia with CRM-integrated inquiries.",
    image: "/work/kga.jpg",
  },
  {
    name: "Namma Bengaluru Trekkers",
    category: "Travel & Adventure",
    filter: "Travel & Adventure",
    url: "https://nbtrekkers.vercel.app/",
    brief: "A trekking brand site for Namma Bengaluru Trekkers — upcoming expeditions, a trail library, testimonials, and booking.",
    image: "/work/nbtrekkers.jpg",
  },
  {
    name: "Gokula Portfolio",
    category: "Portfolio",
    filter: "Portfolio",
    url: "https://gokula.graphikardia.com",
    brief: "A personal portfolio with case studies and search optimization.",
    image: "/work/gokula.jpg",
  },
  {
    name: "Graphikardia Agency",
    category: "Agency",
    filter: "Agency",
    url: "https://graphikardia.com",
    brief: "This site — the studio's own, engineered for speed and measurable results.",
    image: "/work/graphikardia.jpg",
  },
];

const filters = [
  "All",
  "Healthcare",
  "Education",
  "Travel & Adventure",
  "Portfolio",
  "Agency",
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

export default function WorkFilter() {
  const [active, setActive] = useState("All");
  const visible =
    active === "All" ? projects : projects.filter((p) => p.filter === active);

  return (
    <>
      <div
        role="group"
        aria-label="Filter projects by category"
        className="mb-12 flex flex-wrap items-center gap-3"
      >
        <span className="label mr-2">Filter:</span>
        {filters.map((filter) => {
          const isActive = filter === active;
          return (
            <button
              key={filter}
              type="button"
              onClick={() => setActive(filter)}
              aria-pressed={isActive}
              className={`cursor-pointer rounded-full border px-5 py-2.5 font-sans text-sm font-medium transition-colors outline-none ${
                isActive
                  ? "border-accent bg-accent text-bg"
                  : "border-line-strong text-fg hover:border-accent hover:text-accent-fg"
              }`}
            >
              {filter}
              <span className="sr-only">
                {isActive ? " (selected)" : ""}
              </span>
            </button>
          );
        })}
      </div>

      <ul className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
        {visible.map((project, i) => (
          <li key={project.url}>
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group block h-full outline-none"
            >
              <div className="glass card-premium flex h-full flex-col overflow-hidden rounded-3xl">
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-surface">
                  {project.image ? (
                    <Image
                      src={project.image}
                      alt={`Screenshot of the ${project.name} website`}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div
                      className="flex h-full w-full items-center justify-center"
                      style={{
                        background:
                          "radial-gradient(circle at 30% 20%, color-mix(in srgb, var(--accent) 40%, var(--surface)), var(--surface) 75%)",
                      }}
                    >
                      <div className="mx-auto max-w-xs px-6 text-center font-serif text-2xl text-fg">
                        KGI Admissions
                        <span className="mt-3 block font-mono text-[10px] uppercase tracking-widest text-muted">
                          Private preview — screenshots locked
                        </span>
                      </div>
                    </div>
                  )}
                  <div className="absolute left-4 top-4">
                    <span className="rounded-full bg-bg/85 px-4 py-2 font-mono text-[10px] uppercase tracking-widest text-fg backdrop-blur-md">
                      {project.category}
                    </span>
                  </div>
                </div>
                <div className="flex flex-1 flex-col justify-between gap-4 p-6">
                  <div>
                    <h2 className="font-serif text-2xl text-fg">
                      <span className="mr-2 font-mono text-xs text-accent-fg">
                        0{i + 1}
                      </span>
                      {project.name}
                    </h2>
                    <p className="mt-2 font-sans text-sm leading-relaxed text-muted">
                      {project.brief}
                    </p>
                  </div>
                  <span className="link-accent inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-widest text-fg">
                    View live site
                    <ArrowUpRight />
                  </span>
                </div>
              </div>
            </a>
          </li>
        ))}
      </ul>

      {visible.length === 0 && (
        <p className="font-sans text-muted">No projects in this category yet.</p>
      )}
    </>
  );
}