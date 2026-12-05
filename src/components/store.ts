/* Tiny shared state between DOM (GSAP/Lenis) and the WebGL scene, read every frame. */
export const live = {
  heroProgress: 0, // 0..1 while scrolling out of the hero
  pageProgress: 0, // 0..1 across the whole page
  velocity: 0, // lenis velocity
  mx: 0, // pointer -1..1
  my: 0,
  ready: false,
};

export const BPM = 72;
export const BEAT_PERIOD = 60 / BPM;

/** "Lub-dub" envelope, 0..1. t in seconds. */
export function beat(t: number) {
  const p = (t % BEAT_PERIOD) / BEAT_PERIOD;
  const lub = Math.exp(-Math.pow((p - 0.04) * 22, 2));
  const dub = 0.55 * Math.exp(-Math.pow((p - 0.24) * 24, 2));
  return lub + dub;
}

/** One ECG cycle (P, QRS, T) sampled at x in 0..1, returns -1..1 (up is positive). */
export function ecg(x: number) {
  const g = (c: number, w: number, a: number) => a * Math.exp(-Math.pow((x - c) / w, 2));
  return g(0.18, 0.035, 0.12) + g(0.33, 0.008, -0.14) + g(0.36, 0.012, 1) + g(0.39, 0.01, -0.3) + g(0.6, 0.06, 0.22);
}

export const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
