import type { Metadata } from "next";
import { loadSite } from "@/lib/site";
import { CallToAction, Ld, PageShell, breadcrumbLd } from "@/components/Page";
import { ServiceTiles } from "@/components/ServiceTiles";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Websites, AI agents, SEO and reels in Bangalore", description: "Websites, AI agents, SEO, ads, branding and reels for clinics, colleges and local businesses.", alternates: { canonical: "/services" } };

export default function Services() {
  const { reels } = loadSite();
  const crumbs: [string, string][] = [["Services", "/services"]];
  return (
    <PageShell crumbs={crumbs}>
      <Ld data={{ "@context": "https://schema.org", ...breadcrumbLd(crumbs) }} />
      <h1>What we run for you</h1>
      <p className="lede">Take one service or let us run all of it. Each has its own page with what is included.</p>
      <ServiceTiles reels={reels} />
      <CallToAction />
    </PageShell>
  );
}
