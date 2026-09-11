'use client';

import { motion } from 'framer-motion';

const highlights = [
  { n: '50+', label: 'Projects Delivered' },
  { n: '30M+', label: 'Impressions Generated' },
  { n: '5×', label: 'Average Client ROI' },
  { n: '2023', label: 'Founded in Bangalore' },
];

const pillars = [
  {
    num: '01',
    title: 'Results-Driven',
    body: 'Every strategy is focused on delivering measurable outcomes — leads, sales, and brand growth. We report on what matters.',
  },
  {
    num: '02',
    title: 'Creative + Data',
    body: 'We blend creativity with analytics to craft campaigns that capture attention and convert. Art meets science.',
  },
  {
    num: '03',
    title: 'Transparent',
    body: 'Regular updates, clear reporting, and open communication at every step. No surprises — only clarity.',
  },
  {
    num: '04',
    title: 'Deep Expertise',
    body: 'Healthcare, education, e-commerce, and B2B. We know the nuances of each vertical and how to win in them.',
  },
];

export function About() {
  return (
    <section id="about" className="w-full bg-[#0d0d0d] border-t border-[rgba(245,245,240,0.08)]">

      {/* ── Top band: Editorial intro ── */}
      <div className="px-6 md:px-12 py-28 grid grid-cols-1 lg:grid-cols-12 gap-16 max-w-[1600px] mx-auto w-full">
        <div className="lg:col-span-5 flex flex-col gap-6">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-[10px] font-mono uppercase tracking-[0.35em] text-[rgba(245,245,240,0.3)]"
          >
            About the Agency
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.7, ease: [0.76, 0, 0.24, 1] as [number,number,number,number] }}
            className="text-4xl md:text-6xl font-black uppercase tracking-[-0.02em] leading-none text-[#f5f5f0]"
            style={{ fontFamily: 'var(--font-display, var(--font-outfit))' }}
          >
            Who We Are
          </motion.h2>
        </div>

        <div className="lg:col-span-7 flex flex-col justify-end gap-8">
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.7 }}
            className="text-xl md:text-2xl leading-relaxed text-[rgba(245,245,240,0.65)] font-medium"
          >
            Graphikardia is a results-driven digital marketing agency based in Bangalore, India. We specialize in SEO, performance advertising, website design, social media marketing, and AI-powered chatbot solutions — all under one roof.
          </motion.p>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.7 }}
            className="text-base text-[rgba(245,245,240,0.4)] leading-relaxed"
          >
            Founded in 2023, we've helped businesses across India — from solo practitioners to multi-campus institutions — build powerful digital presences that actually drive revenue.
          </motion.p>
        </div>
      </div>

      {/* ── Stats Band ── */}
      <div className="border-t border-[rgba(245,245,240,0.08)] grid grid-cols-2 md:grid-cols-4 divide-x divide-y md:divide-y-0 divide-[rgba(245,245,240,0.08)]">
        {highlights.map(({ n, label }, i) => (
          <motion.div
            key={label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
            className="flex flex-col gap-2 px-8 md:px-12 py-10"
          >
            <span
              className="text-4xl md:text-5xl font-black text-[#f5f5f0] tracking-tight"
              style={{ fontFamily: 'var(--font-display, var(--font-outfit))' }}
            >
              {n}
            </span>
            <span className="text-xs uppercase tracking-[0.25em] text-[rgba(245,245,240,0.35)]">{label}</span>
          </motion.div>
        ))}
      </div>

      {/* ── Pillars ── */}
      <div className="border-t border-[rgba(245,245,240,0.08)] px-6 md:px-12 py-28 max-w-[1600px] mx-auto w-full">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-[10px] font-mono uppercase tracking-[0.35em] text-[rgba(245,245,240,0.3)] mb-16"
        >
          Why Choose Graphikardia
        </motion.p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-px border border-[rgba(245,245,240,0.08)]">
          {pillars.map(({ num, title, body }, i) => (
            <motion.div
              key={num}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              className="group flex flex-col gap-4 p-8 md:p-10 bg-[#0d0d0d] hover:bg-[rgba(185,255,102,0.04)] transition-colors duration-300 border border-[rgba(245,245,240,0.08)]"
            >
              <span className="text-xs font-mono text-[rgba(245,245,240,0.2)] group-hover:text-[#b9ff66] transition-colors duration-300">
                {num}
              </span>
              <h3
                className="text-2xl font-black uppercase tracking-tight text-[#f5f5f0]"
                style={{ fontFamily: 'var(--font-display, var(--font-outfit))' }}
              >
                {title}
              </h3>
              <p className="text-sm text-[rgba(245,245,240,0.5)] leading-relaxed">{body}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
