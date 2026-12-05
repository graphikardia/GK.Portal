import { ImageResponse } from "next/og";

export const alt = "Graphikardia — Brands with a pulse. Web, SEO & growth studio in Bengaluru.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OG() {
  const pts: string[] = [];
  for (let i = 0; i <= 120; i++) {
    const x = i / 120;
    const g = (c: number, w: number, a: number) => a * Math.exp(-Math.pow((x - c) / w, 2));
    const y = g(0.5, 0.008, 1) + g(0.47, 0.01, -0.18) + g(0.53, 0.01, -0.3) + g(0.62, 0.03, 0.2) + g(0.4, 0.02, 0.1);
    pts.push(`${(x * 1200).toFixed(0)},${(470 - y * 150).toFixed(0)}`);
  }
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", background: "#0d0b0a", color: "#efe9df", display: "flex", flexDirection: "column", padding: 64, position: "relative" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 30 }}>
          <div style={{ width: 16, height: 16, borderRadius: 16, background: "#ff3d22" }} /> graphikardia
        </div>
        <div style={{ fontSize: 120, lineHeight: 0.9, marginTop: 60, letterSpacing: -4, display: "flex", flexWrap: "wrap" }}>
          Brands with a&nbsp;<span style={{ color: "#ff3d22", fontStyle: "italic" }}>pulse.</span>
        </div>
        <div style={{ fontSize: 28, color: "#8d847a", marginTop: 30 }}>Web · SEO · Performance marketing · AI · Reels — Bengaluru</div>
        <svg width="1200" height="630" style={{ position: "absolute", left: 0, top: 0 }}>
          <polyline points={pts.join(" ")} fill="none" stroke="#ff3d22" strokeWidth="4" />
        </svg>
      </div>
    ),
    size
  );
}
