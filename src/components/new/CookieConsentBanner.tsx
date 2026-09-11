"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export function CookieConsentBanner() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const acknowledged = localStorage.getItem("graphikardia-cookie-acknowledged");
    if (!acknowledged) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setIsVisible(true);
    }
  }, []);

  const handleAcknowledge = () => {
    localStorage.setItem("graphikardia-cookie-acknowledged", "true");
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div
      role="region"
      aria-label="Cookie notice"
      className="fixed bottom-0 left-0 z-50 flex w-full flex-col items-center justify-between gap-4 border-t border-line bg-surface p-4 text-sm font-sans text-muted sm:flex-row"
    >
      <div className="max-w-4xl leading-relaxed tracking-wide">
        This site does not use advertising or analytics cookies and does not track visitors. We only
        remember your preference in your browser. See our{" "}
        <Link href="/cookies" className="text-fg underline underline-offset-2 outline-none">
          Cookie Policy
        </Link>{" "}
        for details.
      </div>
      <button
        onClick={handleAcknowledge}
        className="flex-1 cursor-pointer bg-fg px-6 py-2.5 font-medium text-bg transition-colors hover:opacity-90 sm:flex-none"
        aria-label="Acknowledge the cookie notice"
      >
        Got it
      </button>
    </div>
  );
}