'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus } from 'lucide-react';

const services = [
  {
    id: '01',
    title: 'Website Design & Development',
    desc: 'High-performance, conversion-optimised websites built with modern architectures. We don\'t build pretty pages — we build revenue engines. Fast, accessible, and built to rank.',
    tags: ['React', 'Next.js', 'WordPress', 'Framer', 'Webflow'],
  },
  {
    id: '02',
    title: 'SEO Services',
    desc: 'Technical and content-driven SEO that secures lasting first-page rankings. From local SEO to enterprise keyword cannibalization audits — we win search, organically.',
    tags: ['Technical SEO', 'Content Strategy', 'GSC', 'Link Building', 'Local SEO'],
  },
  {
    id: '03',
    title: 'Performance Marketing',
    desc: 'Data-driven ad campaigns across Google, Meta, and LinkedIn with rigorous A/B testing and ROAS-focused budget allocation. We don\'t run ads — we scale revenue.',
    tags: ['Google Ads', 'Meta Ads', 'LinkedIn Ads', 'Analytics', 'CRO'],
  },
  {
    id: '04',
    title: 'Social Media Marketing',
    desc: 'Strategic social media presence from scheduling to community management. Consistent brand voice, content calendars, and engagement strategies that build real audiences.',
    tags: ['Instagram', 'LinkedIn', 'Facebook', 'Content Creation', 'Analytics'],
  },
  {
    id: '05',
    title: 'AI Chatbots',
    desc: 'Intelligent automation that qualifies leads 24/7, handles support queries, and integrates seamlessly with your CRM. Built on modern LLM infrastructure for natural conversations.',
    tags: ['LLMs', 'Node.js', 'CRM Integration', 'WhatsApp API', 'Automation'],
  },
  {
    id: '06',
    title: 'Advertising Campaigns',
    desc: 'Full-funnel campaign strategy from awareness to conversion. Creative direction, copywriting, media buying, and performance analytics — all handled in-house.',
    tags: ['Brand Strategy', 'Creative Direction', 'Media Buying', 'Reporting'],
  },
];

export function Services() {
  const [activeId, setActiveId] = useState<string | null>(null);

  return (
    <section id="services" className="w-full bg-[#0a0a0a] border-t border-[rgba(245,245,240,0.08)]">
      <div className="px-6 md:px-12 py-28 max-w-[1600px] mx-auto w-full">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex items-end justify-between mb-16 pb-6 border-b border-[rgba(245,245,240,0.08)]"
        >
          <div>
            <span className="text-[10px] font-mono uppercase tracking-[0.35em] text-[rgba(245,245,240,0.3)] block mb-3">
              What We Do
            </span>
            <h2
              className="text-4xl md:text-6xl font-black uppercase tracking-[-0.02em] text-[#f5f5f0]"
              style={{ fontFamily: 'var(--font-display, var(--font-outfit))' }}
            >
              Services
            </h2>
          </div>
        </motion.div>

        {/* Service list */}
        <div className="flex flex-col">
          {services.map((svc, i) => {
            const isOpen = activeId === svc.id;
            return (
              <motion.div
                key={svc.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07, duration: 0.6 }}
                className="border-b border-[rgba(245,245,240,0.08)]"
              >
                <button
                  onClick={() => setActiveId(isOpen ? null : svc.id)}
                  className={`group w-full flex items-center gap-5 py-7 text-left transition-colors duration-200 cursor-pointer ${isOpen ? 'bg-transparent' : 'hover:bg-[rgba(245,245,240,0.02)]'}`}
                >
                  {/* Number */}
                  <span className={`text-xs font-mono w-8 flex-shrink-0 transition-colors duration-200 ${isOpen ? 'text-[#b9ff66]' : 'text-[rgba(245,245,240,0.2)] group-hover:text-[rgba(245,245,240,0.4)]'}`}>
                    {svc.id}
                  </span>

                  {/* Title */}
                  <h3
                    className={`flex-1 text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black uppercase tracking-[-0.01em] transition-colors duration-200 ${isOpen ? 'text-[#f5f5f0]' : 'text-[#f5f5f0] group-hover:text-[rgba(245,245,240,0.85)]'}`}
                    style={{ fontFamily: 'var(--font-display, var(--font-outfit))' }}
                  >
                    {svc.title}
                  </h3>

                  {/* Toggle icon */}
                  <div className={`flex-shrink-0 w-9 h-9 rounded-full border flex items-center justify-center transition-all duration-300 ${isOpen ? 'border-[#b9ff66] bg-[#b9ff66] text-[#0a0a0a] rotate-45' : 'border-[rgba(245,245,240,0.15)] text-[rgba(245,245,240,0.4)] group-hover:border-[rgba(245,245,240,0.3)]'}`}>
                    <Plus size={14} />
                  </div>
                </button>

                {/* Expandable body */}
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.45, ease: [0.76, 0, 0.24, 1] as [number,number,number,number] }}
                      className="overflow-hidden"
                    >
                      <div className="pl-13 pb-8 flex flex-col md:flex-row gap-8 items-start" style={{ paddingLeft: '3.25rem' }}>
                        <p className="flex-1 text-base md:text-lg text-[rgba(245,245,240,0.55)] leading-relaxed max-w-2xl">
                          {svc.desc}
                        </p>
                        <div className="flex flex-wrap gap-2 md:max-w-xs">
                          {svc.tags.map((tag) => (
                            <span
                              key={tag}
                              className="px-3 py-1.5 text-[10px] font-bold uppercase tracking-[0.2em] border border-[rgba(245,245,240,0.12)] text-[rgba(245,245,240,0.5)] rounded-full"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
