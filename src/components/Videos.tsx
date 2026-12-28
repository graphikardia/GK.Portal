"use client";
import { useRef, useState } from "react";

export type Reel = { id: number; src: string; poster: string; title: string; tag: string };

/** Videos come from /admin → Videos. One plays at a time. */
export function Videos({ reels }: { reels: Reel[] }) {
  const root = useRef<HTMLDivElement>(null);
  const [on, setOn] = useState<number | null>(null);
  const toggle = (id: number, v: HTMLVideoElement) => {
    if (!v.paused) return v.pause();
    root.current?.querySelectorAll("video").forEach((o) => o !== v && o.pause());
    v.play().catch(() => setOn(null));
  };
  return (
    <div className="vgrid" ref={root}>
      {reels.map((r) => (
        <button key={r.id} type="button" className="v" aria-label={`${on === r.id ? "Pause" : "Play"} ${r.title}`} onClick={(e) => toggle(r.id, e.currentTarget.querySelector("video")!)}>
          <div className="f">
            <video src={r.src} poster={r.poster || undefined} muted loop playsInline preload={r.poster ? "none" : "metadata"} onPlay={() => setOn(r.id)} onPause={() => setOn((c) => (c === r.id ? null : c))} />
            <div className="pp"><svg viewBox="0 0 24 24" aria-hidden><path d={on === r.id ? "M6 4h4v16H6zM14 4h4v16h-4z" : "M7 4l14 8-14 8z"} /></svg></div>
          </div>
          <b>{r.title}</b><span>{r.tag}</span>
        </button>
      ))}
    </div>
  );
}
