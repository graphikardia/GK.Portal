"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useSite } from "./SiteData";

gsap.registerPlugin(ScrollTrigger);

export default function Cases() {
  const { cases, caseStudies } = useSite().content;
  const studyFor = (client: string) => caseStudies.find((s) => s.client.includes(client) || client.includes(s.client));
  const root = useRef<HTMLElement>(null);
  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(min-width: 900px) and (prefers-reduced-motion: no-preference)", () => {
      const files = gsap.utils.toArray<HTMLElement>(".file");
      // stack: first file on top
      files.forEach((f, i) => {
        gsap.set(f, { zIndex: files.length - i, y: i * 14, scale: 1 - i * 0.035, rotateX: 0, transformOrigin: "50% 0%" });
      });
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: root.current,
          start: "top top",
          end: () => `+=${window.innerHeight * (files.length - 0.4)}`,
          pin: ".cases-stage",
          scrub: 0.9,
          onUpdate: (s) => {
            const idx = Math.min(files.length - 1, Math.floor(s.progress * files.length * 0.999));
            const el = document.querySelector(".cases-count b");
            if (el) el.textContent = String(idx + 1).padStart(2, "0");
          },
        },
      });
      files.slice(0, -1).forEach((f, i) => {
        tl.to(f, { yPercent: -118, rotateX: 38, rotateZ: i % 2 ? 4 : -4, opacity: 0, duration: 1, ease: "power2.in" }, i);
        files.slice(i + 1).forEach((rest, j) => {
          tl.to(rest, { y: j * 14, scale: 1 - j * 0.035, duration: 1, ease: "power2.out" }, i);
        });
      });
      tl.to({}, { duration: 0.4 });
    });
    return () => mm.revert();
  }, []);

  return (
    <section ref={root} className="cases" id="cases">
      <div className="cases-stage">
        <div className="cases-head">
          <p className="eyebrow mono"><span>§ 03</span> Case files</p>
          <h2 className="h2">
            Charts from the <em>ward.</em>
          </h2>
          <p className="cases-note">
            Three client builds and two concept studies, labelled honestly. Scroll to turn the page.
          </p>
          <p className="cases-count mono" aria-hidden>
            <b>01</b> / {String(cases.length).padStart(2, "0")}
          </p>
        </div>
        <div className="files">
          {cases.map((c) => (
            <article className="file" key={c.id}>
              <div className="file-tab mono">
                CASE {c.id} <span className={c.status !== "Concept" ? "tag live" : "tag"}>{c.status}</span>
              </div>
              <div className="file-body">
                <a
                  className="file-shot"
                  href={c.url ?? (studyFor(c.client) ? `/work/${studyFor(c.client)!.slug}` : "#contact")}
                  target={c.url ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  data-cursor={c.url ? "VISIT" : studyFor(c.client) ? "READ" : c.status === "Concept" ? "CONCEPT" : "CONTACT"}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={c.img} alt={`${c.client} website`} loading="lazy" />
                </a>
                <div className="file-chart">
                  <p className="mono file-sector">{c.sector}</p>
                  <h3>{c.client}</h3>
                  <dl>
                    <dt className="mono">Presenting complaint</dt>
                    <dd>{c.brief}</dd>
                    <dt className="mono">Treatment</dt>
                    <dd>{c.treatment}</dd>
                  </dl>
                  <ul className="file-notes">
                    {c.notes.map((n) => (
                      <li key={n} className="mono">{n}</li>
                    ))}
                  </ul>
                  {studyFor(c.client) && (
                    <a className="file-link file-study" href={`/work/${studyFor(c.client)!.slug}`} data-cursor="READ">
                      Read the full case →
                    </a>
                  )}
                  {c.url && (
                    <a className="file-link" href={c.url} target="_blank" rel="noopener noreferrer" data-cursor="VISIT">
                      Open the live site ↗
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
