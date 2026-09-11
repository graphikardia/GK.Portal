"use client";

import { useEffect, useId, useRef, useState } from "react";

const MONTHS = ["Sep", "Oct", "Nov", "Dec", "Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug"];

const SERIES = [
  { key: "organic", label: "Organic visibility", values: [22, 26, 31, 38, 47, 55, 64, 70, 74, 79, 84, 88] },
  { key: "leads", label: "Qualified contacts", values: [12, 15, 20, 26, 34, 44, 52, 58, 63, 70, 76, 82] },
] as const;

const W = 640;
const H = 240;
const PAD_L = 12;
const PAD_R = 12;
const PAD_T = 20;
const PAD_B = 32;
const INNER_W = W - PAD_L - PAD_R;
const INNER_H = H - PAD_T - PAD_B;

function point(i: number, v: number) {
  return {
    x: PAD_L + (i / (MONTHS.length - 1)) * INNER_W,
    y: PAD_T + INNER_H - (v / 100) * INNER_H,
  };
}

export default function GrowthChart() {
  const uid = useId();
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [inView, setInView] = useState(false);
  const [active, setActive] = useState<number | null>(null);

  useEffect(() => {
    const node = containerRef.current;
    if (!node) return;
    if (typeof IntersectionObserver === "undefined") {
      const id = requestAnimationFrame(() => setInView(true));
      return () => cancelAnimationFrame(id);
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setInView(true);
            observer.disconnect();
          }
        });
      },
      { threshold: 0.35 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const linePath = (values: readonly number[]) =>
    values.map((v, i) => `${i === 0 ? "M" : "L"}${point(i, v).x},${point(i, v).y}`).join(" ");

  const areaPath = (values: readonly number[]) =>
    `${linePath(values)} L${point(MONTHS.length - 1, 0).x},${point(0, 0).y} L${point(0, 0).x},${point(0, 0).y} Z`;

  const activePoint = active !== null ? point(active, SERIES[0].values[active]) : null;
  const tooltipX = activePoint ? Math.max(PAD_L, Math.min(W - PAD_R - 96, activePoint.x - 48)) : 0;
  const tooltipY = (activePoint?.y ?? 0) - 58 < 2 ? 2 : (activePoint?.y ?? 0) - 58;

  return (
    <div ref={containerRef} className={`chart w-full${inView ? " is-visible" : ""}`}>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-6">
          {SERIES.map((s) => (
            <span key={s.key} className="flex items-center gap-2.5">
              <span
                className="size-2 rounded-full"
                style={{ background: `var(--color-${s.key === "organic" ? "accent" : "brass"})` }}
              />
              <span className="font-sans text-xs font-medium uppercase tracking-widest text-muted">
                {s.label}
              </span>
            </span>
          ))}
        </div>
      </div>

      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="block h-auto w-full"
        role="img"
        aria-label="Illustrative 12-month growth trend for search visibility and qualified contacts"
        onMouseLeave={() => setActive(null)}
      >
        <defs>
          <linearGradient id={`${uid}-org`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" style={{ stopColor: "var(--color-accent)", stopOpacity: 0.32 }} />
            <stop offset="100%" style={{ stopColor: "var(--color-accent)", stopOpacity: 0 }} />
          </linearGradient>
          <linearGradient id={`${uid}-lead`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" style={{ stopColor: "var(--color-brass)", stopOpacity: 0.3 }} />
            <stop offset="100%" style={{ stopColor: "var(--color-brass)", stopOpacity: 0 }} />
          </linearGradient>
        </defs>

        {[0, 50, 100].map((g) => {
          const gy = PAD_T + INNER_H - (g / 100) * INNER_H;
          return (
            <g key={g}>
              <line x1={PAD_L} x2={W - PAD_R} y1={gy} y2={gy} stroke="var(--color-line)" strokeWidth={1} />
              <text
                x={W - PAD_R - 2}
                y={gy + 3}
                textAnchor="end"
                fontSize={10}
                fill="var(--color-muted)"
                opacity={0.7}
              >
                {g}
              </text>
            </g>
          );
        })}

        <path d={areaPath(SERIES[1].values)} fill={`url(#${uid}-lead)`} className="chart-area" />
        <path d={areaPath(SERIES[0].values)} fill={`url(#${uid}-org)`} className="chart-area" />

        {SERIES.map((s, si) => (
          <path
            key={s.key}
            d={linePath(s.values)}
            fill="none"
            stroke={`var(--color-${si === 0 ? "accent" : "brass"})`}
            strokeWidth={2.25}
            strokeLinecap="round"
            strokeLinejoin="round"
            vectorEffect="non-scaling-stroke"
            className="chart-line"
            style={{ transitionDelay: `${si * 160}ms` }}
          />
        ))}

        {SERIES.map((s, si) =>
          s.values.map((v, i) => (
            <circle
              key={`${s.key}-${i}`}
              cx={point(i, v).x}
              cy={point(i, v).y}
              r={3.2}
              fill={`var(--color-${si === 0 ? "accent" : "brass"})`}
              className="chart-dot"
              style={{ transitionDelay: `${120 + i * 55 + si * 160}ms` }}
            />
          ))
        )}

        {MONTHS.map((m, i) => (
          <text
            key={m}
            x={point(i, SERIES[0].values[i]).x}
            y={H - 12}
            textAnchor="middle"
            fontSize={10}
            fill="var(--color-muted)"
            opacity={i % 2 === 1 ? 0 : 0.85}
          >
            {m}
          </text>
        ))}

        {MONTHS.map((_, i) => (
          <rect
            key={i}
            x={i === 0 ? PAD_L : point(i, SERIES[0].values[i]).x - INNER_W / MONTHS.length / 2}
            y={PAD_T - 6}
            width={INNER_W / MONTHS.length}
            height={INNER_H + 12}
            fill="transparent"
            className="cursor-pointer"
            onMouseEnter={() => setActive(i)}
            onFocus={() => setActive(i)}
            tabIndex={0}
            role="button"
            aria-label={`${MONTHS[i]} — organic ${SERIES[0].values[i]}, contacts ${SERIES[1].values[i]}`}
          />
        ))}

        {active !== null && activePoint && (
          <g aria-hidden="true">
            <line
              x1={activePoint.x}
              x2={activePoint.x}
              y1={PAD_T}
              y2={PAD_T + INNER_H}
              stroke="var(--color-line-strong)"
              strokeWidth={1}
              strokeDasharray="3 3"
            />
            <g transform={`translate(${tooltipX},${tooltipY})`}>
              <rect width={96} height={46} rx={10} fill="var(--color-surface)" stroke="var(--color-line)" />
              <text x={48} y={19} textAnchor="middle" fontSize={10} fontWeight={700} fill="var(--color-accent)">
                {MONTHS[active]}: {SERIES[0].values[active]}
              </text>
              <text x={48} y={35} textAnchor="middle" fontSize={10} fill="var(--color-muted)">
                contacts: {SERIES[1].values[active]}
              </text>
            </g>
          </g>
        )}
      </svg>

      <p className="mt-5 flex items-center gap-3 font-sans text-xs text-muted">
        <span className="dot-mark" aria-hidden="true" />
        Illustrative trend to show trajectory — real numbers vary by project and industry.
      </p>
    </div>
  );
}