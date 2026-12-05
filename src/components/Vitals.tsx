"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { Vital } from "@/data/content";
import { useSite } from "./SiteData";
import { slugify } from "@/lib/seo";
import { ecg } from "./store";

gsap.registerPlugin(ScrollTrigger);

const waves: Record<Vital["wave"], (x: number, t: number) => number> = {
  sinus: (x, t) => ecg(((x * 2.2 + t * 0.55) % 1 + 1) % 1),
  steady: (x, t) => Math.sin((x * 6 + t) * Math.PI) * 0.35,
  climb: (x, t) => {
    const p = ((x + t * 0.12) % 1);
    return -0.7 + p * 1.3 + Math.sin(p * 40) * 0.05;
  },
  spike: (x, t) => {
    const p = ((x * 3 + t * 0.7) % 1);
    return p < 0.08 ? Math.sin((p / 0.08) * Math.PI) * 0.95 : Math.sin(p * 30) * 0.04;
  },
  square: (x, t) => (Math.sin((x * 5 + t * 0.8) * Math.PI * 2) > 0 ? 0.45 : -0.45),
  pulse: (x, t) => {
    const p = ((x * 4 + t * 0.9) % 1);
    return Math.exp(-Math.pow((p - 0.5) * 9, 2)) * 0.9 - 0.2;
  },
  noise: (x, t) =>
    Math.sin(x * 23 + t * 2.1) * 0.22 + Math.sin(x * 51 - t * 3.3) * 0.12 + Math.sin(x * 7 + t) * 0.25,
};

function Monitor({ v, i, total }: { v: Vital; i: number; total: number }) {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = canvas.current!;
    const ctx = c.getContext("2d")!;
    let raf = 0;
    let visible = false;
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) loop();
    });
    io.observe(c);
    const resize = () => {
      const r = c.getBoundingClientRect();
      c.width = r.width * devicePixelRatio;
      c.height = r.height * devicePixelRatio;
    };
    resize();
    window.addEventListener("resize", resize);
    const fn = waves[v.wave] ?? waves.sinus;
    const start = performance.now();
    // Colours follow the light/dark theme: read them from the page's CSS.
    const rgb = (hex: string) => {
      const h = hex.trim().replace("#", "");
      const n = parseInt(h.length === 3 ? h.replace(/./g, "$&$&") : h, 16);
      return `${(n >> 16) & 255},${(n >> 8) & 255},${n & 255}`;
    };
    let colors = { grid: "", bg: "" };
    const readColors = () => {
      const cs = getComputedStyle(document.documentElement);
      colors = { grid: rgb(cs.getPropertyValue("--bone") || "#efe9df"), bg: rgb(cs.getPropertyValue("--ink-2") || "#171311") };
    };
    readColors();
    window.addEventListener("themechange", readColors);
    function loop() {
      cancelAnimationFrame(raf);
      if (!visible) return;
      const t = (performance.now() - start) / 1000;
      const { width: w, height: h } = c;
      ctx.clearRect(0, 0, w, h);
      // grid
      ctx.strokeStyle = `rgba(${colors.grid},0.07)`;
      ctx.lineWidth = 1;
      for (let gx = 0; gx < w; gx += 24 * devicePixelRatio) {
        ctx.beginPath(); ctx.moveTo(gx, 0); ctx.lineTo(gx, h); ctx.stroke();
      }
      for (let gy = 0; gy < h; gy += 24 * devicePixelRatio) {
        ctx.beginPath(); ctx.moveTo(0, gy); ctx.lineTo(w, gy); ctx.stroke();
      }
      // trace with a sweeping write-head
      const head = (t * 0.28) % 1;
      ctx.lineWidth = 2 * devicePixelRatio;
      ctx.lineJoin = "round";
      for (let pass = 0; pass < 2; pass++) {
        ctx.beginPath();
        for (let px = 0; px <= w; px += 2) {
          const x = px / w;
          const y = h / 2 - fn(x, t) * h * 0.38;
          if (px === 0) ctx.moveTo(px, y);
          else ctx.lineTo(px, y);
        }
        ctx.strokeStyle = pass === 0 ? "rgba(255,61,34,0.25)" : "#ff3d22";
        ctx.lineWidth = (pass === 0 ? 7 : 2) * devicePixelRatio;
        ctx.stroke();
      }
      // erase band ahead of the head, like a real monitor
      const hx = head * w;
      const grad = ctx.createLinearGradient(hx, 0, hx + w * 0.08, 0);
      grad.addColorStop(0, `rgba(${colors.bg},1)`);
      grad.addColorStop(1, `rgba(${colors.bg},0)`);
      ctx.fillStyle = grad;
      ctx.fillRect(hx, 0, w * 0.08, h);
      ctx.fillStyle = "#ffd9cf";
      ctx.beginPath();
      ctx.arc(hx, h / 2 - fn(head, t) * h * 0.38, 3.5 * devicePixelRatio, 0, Math.PI * 2);
      ctx.fill();
      raf = requestAnimationFrame(loop);
    }
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("themechange", readColors);
      io.disconnect();
      window.removeEventListener("resize", resize);
    };
  }, [v.wave]);

  return (
    <article className="monitor" data-cursor="READ">
      <header className="monitor-bar mono">
        <span>CH {v.n}</span>
        <span>{v.reading}</span>
        <span className="live"><i /> LIVE</span>
      </header>
      <canvas ref={canvas} className="monitor-wave" aria-hidden />
      <h3 className="monitor-title">{v.title}</h3>
      <p className="monitor-lede">{v.lede}</p>
      <ul className="monitor-list">
        {v.includes.map((x) => (
          <li key={x}>{x}</li>
        ))}
      </ul>
      <footer className="monitor-foot mono">
        <span>{String(i + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}</span>
        <a href={`/services/${slugify(v.title)}`} className="monitor-more" data-cursor="DETAILS">Full details →</a>
      </footer>
    </article>
  );
}

export default function Vitals() {
  const { vitals } = useSite().content;
  const root = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(min-width: 900px) and (prefers-reduced-motion: no-preference)", () => {
      const el = track.current!;
      const dist = () => el.scrollWidth - window.innerWidth + 64;
      const tween = gsap.to(el, {
        x: () => -dist(),
        ease: "none",
        scrollTrigger: {
          trigger: root.current,
          start: "top top",
          end: () => `+=${dist()}`,
          pin: true,
          scrub: 0.8,
          invalidateOnRefresh: true,
          onUpdate: (s) => gsap.set(".vitals-progress i", { scaleX: s.progress }),
        },
      });
      // each monitor tilts in as it enters
      gsap.utils.toArray<HTMLElement>(".monitor").forEach((m) => {
        gsap.fromTo(
          m,
          { opacity: 0.25, y: 60, scale: 0.94 },
          {
            opacity: 1, y: 0, scale: 1, ease: "power2.out",
            scrollTrigger: { trigger: m, containerAnimation: tween, start: "left 95%", end: "left 55%", scrub: true },
          }
        );
      });
    });
    return () => mm.revert();
  }, []);

  return (
    <section ref={root} className="vitals" id="vitals">
      <div className="vitals-head">
        <p className="eyebrow mono"><span>§ 02</span> Vital signs</p>
        <h2 className="h2">
          Seven systems we <em>build,</em> monitor and keep healthy.
        </h2>
        <div className="vitals-progress" aria-hidden><i /></div>
      </div>
      <div ref={track} className="vitals-track">
        {vitals.map((v, i) => (
          <Monitor key={v.n + i} v={v} i={i} total={vitals.length} />
        ))}
        <a href="#contact" className="monitor monitor-cta" data-cursor="BOOK">
          <span className="mono">CH {String(vitals.length + 1).padStart(2, "0")} · YOU</span>
          <strong>Not sure which system needs attention?</strong>
          <span className="mono">Book a free check-up →</span>
        </a>
      </div>
    </section>
  );
}
