"use client";

import { useEffect, useId, useState } from "react";
import Link from "next/link";
import { useTheme } from "@/components/new/theme";

const navLinks = [
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/work", label: "Work" },
  { href: "/case-studies", label: "Case Studies" },
];

function ThemeToggle() {
  const { theme, toggle } = useTheme();
  const isDark = theme === "dark";
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
      className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-header-line text-header-fg transition-colors outline-none hover:border-header-accent hover:text-header-accent-strong"
    >
      {isDark ? (
        <svg
          className="h-5 w-5"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="square"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
        </svg>
      ) : (
        <svg
          className="h-5 w-5"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="square"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
        </svg>
      )}
    </button>
  );
}

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuId = useId();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") setMenuOpen(false);
    }
    function onResize() {
      if (window.matchMedia("(min-width: 768px)").matches) setMenuOpen(false);
    }
    document.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", onResize);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", onResize);
    };
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-2 focus:top-2 focus:z-50 focus:bg-fg focus:px-4 focus:py-2 focus:text-sm focus:text-bg"
      >
        Skip to main content
      </a>
      <header
        className={`fixed inset-x-0 top-0 z-40 border-b border-header-line bg-header-bg transition-all duration-300 ${
          scrolled ? "shadow-header" : ""
        }`}
      >
        <div className="container-page flex h-20 items-center justify-between">
          <Link
            href="/"
            className="font-serif text-2xl font-black tracking-tighter text-header-accent outline-none"
          >
            Graphikardia<span className="text-header-accent-strong">.</span>
          </Link>

          <nav
            aria-label="Main Navigation"
            className="hidden items-center gap-8 text-sm font-medium tracking-wide text-header-muted md:flex"
          >
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href} className="link-header outline-none">
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <Link href="/contact" className="btn btn-primary hidden px-6 md:inline-flex">
              Contact us
            </Link>
            <div className="hidden md:block">
              <ThemeToggle />
            </div>
            <button
              type="button"
              className="inline-flex h-11 w-11 cursor-pointer items-center justify-center text-header-fg outline-none md:hidden"
              aria-expanded={menuOpen}
              aria-controls={menuId}
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              onClick={() => setMenuOpen((open) => !open)}
            >
              <svg
                className="h-6 w-6"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="square"
                aria-hidden="true"
              >
                {menuOpen ? (
                  <path d="M6 6l12 12M18 6L6 18" />
                ) : (
                  <path d="M4 7h16M4 12h16M4 17h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

<div
        id={menuId}
        hidden={!menuOpen}
        className="mx-4 mb-4 rounded-3xl border border-header-line bg-header-bg/95 backdrop-blur-md md:hidden"
      >
          <nav aria-label="Mobile Navigation" className="container-page flex flex-col py-6">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={closeMenu}
                className="link-header border-b border-header-line py-4 font-serif text-2xl text-header-fg outline-none"
              >
                {link.label}
              </Link>
            ))}
            <div className="mt-6 flex items-center gap-3">
              <Link href="/contact" onClick={closeMenu} className="btn btn-primary flex-1">
                Contact us
              </Link>
              <ThemeToggle />
            </div>
          </nav>
        </div>
      </header>
    </>
  );
}