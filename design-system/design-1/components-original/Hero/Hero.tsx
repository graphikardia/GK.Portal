'use client';

import { useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { ThemeToggle } from '@/components/ThemeToggle';

const MARQUEE_ITEMS = [
  'SEO Services',
  'Performance Marketing',
  'Website Design',
  'AI Chatbots',
  'Social Media',
  'Brand Strategy',
];

function Marquee() {
  const items = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];
  return (
    <div className="relative overflow-hidden border-y border-[var(--border)] py-4 backdrop-blur-sm z-10">
      <div className="marquee-track">
        {items.map((item, i) => (
          <span
            key={i}
            className="inline-flex items-center gap-8 px-8 text-xs font-bold uppercase tracking-[0.3em] text-[var(--fg-muted)] whitespace-nowrap"
          >
            {item}
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />
          </span>
        ))}
      </div>
    </div>
  );
}

export function Hero() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true });

  const charVariants = {
    hidden: { y: '115%', opacity: 0 },
    visible: (i: number) => ({
      y: '0%',
      opacity: 1,
      transition: {
        delay: 0.1 + i * 0.04,
        duration: 0.9,
        ease: [0.76, 0, 0.24, 1] as [number, number, number, number],
      },
    }),
  };

  const lines = ['Strategic', 'Design.', 'Ruthless', 'Growth.'];

  return (
    <section
      ref={ref}
      className="relative w-full min-h-screen flex flex-col justify-between overflow-hidden bg-transparent"
    >
      {/* Top nav bar */}
      <nav className="flex items-center justify-between px-6 md:px-12 pt-8 pb-6 border-b border-[var(--border)] relative z-10 backdrop-blur-md">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="flex items-center gap-3"
        >
          <span
            className="text-xs font-bold uppercase tracking-[0.25em] text-[var(--fg)]"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            Graphikardia
          </span>
          <span className="text-xs text-[var(--fg-muted)] font-mono">™</span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="hidden md:flex items-center gap-10"
        >
          {['Work', 'About', 'Services'].map((item) => (
            <button
              key={item}
              className="text-xs font-medium uppercase tracking-[0.2em] text-[var(--fg-muted)] hover-line transition-colors duration-200 cursor-pointer"
            >
              {item}
            </button>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex items-center gap-6"
        >
          <ThemeToggle />
          <a
            href="mailto:graphikardia@gmail.com"
            className="text-[10px] font-bold uppercase tracking-[0.2em] bg-[var(--accent)] text-[var(--accent-fg)] px-5 py-2.5 rounded-full hover:bg-[var(--fg)] hover:text-[var(--bg)] transition-colors duration-300 cursor-pointer"
          >
            Let's Talk
          </a>
        </motion.div>
      </nav>

      {/* Hero Body */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 px-6 md:px-12 pt-16 pb-0 gap-0 relative z-10 pointer-events-none">
        {/* Left: Giant Typography */}
        <div className="lg:col-span-9 flex flex-col justify-end pb-16">
          <div className="mb-8">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="inline-flex items-center gap-3 mb-10 pointer-events-auto"
            >
              <span className="w-2 h-2 rounded-full bg-[var(--accent)] animate-pulse shadow-[0_0_10px_var(--accent)]" />
              <span className="text-xs uppercase tracking-[0.3em] text-[var(--fg-muted)] font-mono glass px-4 py-1.5 rounded-full">
                Bangalore, India · Est. 2023
              </span>
            </motion.div>

            <div className="overflow-hidden">
              {lines.map((line, li) => (
                <div key={li} className="clip-reveal">
                  <motion.h1
                    custom={li}
                    initial="hidden"
                    animate={isInView ? 'visible' : 'hidden'}
                    variants={charVariants}
                    className="block text-[14vw] sm:text-[12vw] lg:text-[9.5vw] leading-[0.88] font-black uppercase text-[var(--fg)] tracking-[-0.02em] mix-blend-difference"
                    style={{ fontFamily: 'var(--font-display, var(--font-outfit))' }}
                  >
                    {line}
                  </motion.h1>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Sidebar Info */}
        <div className="lg:col-span-3 flex flex-col justify-end pb-16 lg:border-l border-[var(--border)] lg:pl-10 pointer-events-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7, ease: [0.76, 0, 0.24, 1] as [number,number,number,number] }}
            className="flex flex-col gap-8 glass p-6 rounded-2xl"
          >
            <p className="text-sm leading-relaxed text-[var(--fg-muted)]" style={{ fontFamily: 'var(--font-body)' }}>
              A results-driven digital agency that transforms brands through strategic design, performance marketing, and cutting-edge digital solutions.
            </p>

            <div className="flex flex-col gap-4">
              <a
                href="mailto:graphikardia@gmail.com"
                className="group inline-flex items-center justify-between w-full border border-[var(--border)] bg-[var(--bg)] px-5 py-4 rounded-xl hover:border-[var(--accent)] transition-all duration-300 cursor-pointer"
              >
                <span className="text-xs font-bold uppercase tracking-[0.15em] text-[var(--fg)]">Start a Project</span>
                <ArrowUpRight size={14} className="text-[var(--fg)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[var(--accent)] transition-all duration-200" />
              </a>
              <a
                href="#work"
                className="text-xs font-medium uppercase tracking-[0.2em] text-[var(--fg-muted)] hover:text-[var(--fg)] transition-colors duration-200 text-center cursor-pointer hover-line w-fit mx-auto"
              >
                ↓ View Work
              </a>
            </div>

            {/* Stats row */}
            <div className="grid grid-cols-2 gap-px border border-[var(--border)] rounded-xl overflow-hidden shadow-2xl">
              {[
                { n: '50+', l: 'Projects' },
                { n: '5×', l: 'Avg. ROI' },
                { n: '30M+', l: 'Impressions' },
                { n: '95%', l: 'Satisfaction' },
              ].map(({ n, l }) => (
                <div key={l} className="flex flex-col gap-0 px-4 py-4 bg-[var(--bg)]">
                  <span className="text-xl font-black text-[var(--fg)]" style={{ fontFamily: 'var(--font-display)' }}>{n}</span>
                  <span className="text-[10px] uppercase tracking-[0.2em] text-[var(--fg-muted)]">{l}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      <Marquee />
    </section>
  );
}
