'use client';

import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

const projects = [
  {
    id: '01',
    title: 'Dr. Darshana Reddy',
    category: 'Healthcare Website',
    brief: 'Medical website with appointment booking & local SEO that drove 3× patient inquiries in 60 days.',
    url: 'https://drdarshanareddy.com',
    video: '/videos/SaveGram.App_AQM4LTk5Bilmviu1M7upEtc5kGRFhuU8QNlFPSlowsI_NrK5mq7HGCwa1l8PzVkWokGYiBTyvNInrBWbeKfm9m5PTpGt7eEbrNHTZhM.mp4',
  },
  {
    id: '02',
    title: 'KGI Admissions',
    category: 'Educational Portal',
    brief: 'Dynamic admissions portal with integrated lead-gen funnel, increasing qualified leads by 40%.',
    url: 'https://admissions.kgi.edu.in',
    video: '/videos/SaveGram.App_AQMKlFKhcpbQUwf9yr5MhNgj_F8X9UVzm9MA3E6jkjdKV6Ju_Ftx5KxtNuO9mY04giZE3UKQiE23lJ-mnIEt4nmRW-NIJxLuETVqzpA.mp4',
  },
  {
    id: '03',
    title: 'KGA Admissions',
    category: 'Educational Website',
    brief: 'Professional admission portal with CRM integration and automated follow-up pipelines.',
    url: 'https://admissions.koshysglobalacademia.com',
    video: '/videos/SaveGram.App_AQMKoovkpYmFmUT3dRBrh9rTIWAo7n9pepUO5eInxZ6N5XBEhcnxdGcf2mHv6_3XRjttfyBKj9k_Z9tNHNExKpzdk15ZRo-kcGCHg5c.mp4',
  },
  {
    id: '04',
    title: 'Graphikardia Agency',
    category: 'Agency Website',
    brief: 'Our own agency site — a living proof of craft, speed, and conversion-first architecture.',
    url: 'https://graphikardia.com',
    video: '/videos/SaveGram.App_AQMuUAi5G5tOnJvyUJXrQCqIqLB3xfl9BEyvUeBbVWqlicZ9t0Ex_MwtCFRQDIhhmtyfaNARzPm9pDqYjLDTCaSnsGT4dulN-oA6OOM.mp4',
  },
  {
    id: '05',
    title: 'Gokula Portfolio',
    category: 'Personal Portfolio',
    brief: 'Award-quality personal portfolio with case studies, SEO, and quantified performance metrics.',
    url: 'https://gokula.graphikardia.com',
    video: '/videos/SaveGram.App_AQMkndN3oOED1CUipzJY8SOu8OOOCpLQ8NY5H95JBEpkNWI35s_LoPixfN1s8p4l4BS5e3m9bW-7fKnEHtIXcOxGldW_oHxIJnWaiFU.mp4',
  },
  {
    id: '06',
    title: 'GK Portfolio',
    category: 'Professional Portfolio',
    brief: 'Detailed portfolio with voice search optimization and brand identity systems.',
    url: 'https://gk.graphikardia.com',
    video: '/videos/SaveGram.App_AQMxcn6Ygdj9oFOMW18P94wKjl9rScMo2_FtlzjCV6pm-HMEXybJukXfGOSw812mwD4p4DwGwDvoC_436dpP5kYq8eV5qKGKKjQMgh0.mp4',
  },
];

function ProjectRow({ project, index }: { project: typeof projects[0]; index: number }) {
  const [hovered, setHovered] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const handleMouseEnter = () => {
    setHovered(true);
    videoRef.current?.play();
  };
  const handleMouseLeave = () => {
    setHovered(false);
    videoRef.current?.pause();
  };

  return (
    <motion.a
      href={project.url}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7, delay: index * 0.06, ease: [0.76, 0, 0.24, 1] as [number,number,number,number] }}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className="group relative flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-8 py-8 md:py-12 border-b border-[var(--border)] cursor-pointer overflow-hidden z-10 backdrop-blur-md"
    >
      {/* Hover video background */}
      <div
        className={`absolute inset-0 z-0 transition-opacity duration-700 ease-in-out ${hovered ? 'opacity-100' : 'opacity-0'}`}
        aria-hidden
      >
        <video
          ref={videoRef}
          src={project.video}
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover scale-[1.05] group-hover:scale-100 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-[var(--bg)]/80 backdrop-blur-sm" />
      </div>

      {/* Number */}
      <span className="relative z-10 text-xs font-mono text-[var(--fg-muted)] w-8 flex-shrink-0 pt-1 group-hover:text-[var(--accent)] transition-colors duration-300">
        {project.id}
      </span>

      {/* Title */}
      <h3
        className="relative z-10 flex-1 text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black uppercase tracking-[-0.02em] text-[var(--fg)] group-hover:text-[var(--accent)] transition-colors duration-300 leading-none"
        style={{ fontFamily: 'var(--font-display, var(--font-outfit))' }}
      >
        {project.title}
      </h3>

      {/* Category + brief — hidden on hover, shown otherwise */}
      <div className={`relative z-10 hidden md:flex flex-col items-end gap-2 text-right max-w-xs transition-opacity duration-300 ${hovered ? 'opacity-0' : 'opacity-100'}`}>
        <span className="text-[10px] font-bold uppercase tracking-[0.25em] text-[var(--fg)] glass px-3 py-1 rounded-full">
          {project.category}
        </span>
        <p className="text-xs text-[var(--fg-muted)] leading-relaxed">
          {project.brief}
        </p>
      </div>

      {/* Arrow */}
      <div className={`relative z-10 ml-auto flex-shrink-0 w-12 h-12 rounded-full border flex items-center justify-center transition-all duration-300 ${hovered ? 'border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-fg)] -rotate-45 scale-110' : 'border-[var(--border)] text-[var(--fg-muted)] bg-[var(--panel)]'}`}>
        <ArrowUpRight strokeWidth={hovered ? 3 : 2} size={18} />
      </div>
    </motion.a>
  );
}

export function ProjectGallery() {
  return (
    <section id="work" className="w-full bg-transparent px-6 md:px-12 py-28 relative z-10">
      <div className="max-w-[1600px] mx-auto w-full">

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex items-end justify-between mb-16 pb-6 border-b border-[var(--border)] glass px-8 py-6 rounded-2xl"
        >
          <div>
            <span className="text-[10px] font-mono uppercase tracking-[0.35em] text-[var(--fg-muted)] block mb-3">
              Selected Work
            </span>
            <h2
              className="text-4xl md:text-6xl font-black uppercase tracking-[-0.02em] text-[var(--fg)]"
              style={{ fontFamily: 'var(--font-display, var(--font-outfit))' }}
            >
              Projects
            </h2>
          </div>
          <span className="text-xs font-mono text-[var(--fg-muted)] pb-2 bg-[var(--bg)] px-3 py-1 rounded-md border border-[var(--border)]">
            {projects.length} Cases
          </span>
        </motion.div>

        {/* Project List */}
        <div className="glass rounded-2xl p-6 md:p-10 border border-[var(--border)] shadow-2xl">
          {projects.map((project, i) => (
            <ProjectRow key={project.id} project={project} index={i} />
          ))}
        </div>

      </div>
    </section>
  );
}
