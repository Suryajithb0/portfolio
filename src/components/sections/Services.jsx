import { motion } from 'framer-motion';
import { Image, Crown, PenTool, Layers, Share2, Camera, Film, Monitor } from 'lucide-react';
import SectionHeading from '../ui/SectionHeading';
import GlassCard from '../ui/GlassCard';
import { services } from '../../data/content';

const iconMap = { Image, Crown, PenTool, Layers, Share2, Camera, Film, Monitor };

const containerVariants = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.08 } } };
const cardVariants = { hidden: { opacity: 0, y: 30 }, visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } } };

export default function Services() {
  return (
    <section id="services" className="px-6 md:px-8" style={{ paddingTop: '7rem', paddingBottom: '7rem' }}>
      <div className="max-w-6xl mx-auto">
        <SectionHeading subtitle="What I Offer" title="Services" />

        <motion.div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6" variants={containerVariants} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-50px' }}>
          {services.map((service) => {
            const IconComponent = iconMap[service.icon] || Image;
            return (
              <motion.div key={service.title} variants={cardVariants}>
                <GlassCard className="p-7 h-full group">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-6 transition-all duration-300" style={{ background: 'rgba(0,229,255,0.08)' }}>
                    <IconComponent size={24} style={{ color: '#00E5FF' }} />
                  </div>
                  <h3 className="font-semibold text-white text-lg mb-3 leading-snug" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{service.title}</h3>
                  <p className="text-sm leading-[1.8]" style={{ color: '#94A3B8' }}>{service.description}</p>
                  <div className="mt-6 h-0.5 w-0 group-hover:w-full transition-all duration-500 rounded-full" style={{ background: 'linear-gradient(90deg, #00E5FF, #7B2FFF)' }} />
                </GlassCard>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
