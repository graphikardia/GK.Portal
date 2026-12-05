"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useSite } from "./SiteData";

gsap.registerPlugin(ScrollTrigger);

function Reel({ src, poster, tag, title }: { src: string; poster: string; tag: string; title: string }) {
  const v = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const el = v.current!;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) el.play().catch(() => {});
        else el.pause();
      },
      { rootMargin: "100px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <figure className="reel" data-cursor="PLAYING">
      <video ref={v} src={src} poster={poster || undefined} muted loop playsInline preload="none" aria-label={title} />
      <figcaption>
        <span className="mono">{tag}</span>
        <strong>{title}</strong>
      </figcaption>
    </figure>
  );
}

export default function Ward() {
  const root = useRef<HTMLElement>(null);
  const { reels, content } = useSite();
  const cols: (typeof reels)[] = [[], [], []];
  reels.forEach((r, i) => cols[i % 3].push(r));
  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const speeds = [-12, 10, -22];
      gsap.utils.toArray<HTMLElement>(".ward-col").forEach((c, i) => {
        gsap.fromTo(
          c,
          { yPercent: speeds[i] * -0.6 },
          { yPercent: speeds[i], ease: "none", scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true } }
        );
      });
      gsap.fromTo(".ward-title .wi", { yPercent: 110 }, {
        yPercent: 0, stagger: 0.08, duration: 1.2, ease: "expo.out",
        scrollTrigger: { trigger: ".ward-title", start: "top 80%" },
      });
    });
    return () => mm.revert();
  }, []);
  return (
    <section ref={root} className="ward" id="ward">
      <div className="ward-copy">
        <p className="eyebrow mono"><span>§ 04</span> The motion ward</p>
        <h2 className="h2 ward-title">
          {content.ward.title.split(" ").map((w, i) => (
            <span key={i}>
              <span className="w"><span className="wi">{i === 2 ? <em>{w}</em> : w}</span></span>{" "}
            </span>
          ))}
        </h2>
        <p className="ward-lede">
          {content.ward.lede}
        </p>
        <a className="ward-link mono" href={content.studio.instagram} target="_blank" rel="noopener noreferrer" data-cursor="FOLLOW">
          @graphikardia on Instagram ↗
        </a>
      </div>
      <div className="ward-grid">
        {cols.map((col, i) => (
          <div className="ward-col" key={i}>
            {col.map((r) => (
              <Reel key={r.id} {...r} />
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
