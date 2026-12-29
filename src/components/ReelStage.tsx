"use client";
import { useEffect, useRef, useState } from "react";
import type { Reel } from "./Videos";

/** One large player with the list of reels beside it. Reels come from /admin → Videos and have no sound. */
export function ReelStage({ reels, children }: { reels: Reel[]; children: React.ReactNode }) {
  const [i, setI] = useState(0);
  const [playing, setPlaying] = useState(false);
  const video = useRef<HTMLVideoElement>(null);
  const picked = useRef(false);
  useEffect(() => {
    if (!picked.current && matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    video.current?.play().catch(() => {});
  }, [i]);
  const r = reels[i];
  if (!r) return <div className="stage-r">{children}</div>;
  const toggle = () => { const v = video.current!; if (v.paused) v.play().catch(() => {}); else v.pause(); };
  return (
    <div className="stage-r">
      <div className="sr-t">{children}</div>
      <button type="button" className="sr-v" onClick={toggle} aria-label={`${playing ? "Pause" : "Play"} ${r.title}`}>
        <video key={r.id} ref={video} src={r.src} poster={r.poster || undefined} muted loop playsInline preload="metadata" onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} />
        <span className="pp"><svg viewBox="0 0 24 24" aria-hidden><path d={playing ? "M6 4h4v16H6zM14 4h4v16h-4z" : "M7 4l14 8-14 8z"} /></svg></span>
      </button>
      <ul className="sr-l">
        {reels.map((x, n) => (
          <li key={x.id}>
            <button type="button" aria-pressed={n === i} onClick={() => { if (n === i) return toggle(); picked.current = true; setPlaying(false); setI(n); }}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              {x.poster && <img src={x.poster} alt="" loading="lazy" />}
              <span><b>{x.title}</b>{x.tag}</span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
