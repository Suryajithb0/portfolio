import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import SectionHeading from '../ui/SectionHeading';
import { portfolio, portfolioCategories } from '../../data/content';

export default function Portfolio() {
  const [activeFilter, setActiveFilter] = useState('All');
  const filteredProjects = activeFilter === 'All' ? portfolio : portfolio.filter((p) => p.category === activeFilter);

  return (
    <section id="portfolio" className="px-6 md:px-8" style={{ paddingTop: '7rem', paddingBottom: '7rem' }}>
      <div className="max-w-6xl mx-auto">
        <SectionHeading subtitle="Selected Work" title="Creative Portfolio" />

        {/* Filters */}
        <motion.div
          className="flex flex-wrap justify-center gap-3 mb-14"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          {portfolioCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveFilter(cat)}
              className="px-6 py-2.5 rounded-full text-sm font-medium transition-all duration-300 cursor-pointer"
              style={{
                background: activeFilter === cat ? '#00E5FF' : 'rgba(255,255,255,0.04)',
                color: activeFilter === cat ? '#0B0B0B' : '#94A3B8',
                border: activeFilter === cat ? 'none' : '1px solid rgba(255,255,255,0.08)',
                boxShadow: activeFilter === cat ? '0 0 20px rgba(0,229,255,0.3)' : 'none',
              }}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* Grid */}
        <motion.div layout className="masonry-grid">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                className="masonry-item"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, ease: 'easeOut' }}
              >
                <div
                  className="group relative overflow-hidden rounded-2xl transition-all duration-500"
                  style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.08)' }}
                >
                  <div className="relative overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.title}
                      loading="lazy"
                      className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-end p-6" style={{ background: 'linear-gradient(to top, rgba(11,11,11,0.95), rgba(11,11,11,0.5), transparent)' }}>
                      <span className="text-xs font-medium tracking-wider uppercase mb-3" style={{ color: '#00E5FF' }}>{project.category}</span>
                      <h3 className="font-bold text-xl text-white mb-3 leading-snug" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{project.title}</h3>
                      <p className="text-sm mb-4 leading-[1.7]" style={{ color: '#94A3B8' }}>{project.description}</p>
                      <div className="flex flex-wrap gap-2 mb-5">
                        {project.tech.map((t) => (
                          <span key={t} className="px-3 py-1 text-[11px] font-medium rounded-full" style={{ background: 'rgba(0,229,255,0.1)', color: '#00E5FF', border: '1px solid rgba(0,229,255,0.2)' }}>{t}</span>
                        ))}
                      </div>
                      <a href={project.link} className="inline-flex items-center gap-2 text-sm font-medium transition-colors" style={{ color: '#00E5FF' }}>View Project <ExternalLink size={14} /></a>
                    </div>
                  </div>
                  <div className="p-5" style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
                    <span className="text-[11px] font-medium uppercase tracking-wider" style={{ color: '#00E5FF' }}>{project.category}</span>
                    <h3 className="font-semibold text-white text-sm mt-1.5 leading-snug" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{project.title}</h3>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
