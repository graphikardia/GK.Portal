import type { Metadata } from "next";
import { defaults } from "@/data/content";
import { getContent } from "@/lib/store";
import { PageShell } from "@/components/Page";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const d = getContent("graphikardia", defaults).privacy;
  return { title: d.title, description: d.intro.slice(0, 160), alternates: { canonical: "/privacy" } };
}

export default function Page() {
  const d = getContent("graphikardia", defaults).privacy;
  return (
    <PageShell crumbs={[[d.title, "/privacy"]]}>
      <article className="note legal">
        <p className="eyebrow mono"><span>Legal</span> Last updated {d.updated}</p>
        <h1 className="note-title">{d.title}</h1>
        <p className="svc-lede note-lede">{d.intro}</p>
        {d.sections.map((s, i) => (
          <section key={s.h}>
            <h2>{i + 1}. {s.h}</h2>
            {s.p.map((p) => <p key={p.slice(0, 40)}>{p}</p>)}
          </section>
        ))}
      </article>
    </PageShell>
  );
}
