import type { GraphikardiaContent } from "@/data/content";

export function Projects({ list }: { list: GraphikardiaContent["caseStudies"] }) {
  return (
    <div className="projects">
      {list.map((c) => (
        <a key={c.slug} href={`/work/${c.slug}`} className="project">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <div className="shot"><img src={c.img} alt={`${c.client} website`} loading="lazy" /></div>
          <h3>{c.client}</h3><p>{c.summary}</p>
        </a>
      ))}
    </div>
  );
}
