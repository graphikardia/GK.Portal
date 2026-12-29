import type { Metadata } from "next";
import { loadSite } from "@/lib/site";
import { CallToAction, Ld, PageShell, breadcrumbLd } from "@/components/Page";
import { ReelStage } from "@/components/ReelStage";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Doctor and hospital reels we made", description: "Short videos and reels for doctors, hospitals and brands, scripted and edited by Graphikardia.", alternates: { canonical: "/videos" } };

export default function VideosPage() {
  const { content: c, reels } = loadSite();
  const crumbs: [string, string][] = [["Videos", "/videos"]];
  return (
    <PageShell crumbs={crumbs}>
      <Ld data={{ "@context": "https://schema.org", ...breadcrumbLd(crumbs) }} />
      <ReelStage reels={reels}>
        <h1>Videos we made</h1>
        <p className="lede">{c.ward.lede}</p>
        <a className="btn line" href={c.studio.instagram}>See more on Instagram</a>
      </ReelStage>
      <section className="made">
        <h2>How a reel gets made</h2>
        <ol>
          <li><h3>We write the script</h3><p>One question a patient asks, answered in plain words.</p></li>
          <li><h3>We direct the shoot</h3><p>We guide the doctor through each line, so nobody has to memorise anything.</p></li>
          <li><h3>We edit and caption</h3><p>Captions on screen, so it works with the sound off.</p></li>
        </ol>
        <p className="p-mid">Doctors have rules on what they can post. <a href="/notes/can-doctors-advertise-in-india">Read the 2026 NMC rules</a> or see <a href="/services/social-media-and-reels">what our social media service includes</a>.</p>
      </section>
      <CallToAction title="Need reels for your practice?" imgs={reels.slice(0, 2).map((r) => r.poster)} />
    </PageShell>
  );
}
