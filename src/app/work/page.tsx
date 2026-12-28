import type { Metadata } from "next";
import { loadSite } from "@/lib/site";
import { CallToAction, Ld, PageShell, breadcrumbLd } from "@/components/Page";
import { Projects } from "@/components/Projects";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Websites we built in Bangalore", description: "Websites for doctors, colleges and shops, built by Graphikardia in Bangalore.", alternates: { canonical: "/work" } };

export default function Work() {
  const { content: c } = loadSite();
  const crumbs: [string, string][] = [["Work", "/work"]];
  return (
    <PageShell crumbs={crumbs}>
      <Ld data={{ "@context": "https://schema.org", ...breadcrumbLd(crumbs) }} />
      <h1>Sites we built</h1>
      <p className="lede">Real client work for doctors, colleges and a saree studio in Bangalore.</p>
      <Projects deck list={c.caseStudies} />
      <CallToAction />
    </PageShell>
  );
}
