import type { GraphikardiaContent } from "@/data/content";

type Note = GraphikardiaContent["notes"][number];

// Colour, topic and headline figure per note. Notes added in /admin use the neutral card. Update `fig` when a note's figure changes.
const LOOK: Record<string, { topic: string; bg: string; dark?: boolean; fig: string }> = {
  "website-maintenance-cost-in-india": { topic: "Prices", bg: "#f3e3b8", fig: "₹2,500 to ₹20,000 a month" },
  "can-doctors-advertise-in-india": { topic: "Rules", bg: "#111b36", dark: true, fig: "6 October 2026" },
  "clinic-website-cost-in-india": { topic: "Prices", bg: "var(--red)", fig: "From ₹35,000" },
  "what-a-clinic-website-needs": { topic: "Websites", bg: "#d9e4f5", fig: "7 things" },
  "google-business-profile-for-doctors": { topic: "Google", bg: "#cde5d5", fig: "6 steps" },
  "more-admission-enquiries-from-your-college-website": { topic: "Colleges", bg: "#8e1a33", dark: true, fig: "6 fixes" },
};
export const noteLook = (slug: string) => LOOK[slug] ?? { topic: "Notes", bg: "var(--wash)", fig: "" };
export const readTime = (n: Note) => `${Math.max(1, Math.round(n.body.reduce((t, b) => t + `${b.h} ${b.p}`.split(/\s+/).length, 0) / 200))} min read`;

export function NoteCards({ notes }: { notes: Note[] }) {
  return (
    <ul className="ncards">
      {notes.map((n) => {
        const l = noteLook(n.slug);
        return (
          <li key={n.slug}>
            <a href={`/notes/${n.slug}`} className={l.dark ? "dark" : undefined} style={{ background: l.bg }}>
              {l.fig && <span className="fig" aria-hidden>{l.fig}</span>}
              <h2>{n.title}</h2>
              <p>{n.summary}</p>
              <small>{l.topic} · {readTime(n)}</small>
            </a>
          </li>
        );
      })}
    </ul>
  );
}
