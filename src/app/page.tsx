import { Cursor, Preloader, PulseLine, SmoothScroll } from "@/components/Shell";
import { Hero, Manifesto, Nav } from "@/components/Hero";
import Vitals from "@/components/Vitals";
import Cases from "@/components/Cases";
import Ward from "@/components/Ward";
import { Contact, Faq, Founder, Protocol, Reviews } from "@/components/Closing";
import { SiteData } from "@/components/SiteData";
import { loadSite } from "@/lib/site";
import { orgGraph } from "@/lib/seo";

export const dynamic = "force-dynamic";

export default function Home() {
  const data = loadSite();
  return (
    <SiteData value={data}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgGraph(data.content)).replace(/</g, "\\u003c") }} />
      <Preloader />
      <SmoothScroll />
      <Cursor />
      <div className="grain" aria-hidden />
      <Nav />
      <main>
        <Hero />
        <Manifesto />
        <PulseLine label="Lead II · 25 mm/s" />
        <Vitals />
        <Cases />
        <Ward />
        <PulseLine label="Rhythm: sinus · regular" />
        <Protocol />
        <Founder />
        <Reviews />
        <Faq />
        <Contact />
      </main>
    </SiteData>
  );
}
