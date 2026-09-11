'use client';

import { motion } from 'framer-motion';
import { ArrowUpRight, Mail, Phone, MapPin } from 'lucide-react';

const socials = [
  { name: 'Instagram', url: 'https://instagram.com/graphikardia' },
  { name: 'LinkedIn', url: 'https://linkedin.com/company/graphikardia' },
  { name: 'Facebook', url: 'https://facebook.com/graphikardia' },
];

export function Footer() {
  return (
    <footer className="w-full bg-[#0a0a0a] border-t border-[rgba(245,245,240,0.08)]">

      {/* ── CTA Mega Block ── */}
      <div className="px-6 md:px-12 pt-28 pb-20 max-w-[1600px] mx-auto w-full">
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-[10px] font-mono uppercase tracking-[0.35em] text-[rgba(245,245,240,0.3)] block mb-8"
        >
          Ready when you are
        </motion.span>

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-12">
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] as [number,number,number,number] }}
            className="text-[13vw] md:text-[10vw] lg:text-[7vw] font-black uppercase tracking-[-0.02em] leading-none text-[#f5f5f0]"
            style={{ fontFamily: 'var(--font-display, var(--font-outfit))' }}
          >
            Let's Work<br />
            <span className="text-[#b9ff66]">Together.</span>
          </motion.h2>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.7 }}
            className="flex flex-col gap-4 lg:pb-2"
          >
            <a
              href="mailto:graphikardia@gmail.com"
              className="group inline-flex items-center gap-3 text-base font-bold text-[#f5f5f0] hover:text-[#b9ff66] transition-colors duration-200"
            >
              <Mail size={16} className="text-[rgba(245,245,240,0.4)] group-hover:text-[#b9ff66] transition-colors" />
              graphikardia@gmail.com
            </a>
            <a
              href="tel:+917975594203"
              className="group inline-flex items-center gap-3 text-base font-bold text-[#f5f5f0] hover:text-[#b9ff66] transition-colors duration-200"
            >
              <Phone size={16} className="text-[rgba(245,245,240,0.4)] group-hover:text-[#b9ff66] transition-colors" />
              +91 7975594203
            </a>
            <span className="inline-flex items-center gap-3 text-sm text-[rgba(245,245,240,0.4)]">
              <MapPin size={16} />
              Bangalore, Karnataka, India
            </span>

            <a
              href="mailto:graphikardia@gmail.com"
              className="mt-4 inline-flex items-center gap-3 bg-[#b9ff66] text-[#0a0a0a] font-black text-sm uppercase tracking-[0.15em] px-8 py-4 rounded-full hover:bg-[#8ecc3f] transition-colors duration-200 self-start cursor-pointer"
            >
              Start a Project <ArrowUpRight size={16} />
            </a>
          </motion.div>
        </div>
      </div>

      {/* ── Bottom Bar ── */}
      <div className="border-t border-[rgba(245,245,240,0.08)] px-6 md:px-12 py-8 max-w-[1600px] mx-auto w-full flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-6">
          <span
            className="text-sm font-black uppercase tracking-[0.15em] text-[#f5f5f0]"
            style={{ fontFamily: 'var(--font-display, var(--font-outfit))' }}
          >
            Graphikardia
          </span>
          <span className="text-xs text-[rgba(245,245,240,0.25)] font-mono">© 2026</span>
        </div>

        <div className="flex items-center gap-6">
          {socials.map((s) => (
            <a
              key={s.name}
              href={s.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-medium uppercase tracking-[0.2em] text-[rgba(245,245,240,0.35)] hover:text-[#f5f5f0] transition-colors duration-200"
            >
              {s.name}
            </a>
          ))}
        </div>

        <span className="text-xs font-mono text-[rgba(245,245,240,0.2)] hidden md:block">
          Strategic Design. Ruthless Growth.
        </span>
      </div>
    </footer>
  );
}
