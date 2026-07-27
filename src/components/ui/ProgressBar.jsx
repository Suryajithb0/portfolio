import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

export default function ProgressBar({ name, level, delay = 0 }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-30px' });

  return (
    <div ref={ref} className="mb-6">
      <div className="flex justify-between items-center mb-2.5">
        <span className="text-sm font-medium text-white">{name}</span>
        <span className="text-xs font-medium" style={{ color: '#00E5FF' }}>{level}%</span>
      </div>
      <div className="h-2 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.06)' }}>
        <motion.div
          className="h-full rounded-full progress-bar-fill"
          initial={{ width: 0 }}
          animate={isInView ? { width: `${level}%` } : { width: 0 }}
          transition={{ duration: 1.5, delay: delay * 0.1, ease: [0.4, 0, 0.2, 1] }}
        />
      </div>
    </div>
  );
}
