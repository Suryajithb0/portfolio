import { motion } from 'framer-motion';
import {
  Palette, Image, PenTool, Sun, Layout, Film, Scissors,
  Code, Paintbrush, Braces, Atom, Figma, Monitor, Crown,
  Sparkles, Camera
} from 'lucide-react';
import SectionHeading from '../ui/SectionHeading';
import GlassCard from '../ui/GlassCard';
import { skills } from '../../data/content';

const iconMap = {
  Palette, Image, PenTool, Sun, Layout, Film, Scissors,
  Code, Paintbrush, Braces, Atom, Figma, Monitor, Crown,
  Sparkles, Camera,
};

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.06 } },
};
const cardVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.95 },
  visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.5, ease: 'easeOut' } },
};

export default function Skills() {
  return (
    <section id="skills" className="px-6 md:px-8" style={{ paddingTop: '7rem', paddingBottom: '7rem' }}>
      <div className="max-w-6xl mx-auto">
        <SectionHeading subtitle="My Toolkit" title="Skills & Technologies" />

        <motion.div
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5 md:gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
        >
          {skills.map((skill) => {
            const IconComponent = iconMap[skill.icon] || Palette;
            return (
              <motion.div key={skill.name} variants={cardVariants}>
                <GlassCard className="p-6 md:p-7 h-full">
                  <div className="w-11 h-11 rounded-xl flex items-center justify-center mb-5" style={{ background: 'rgba(0,229,255,0.08)' }}>
                    <IconComponent size={22} style={{ color: '#00E5FF' }} />
                  </div>
                  <h3 className="font-semibold text-white text-base mb-2" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{skill.name}</h3>
                  <p className="text-xs leading-[1.7] mb-4" style={{ color: '#94A3B8' }}>{skill.description}</p>
                  <div className="flex items-center gap-2.5">
                    <div className="flex-1 h-1 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.06)' }}>
                      <motion.div
                        className="h-full rounded-full"
                        style={{ background: 'linear-gradient(90deg, #00E5FF, #7B2FFF)' }}
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.2, delay: 0.3, ease: [0.4, 0, 0.2, 1] }}
                      />
                    </div>
                    <span className="text-[11px] font-medium min-w-[30px] text-right" style={{ color: '#00E5FF' }}>{skill.level}%</span>
                  </div>
                </GlassCard>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
