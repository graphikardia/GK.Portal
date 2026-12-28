import type { Metadata } from "next";
import { loadSite } from "@/lib/site";
import { CallToAction, Ld, PageShell, breadcrumbLd } from "@/components/Page";
import { Videos } from "@/components/Videos";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Doctor and hospital reels we made", description: "Short videos and reels for doctors, hospitals and brands, scripted and edited by Graphikardia.", alternates: { canonical: "/videos" } };

export default function VideosPage() {
  const { content: c, reels } = loadSite();
  const crumbs: [string, string][] = [["Videos", "/videos"]];
  return (
    <PageShell crumbs={crumbs}>
      <Ld data={{ "@context": "https://schema.org", ...breadcrumbLd(crumbs) }} />
      <h1>Videos we made</h1>
      <p className="lede">{c.ward.lede}</p>
      <Videos reels={reels} />
      <p><a className="btn line" href={c.studio.instagram}>See more on Instagram</a></p>
      <CallToAction title="Need reels for your practice?" />
    </PageShell>
  );
}
