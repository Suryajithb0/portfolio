import { motion } from 'framer-motion';

export default function SectionHeading({ subtitle, title, align = 'center' }) {
  return (
    <motion.div
      className={`mb-16 md:mb-20 ${align === 'center' ? 'text-center' : 'text-left'}`}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
    >
      {subtitle && (
        <motion.span
          className="inline-block px-5 py-2 mb-5 text-xs font-medium tracking-[0.2em] uppercase rounded-full"
          style={{ color: '#00E5FF', background: 'rgba(0, 229, 255, 0.05)', border: '1px solid rgba(0, 229, 255, 0.2)' }}
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          {subtitle}
        </motion.span>
      )}
      <motion.h2
        className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight text-white"
        style={{ fontFamily: "'Space Grotesk', sans-serif" }}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        {title}
      </motion.h2>
    </motion.div>
  );
}
