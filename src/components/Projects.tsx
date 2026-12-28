import type { GraphikardiaContent } from "@/data/content";

/** `deck` stacks the projects on top of each other while scrolling. */
export function Projects({ list, deck }: { list: GraphikardiaContent["caseStudies"]; deck?: boolean }) {
  return (
    <div className={deck ? "projects deck" : "projects"}>
      {list.map((c) => (
        <a key={c.slug} href={`/work/${c.slug}`} className="project">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <div className="shot"><img src={c.img} alt={`${c.client} website`} loading="lazy" /></div>
          <div><h3>{c.client}</h3><p>{c.summary}</p></div>
        </a>
      ))}
    </div>
  );
}
