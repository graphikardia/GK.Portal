"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useSite } from "./SiteData";
import ContactForm from "./ContactForm";
import { ecg } from "./store";

gsap.registerPlugin(ScrollTrigger);

export function Protocol() {
  const { protocol } = useSite().content;
  const root = useRef<HTMLElement>(null);
  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(min-width: 900px) and (prefers-reduced-motion: no-preference)", () => {
      const steps = gsap.utils.toArray<HTMLElement>(".pr-step");
      const ring = document.querySelector<SVGCircleElement>(".pr-ring-fg")!;
      const len = 2 * Math.PI * 140;
      gsap.set(ring, { strokeDasharray: len, strokeDashoffset: len });
      gsap.set(steps, { opacity: 0, y: 40 });
      gsap.set(steps[0], { opacity: 1, y: 0 });
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: root.current,
          start: "top top",
          end: () => `+=${window.innerHeight * 2.6}`,
          pin: true,
          scrub: 0.7,
        },
      });
      tl.to(ring, { strokeDashoffset: 0, ease: "none", duration: steps.length }, 0);
      steps.forEach((s, i) => {
        if (i === 0) return;
        tl.to(steps[i - 1], { opacity: 0, y: -40, duration: 0.35 }, i - 0.2)
          .to(s, { opacity: 1, y: 0, duration: 0.35 }, i - 0.05)
          .call(() => {}, [], i);
      });
      tl.eventCallback("onUpdate", () => {
        const idx = Math.min(steps.length - 1, Math.floor(tl.progress() * steps.length * 0.999));
        const n = document.querySelector(".pr-dial-n");
        const k = document.querySelector(".pr-dial-k");
        if (n) n.textContent = String(idx + 1).padStart(2, "0");
        if (k) k.textContent = protocol[idx].k;
      });
    });
    return () => mm.revert();
  }, []);
  return (
    <section ref={root} className="protocol" id="protocol">
      <div className="pr-left">
        <p className="eyebrow mono"><span>§ 05</span> Protocol</p>
        <div className="pr-dial" aria-hidden>
          <svg viewBox="0 0 320 320">
            <circle className="pr-ring-bg" cx="160" cy="160" r="140" />
            <circle className="pr-ring-fg" cx="160" cy="160" r="140" />
          </svg>
          <div className="pr-dial-core">
            <span className="pr-dial-n">01</span>
            <span className="pr-dial-k mono">{protocol[0].k}</span>
          </div>
        </div>
      </div>
      <ol className="pr-steps">
        {protocol.map((p, i) => (
          <li className="pr-step" key={p.k}>
            <span className="mono">Step {String(i + 1).padStart(2, "0")}</span>
            <h3>{p.k}</h3>
            <p>{p.v}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function Founder() {
  const { founder, studio } = useSite().content;
  const root = useRef<HTMLElement>(null);
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(".fd-photo img", { scale: 1.25, yPercent: -6 }, {
        scale: 1, yPercent: 6, ease: "none",
        scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true },
      });
      gsap.fromTo(".fd-photo", { clipPath: "inset(18% 18% 18% 18% round 4px)" }, {
        clipPath: "inset(0% 0% 0% 0% round 4px)", ease: "power2.out",
        scrollTrigger: { trigger: root.current, start: "top 85%", end: "top 25%", scrub: true },
      });
    }, root);
    return () => ctx.revert();
  }, []);
  return (
    <section ref={root} className="founder">
      <div className="fd-photo">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={founder.photo || "/founder.jpg"} alt={`${founder.name}, ${founder.title} of Graphikardia`} loading="lazy" />
      </div>
      <div className="fd-copy">
        <p className="eyebrow mono"><span>§ 06</span> Attending</p>
        <h2 className="h2">
          The hand on <em>the pulse.</em>
        </h2>
        {founder.paragraphs.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
        <ul className="fd-facts mono">
          {founder.facts.map((f) => (
            <li key={f}>{f}</li>
          ))}
        </ul>
        <a className="fd-link" href={studio.founderSite} target="_blank" rel="noopener noreferrer" data-cursor="MEET">
          Meet GK ↗
        </a>
      </div>
    </section>
  );
}

/** Footer trace: flat until the pointer moves, then every movement writes a heartbeat. */
function CursorECG() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current!;
    const ctx = c.getContext("2d")!;
    const N = 260;
    const buf = new Float32Array(N);
    let energy = 0;
    let phase = 0;
    let lastX = 0;
    let raf = 0;
    let visible = false;
    const size = () => {
      c.width = c.clientWidth * devicePixelRatio;
      c.height = c.clientHeight * devicePixelRatio;
    };
    size();
    window.addEventListener("resize", size);
    const move = (e: PointerEvent) => {
      energy = Math.min(1.4, energy + Math.abs(e.clientX - lastX) / 220);
      lastX = e.clientX;
    };
    window.addEventListener("pointermove", move, { passive: true });
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) loop();
    });
    io.observe(c);
    function loop() {
      cancelAnimationFrame(raf);
      if (!visible) return;
      energy *= 0.985;
      phase = (phase + 0.018 + energy * 0.02) % 1;
      buf.copyWithin(0, 1);
      buf[N - 1] = ecg(phase) * Math.min(1, energy) + (Math.random() - 0.5) * 0.015;
      const { width: w, height: h } = c;
      ctx.clearRect(0, 0, w, h);
      ctx.beginPath();
      for (let i = 0; i < N; i++) {
        const x = (i / (N - 1)) * w;
        const y = h * 0.62 - buf[i] * h * 0.5;
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = "#ff3d22";
      ctx.lineWidth = 2 * devicePixelRatio;
      ctx.shadowColor = "rgba(255,61,34,.7)";
      ctx.shadowBlur = 14 * devicePixelRatio;
      ctx.stroke();
      raf = requestAnimationFrame(loop);
    }
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("resize", size);
      window.removeEventListener("pointermove", move);
    };
  }, []);
  return <canvas ref={ref} className="ft-ecg" aria-hidden />;
}

export function Contact() {
  const { contact, studio } = useSite().content;
  const root = useRef<HTMLElement>(null);
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(".ct-title .wi", { yPercent: 115 }, {
        yPercent: 0, stagger: 0.07, duration: 1.3, ease: "expo.out",
        scrollTrigger: { trigger: ".ct-title", start: "top 80%" },
      });
      // magnetic email
      const el = document.querySelector<HTMLElement>(".ct-mail");
      if (!el || window.matchMedia("(pointer: coarse)").matches) return;
      const xTo = gsap.quickTo(el, "x", { duration: 0.6, ease: "elastic.out(1, 0.4)" });
      const yTo = gsap.quickTo(el, "y", { duration: 0.6, ease: "elastic.out(1, 0.4)" });
      el.addEventListener("pointermove", (e) => {
        const r = el.getBoundingClientRect();
        xTo((e.clientX - r.left - r.width / 2) * 0.18);
        yTo((e.clientY - r.top - r.height / 2) * 0.3);
      });
      el.addEventListener("pointerleave", () => { xTo(0); yTo(0); });
    }, root);
    return () => ctx.revert();
  }, []);
  const year = 2026;
  return (
    <section ref={root} className="contact" id="contact">
      <p className="eyebrow mono"><span>§ 08</span> Admissions</p>
      <h2 className="ct-title">
        {contact.title.split(" ").map((w, i, a) => (
          <span key={i}>
            <span className="w"><span className="wi">{i === a.length - 1 ? <em>{w}</em> : w}</span></span>{" "}
          </span>
        ))}
      </h2>
      <div className="ct-grid">
        <div>
          <p className="ct-lede">{contact.lede}</p>
          <a className="ct-mail" href={`mailto:${studio.email}?subject=Check-up%20request`} data-cursor="WRITE">
            {studio.email}
          </a>
          <div className="ct-row mono">
            <a href={studio.instagram} target="_blank" rel="noopener noreferrer">Instagram ↗</a>
            <a href={studio.founderSite} target="_blank" rel="noopener noreferrer">Founder ↗</a>
          </div>
        </div>
        <ContactForm topics={contact.topics} cta="Book a free check-up" />
      </div>
      <footer className="footer">
        <CursorECG />
        <div className="ft-word" aria-hidden>graphikardia</div>
        <div className="ft-meta mono">
          <span>© {year} Graphikardia · Bangalore, India</span>
          <nav className="ft-links" aria-label="More">
            <a href="/work/dr-darshana-reddy">Case studies</a>
            <a href="/notes">Notes</a>
            <a href="/privacy">Privacy</a>
            <a href="/terms">Terms</a>
            <a href="/kn" hrefLang="kn">ಕನ್ನಡ</a>
            <a href="/hi" hrefLang="hi">हिन्दी</a>
          </nav>
          <a href="#top">Back to top ↑</a>
        </div>
      </footer>
    </section>
  );
}

/** Visible FAQ: the same answers are published as FAQPage structured data for search and AI answers. */
export function Faq() {
  const { faq } = useSite().content;
  return (
    <section className="faq" id="faq">
      <p className="eyebrow mono"><span>§ 07</span> Second opinion</p>
      <h2 className="h2">Questions people <em>ask us.</em></h2>
      <div className="faq-list">
        {faq.map((f, i) => (
          <details key={i} className="faq-item" open={i === 0}>
            <summary data-cursor="OPEN">
              <span className="mono">Q{String(i + 1).padStart(2, "0")}</span>
              <h3>{f.q}</h3>
              <i aria-hidden />
            </summary>
            <p>{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

/** Real client words only, shown with permission. Hidden until at least one is added in the admin. */
export function Reviews() {
  const list = useSite().content.testimonials.filter((t) => t.consent && t.quote.trim());
  if (!list.length) return null;
  return (
    <section className="reviews" id="reviews">
      <p className="eyebrow mono"><span>§ 06½</span> Patient notes</p>
      <div className="reviews-grid">
        {list.map((t) => (
          <figure key={t.name + t.quote.slice(0, 20)} className="review">
            <blockquote>“{t.quote}”</blockquote>
            <figcaption className="mono">{t.name}{t.role && ` · ${t.role}`}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
