"use client";

export function AboutAccent() {
  return (
    <div
      className="relative mx-auto aspect-square w-full max-w-md select-none"
      aria-hidden="true"
    >
      {/* Glass sphere */}
      <div
        className="absolute left-1/2 top-1/2 size-[52%] -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          background:
            "radial-gradient(circle at 35% 30%, color-mix(in srgb, var(--accent) 50%, #ffffff), var(--accent) 72%)",
          boxShadow:
            "inset 0 1px 0 rgba(255,255,255,.35), 0 40px 80px -30px color-mix(in srgb, var(--accent) 50%, transparent)",
        }}
      />

      {/* Animated orbit rings */}
      <div className="orbit-ring absolute left-1/2 top-1/2 aspect-square w-[78%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-accent/30">
        <span className="orbit-dot absolute -top-1 left-1/2 size-2 rounded-full bg-accent" />
      </div>
      <div
        className="orbit-ring absolute left-1/2 top-1/2 aspect-square w-[105%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-brass/40"
        style={{ animationDuration: "22s", animationDirection: "reverse" }}
      >
        <span className="orbit-dot absolute -top-1 left-1/2 size-2 rounded-full bg-brass" />
      </div>

      {/* Lens accent */}
      <div className="absolute left-[8%] top-[14%] flex size-14 items-center justify-center rounded-full border border-brass/60">
        <div className="size-8 rounded-full border border-accent/50" />
      </div>
      <div className="absolute bottom-[16%] right-[10%] flex size-10 items-center justify-center rounded-full border border-accent/50">
        <div className="size-4 rounded-full border border-brass/60" />
      </div>

      {/* Data dots */}
      {[
        { top: "22%", left: "72%", delay: "0s" },
        { top: "68%", left: "20%", delay: "1.2s" },
        { top: "38%", left: "8%", delay: "2.1s" },
        { top: "80%", left: "62%", delay: "0.6s" },
      ].map((dot, i) => (
        <span
          key={i}
          className="pulse-dot absolute size-1.5 rounded-full bg-accent"
          style={{ top: dot.top, left: dot.left, animationDelay: dot.delay }}
        />
      ))}
    </div>
  );
}