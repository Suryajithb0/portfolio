import { motion } from 'framer-motion';
import SectionHeading from '../ui/SectionHeading';
import ProgressBar from '../ui/ProgressBar';
import AnimatedCounter from '../ui/AnimatedCounter';
import { personalInfo, skillBars, experience, education } from '../../data/content';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
};

function TimelineItem({ item, index, type }) {
  return (
    <motion.div
      className="relative pb-10 last:pb-0"
      style={{ paddingLeft: '2.5rem' }}
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: '-30px' }}
      transition={{ duration: 0.5, delay: index * 0.15 }}
    >
      <div className="timeline-line" />
      <div className="timeline-dot" />
      <div className="rounded-xl p-6" style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.08)' }}>
        <span className="text-xs font-medium tracking-wider uppercase" style={{ color: '#00E5FF' }}>{item.year}</span>
        <h4 className="font-semibold text-white mt-2 text-lg leading-snug" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>{item.title}</h4>
        <p className="text-sm mt-1" style={{ color: 'rgba(0,229,255,0.6)' }}>{type === 'experience' ? item.company : item.institution}</p>
        <p className="text-sm mt-3 leading-[1.8]" style={{ color: '#94A3B8' }}>{item.description}</p>
      </div>
    </motion.div>
  );
}

export default function About() {
  return (
    <section id="about" className="px-6 md:px-8" style={{ paddingTop: '7rem', paddingBottom: '7rem' }}>
      <div className="max-w-6xl mx-auto">
        <SectionHeading subtitle="About Me" title="Designing with passion & precision" />

        {/* Bio */}
        <motion.div className="max-w-3xl mx-auto text-center mb-20" variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }}>
          {personalInfo.bio.map((text, i) => (
            <p key={i} className="text-lg md:text-xl leading-[1.9] mb-5 last:mb-0" style={{ color: '#94A3B8' }}>{text}</p>
          ))}
        </motion.div>

        {/* Stats */}
        <motion.div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-24" initial="hidden" whileInView="visible" viewport={{ once: true }} variants={{ visible: { transition: { staggerChildren: 0.1 } } }}>
          {personalInfo.stats.map((stat) => (
            <motion.div
              key={stat.label}
              className="rounded-2xl p-8 text-center transition-all duration-300"
              style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.08)' }}
              variants={fadeUp}
            >
              <AnimatedCounter end={stat.number} suffix={stat.suffix} label={stat.label} />
            </motion.div>
          ))}
        </motion.div>

        {/* Skills + Timelines */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp}>
            <h3 className="text-2xl font-bold text-white mb-10 flex items-center gap-4" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
              <span className="w-10 h-0.5" style={{ background: '#00E5FF' }} />
              Core Skills
            </h3>
            <div>{skillBars.map((skill, i) => <ProgressBar key={skill.name} name={skill.name} level={skill.level} delay={i} />)}</div>
          </motion.div>

          <div>
            <div className="mb-14">
              <motion.h3 className="text-2xl font-bold text-white mb-10 flex items-center gap-4" style={{ fontFamily: "'Space Grotesk', sans-serif" }} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
                <span className="w-10 h-0.5" style={{ background: '#00E5FF' }} />
                Experience
              </motion.h3>
              {experience.map((item, i) => <TimelineItem key={i} item={item} index={i} type="experience" />)}
            </div>
            <div>
              <motion.h3 className="text-2xl font-bold text-white mb-10 flex items-center gap-4" style={{ fontFamily: "'Space Grotesk', sans-serif" }} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
                <span className="w-10 h-0.5" style={{ background: '#00E5FF' }} />
                Education
              </motion.h3>
              {education.map((item, i) => <TimelineItem key={i} item={item} index={i} type="education" />)}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
