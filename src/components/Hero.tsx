"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { live } from "./store";
import { useSite } from "./SiteData";
import { ThemeToggle } from "./ThemeToggle";
import { usePathname } from "next/navigation";

gsap.registerPlugin(ScrollTrigger);
const HeartScene = dynamic(() => import("./HeartScene"), { ssr: false });

/** Splits a string into masked words for line-by-line reveals. */
export function Words({ text, className = "" }: { text: string; className?: string }) {
  return (
    <>
      {text.split(" ").map((w, i) => (
        <span key={i}>
          <span className={`w ${className}`}>
            <span className="wi">{w}</span>
          </span>{" "}
        </span>
      ))}
    </>
  );
}

function useISTClock() {
  const [t, setT] = useState("");
  useEffect(() => {
    const f = () =>
      setT(new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: "Asia/Kolkata" }).format(new Date()));
    f();
    const id = setInterval(f, 15000);
    return () => clearInterval(id);
  }, []);
  return t;
}

export function Nav() {
  const time = useISTClock();
  const [open, setOpen] = useState(false);
  const [light, setLight] = useState(false);
  useEffect(() => {
    const st = ScrollTrigger.create({
      trigger: "#cases",
      start: "top 40px",
      end: "bottom 40px",
      onToggle: (self) => setLight(self.isActive),
    });
    return () => st.kill();
  }, []);
  const home = usePathname() === "/";
  const pre = home ? "" : "/";
  const links = [
    ["Services", `${pre}#vitals`],
    ["Case files", `${pre}#cases`],
    ["Reels", `${pre}#ward`],
    ["FAQ", `${pre}#faq`],
  ];
  return (
    <header className={`nav ${open ? "is-open" : ""} ${light ? "on-light" : ""}`}>
      <a href="#top" className="nav-mark" data-cursor="TOP" aria-label="Graphikardia home">
        <span className="nav-heart" aria-hidden />
        graphikardia
      </a>
      <div className="nav-meta mono">
        <span>BLR {time} IST</span>
        <span className="sep">/</span>
        <span>Taking new patients for 2027</span>
      </div>
      <nav className="nav-links" onClick={() => setOpen(false)}>
        {links.map(([l, h]) => (
          <a key={h} href={h} className="roll">
            <span data-t={l}>{l}</span>
          </a>
        ))}
        <a href={`${pre}#contact`} className="nav-cta" data-cursor="BOOK">
          Book a check-up
        </a>
      </nav>
      <ThemeToggle />
      <button className="nav-burger" aria-label="Menu" aria-expanded={open} onClick={() => setOpen((v) => !v)}>
        <i /> <i />
      </button>
    </header>
  );
}

export function Hero() {
  const { content } = useSite();
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.set(".hero .wi", { yPercent: 115 });
      gsap.set(".hero-fade", { opacity: 0, y: 18 });
      const reveal = () => {
        gsap.to(".hero .wi", { yPercent: 0, duration: 1.4, ease: "expo.out", stagger: 0.06 });
        gsap.to(".hero-fade", { opacity: 1, y: 0, duration: 1.1, ease: "power3.out", stagger: 0.08, delay: 0.5 });
      };
      if (live.ready) reveal();
      else window.addEventListener("gk:reveal", reveal, { once: true });

      ScrollTrigger.create({
        trigger: ref.current,
        start: "top top",
        end: "bottom top",
        scrub: true,
        onUpdate: (s) => (live.heroProgress = s.progress),
      });
      gsap.to(".hero-title", {
        yPercent: -28,
        opacity: 0.15,
        ease: "none",
        scrollTrigger: { trigger: ref.current, start: "top top", end: "bottom top", scrub: true },
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={ref} className="hero" id="top">
      <div className="hero-canvas">
        <HeartScene />
      </div>
      <div className="hero-inner">
        <p className="hero-kicker mono hero-fade">
          {content.hero.kicker}
        </p>
        <h1 className="hero-title">
          <span className="line"><Words text="Brands" /></span>
          <span className="line indent"><Words text="with a" /> <em className="w"><span className="wi">pulse.</span></em></span>
        </h1>
        <div className="hero-foot">
          <p className="hero-lede hero-fade">
            {content.hero.lede}
          </p>
          <div className="hero-monitor hero-fade mono" aria-hidden>
            <span className="beat-dot" /> HR 072 · SpO₂ 99 · <span className="blink">LIVE</span>
          </div>
          <a href="#manifesto" className="hero-scroll hero-fade mono" data-cursor="SCROLL">
            Scroll to take the reading <span>↓</span>
          </a>
        </div>
      </div>
    </section>
  );
}

export function Manifesto() {
  const { content } = useSite();
  const manifesto = content.manifesto;
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".mf-text .wi",
        { opacity: 0.12 },
        {
          opacity: 1,
          stagger: 0.05,
          ease: "none",
          scrollTrigger: { trigger: ".mf-text", start: "top 78%", end: "bottom 45%", scrub: 0.5 },
        }
      );
      gsap.fromTo(".mf-flat", { scaleX: 0 }, {
        scaleX: 1, ease: "none",
        scrollTrigger: { trigger: ".mf-text", start: "top 60%", end: "top 30%", scrub: true },
      });
    }, ref);
    return () => ctx.revert();
  }, []);
  const words = manifesto.split(" ");
  return (
    <section ref={ref} className="manifesto" id="manifesto">
      <p className="eyebrow mono">
        <span>§ 01</span> Diagnosis
      </p>
      <p className="mf-text">
        {words.map((w, i) => {
          const cls = w.startsWith("flatline") ? "is-flat" : w === "signal" ? "is-signal" : "";
          return (
            <span key={i}>
              <span className={`w ${cls}`}>
                <span className="wi">
                  {w}
                  {cls === "is-flat" && <span className="mf-flat" aria-hidden />}
                </span>
              </span>{" "}
            </span>
          );
        })}
      </p>
    </section>
  );
}
