"use client";
import { useEffect } from "react";
import Lenis from "lenis";

/** Gliding mouse-wheel scroll, as on the old site. Off for people who ask for less motion. */
export function SmoothScroll() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ lerp: 0.085, wheelMultiplier: 0.95, autoRaf: true, anchors: true });
    return () => lenis.destroy();
  }, []);
  return null;
}
