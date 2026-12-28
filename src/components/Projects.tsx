import type { GraphikardiaContent } from "@/data/content";

// Each client's own colour. Projects added in /admin use the neutral card.
const LOOK: Record<string, { bg: string; dark?: boolean; desk?: string }> = {
  "dr-raksha-madhu": { bg: "#f6d9df", desk: "/work/raksha-d.webp" },
  "dr-darshana-reddy": { bg: "#17233f", dark: true, },
  "tashvi-house-of-sarees": { bg: "#e9c86f", desk: "/work/tashvi-d.webp" },
  "vruksho-health-care": { bg: "#f9a8a4", desk: "/work/vruksho-d.webp" },
  "koshys-admissions": { bg: "#a90f2b", dark: true },
};

/** Client sites on their own colours: the first one wide, the rest in pairs. */
export function Projects({ list }: { list: GraphikardiaContent["caseStudies"] }) {
  return (
    <div className="projects">
      {list.map((c) => {
        const l = LOOK[c.slug] ?? { bg: "var(--wash)" };
        return (
          <a key={c.slug} href={`/work/${c.slug}`} className={`project${l.dark ? " dark" : ""}`} style={{ background: l.bg }}>
            <div className="p-t"><h3>{c.client}</h3><p>{c.summary}</p><b>See the project</b></div>
            <div className="p-v">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className="desk" src={l.desk ?? c.img} alt={`${c.client} website`} loading="lazy" />
            </div>
          </a>
        );
      })}
    </div>
  );
}
