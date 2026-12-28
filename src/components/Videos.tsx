"use client";
import { useEffect, useRef, useState } from "react";

export type Reel = { id: number; src: string; poster: string; title: string; tag: string };

/** Videos come from /admin → Videos. They play silently while on screen; a click pauses one or starts it again. */
export function Videos({ reels }: { reels: Reel[] }) {
  const root = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState<number[]>([]);
  const stopped = useRef(new Set<Element>());
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver((es) => es.forEach(({ target, isIntersecting }) => {
      const v = target as HTMLVideoElement;
      if (!isIntersecting) v.pause();
      else if (!stopped.current.has(v)) v.play().catch(() => {});
    }), { threshold: 0.5 });
    root.current?.querySelectorAll("video").forEach((v) => io.observe(v));
    return () => io.disconnect();
  }, [reels]);
  const toggle = (v: HTMLVideoElement) => {
    if (v.paused) { stopped.current.delete(v); v.play().catch(() => {}); }
    else { stopped.current.add(v); v.pause(); }
  };
  return (
    <div className="vgrid" ref={root}>
      {reels.map((r) => (
        <button key={r.id} type="button" className="v" aria-label={`${on.includes(r.id) ? "Pause" : "Play"} ${r.title}`} onClick={(e) => toggle(e.currentTarget.querySelector("video")!)}>
          <div className="f">
            <video src={r.src} poster={r.poster || undefined} muted loop playsInline preload={r.poster ? "none" : "metadata"} onPlay={() => setOn((c) => [...c.filter((x) => x !== r.id), r.id])} onPause={() => setOn((c) => c.filter((x) => x !== r.id))} />
            <div className="pp"><svg viewBox="0 0 24 24" aria-hidden><path d={on.includes(r.id) ? "M6 4h4v16H6zM14 4h4v16h-4z" : "M7 4l14 8-14 8z"} /></svg></div>
          </div>
          <b>{r.title}</b><span>{r.tag}</span>
        </button>
      ))}
    </div>
  );
}
