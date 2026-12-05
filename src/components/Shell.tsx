"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { ecg, live, prefersReducedMotion } from "./store";

gsap.registerPlugin(ScrollTrigger);

const PRELOAD_D = (() => {
  const pts: string[] = [];
  for (let i = 0; i <= 600; i++) {
    const x = i / 600;
    const local = (x * 3) % 1;
    const y = 60 - ecg(local) * 46 * (x < 0.12 ? x / 0.12 : 1);
    pts.push(`${(x * 1200).toFixed(1)},${y.toFixed(1)}`);
  }
  return "M" + pts.join(" L");
})();

const PULSE_D = (() => {
  const pts: string[] = [];
  for (let i = 0; i <= 800; i++) {
    const x = i / 800;
    const spike = x > 0.42 && x < 0.58 ? ecg((x - 0.42) / 0.16) : 0;
    const spike2 = x > 0.62 && x < 0.7 ? ecg((x - 0.62) / 0.08) * 0.45 : 0;
    pts.push(`${(x * 1600).toFixed(1)},${(70 - (spike + spike2) * 58).toFixed(1)}`);
  }
  return "M" + pts.join(" L");
})();

declare global {
  interface Window {
    __lenis?: Lenis;
  }
}

/** Lenis smooth scroll driven by the GSAP ticker so ScrollTrigger and Lenis share one clock. */
export function SmoothScroll() {
  useEffect(() => {
    if (prefersReducedMotion()) return;
    const lenis = new Lenis({ lerp: 0.085, wheelMultiplier: 0.95 });
    window.__lenis = lenis;
    lenis.on("scroll", (l: Lenis) => {
      live.velocity = l.velocity;
      live.pageProgress = l.progress;
      ScrollTrigger.update();
    });
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest('a[href^="#"]') as HTMLAnchorElement | null;
      if (!a) return;
      const id = a.getAttribute("href")!;
      if (id.length < 2) return;
      e.preventDefault();
      lenis.scrollTo(id, { offset: 0, duration: 1.6 });
    };
    document.addEventListener("click", onClick);
    return () => {
      gsap.ticker.remove(tick);
      document.removeEventListener("click", onClick);
      lenis.destroy();
    };
  }, []);

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      live.mx = (e.clientX / window.innerWidth) * 2 - 1;
      live.my = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, []);
  return null;
}

/** Dot + ring cursor. Elements with data-cursor="LABEL" grow the ring and show the label. */
export function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState("");
  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    document.documentElement.classList.add("has-cursor");
    const xd = gsap.quickTo(dot.current, "x", { duration: 0.08 });
    const yd = gsap.quickTo(dot.current, "y", { duration: 0.08 });
    const xr = gsap.quickTo(ring.current, "x", { duration: 0.45, ease: "power3" });
    const yr = gsap.quickTo(ring.current, "y", { duration: 0.45, ease: "power3" });
    const move = (e: PointerEvent) => {
      xd(e.clientX); yd(e.clientY); xr(e.clientX); yr(e.clientY);
    };
    const over = (e: PointerEvent) => {
      const t = (e.target as HTMLElement).closest<HTMLElement>("[data-cursor], a, button");
      ring.current?.classList.toggle("is-hover", !!t);
      setLabel(t?.dataset.cursor ?? "");
    };
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerover", over, { passive: true });
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerover", over);
      document.documentElement.classList.remove("has-cursor");
    };
  }, []);
  return (
    <>
      <div ref={ring} className={`cursor-ring ${label ? "has-label" : ""}`} aria-hidden>
        <span>{label}</span>
      </div>
      <div ref={dot} className="cursor-dot" aria-hidden />
    </>
  );
}

/** ECG preloader: a trace writes itself across the screen while the BPM climbs to 72, then the screen parts. */
export function Preloader() {
  const root = useRef<HTMLDivElement>(null);
  const path = useRef<SVGPathElement>(null);
  const [bpm, setBpm] = useState(0);

  const d = PRELOAD_D;

  useEffect(() => {
    document.documentElement.classList.add("is-loading");
    // Returning visitors (same tab session) and deep links skip the long intro: content first.
    const seen = sessionStorage.getItem("gk_seen") === "1" || location.hash.length > 1;
    sessionStorage.setItem("gk_seen", "1");
    const reduce = prefersReducedMotion() || seen;
    const p = path.current!;
    const len = p.getTotalLength();
    const counter = { v: 0 };
    const tl = gsap.timeline({
      defaults: { ease: "power2.inOut" },
      onComplete: () => {
        live.ready = true;
        document.documentElement.classList.remove("is-loading");
        window.dispatchEvent(new Event("gk:ready"));
        root.current?.remove();
      },
    });
    gsap.set(p, { strokeDasharray: len, strokeDashoffset: len });
    tl.to(p, { strokeDashoffset: 0, duration: reduce ? 0.2 : 2.1, ease: "none" }, 0)
      .to(counter, { v: 72, duration: reduce ? 0.2 : 2.1, ease: "power1.out", onUpdate: () => setBpm(Math.round(counter.v)) }, 0)
      .to(".pl-meta", { opacity: 0, duration: 0.3 }, ">")
      .to(p, { opacity: 0, duration: 0.25 }, "<")
      .to(".pl-half.top", { yPercent: -100, duration: reduce ? 0.2 : 1.05, ease: "expo.inOut" }, ">-0.05")
      .to(".pl-half.bottom", { yPercent: 100, duration: reduce ? 0.2 : 1.05, ease: "expo.inOut" }, "<")
      .add(() => window.dispatchEvent(new Event("gk:reveal")), "<0.35");
    return () => {
      tl.kill();
    };
  }, []);

  return (
    <div ref={root} className="preloader" aria-hidden>
      <div className="pl-half top" />
      <div className="pl-half bottom" />
      <svg className="pl-trace" viewBox="0 0 1200 120" preserveAspectRatio="none">
        <path ref={path} d={d} />
      </svg>
      <div className="pl-meta">
        <span>Graphikardia / calibrating pulse</span>
        <span className="pl-bpm">
          {String(bpm).padStart(3, "0")}
          <small>BPM</small>
        </span>
      </div>
    </div>
  );
}

/** A full-width ECG divider that writes itself as it scrolls through the viewport. */
export function PulseLine({ label, tone = "dark" }: { label?: string; tone?: "dark" | "light" }) {
  const ref = useRef<SVGPathElement>(null);
  const d = PULSE_D;
  useEffect(() => {
    const p = ref.current!;
    const len = p.getTotalLength();
    gsap.set(p, { strokeDasharray: len, strokeDashoffset: len });
    const st = gsap.to(p, {
      strokeDashoffset: 0,
      ease: "none",
      scrollTrigger: { trigger: p, start: "top 92%", end: "top 30%", scrub: 0.6 },
    });
    return () => {
      st.scrollTrigger?.kill();
      st.kill();
    };
  }, []);
  return (
    <div className={`pulse-line ${tone}`}>
      {label && <span className="pulse-label">{label}</span>}
      <svg viewBox="0 0 1600 120" preserveAspectRatio="none" aria-hidden>
        <path ref={ref} d={d} />
      </svg>
    </div>
  );
}
