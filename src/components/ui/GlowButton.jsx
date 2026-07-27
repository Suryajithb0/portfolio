import { motion } from 'framer-motion';

const variants = {
  primary:
    'text-[#0B0B0B] hover:shadow-[0_0_30px_rgba(0,229,255,0.4)] hover:scale-105',
  secondary:
    'text-[#00E5FF] hover:scale-[1.02]',
  ghost:
    'text-[#94A3B8] hover:text-[#00E5FF]',
};

const bgStyles = {
  primary: { background: '#00E5FF' },
  secondary: { background: 'transparent', border: '1px solid rgba(0,229,255,0.3)' },
  ghost: { background: 'rgba(255,255,255,0.04)' },
};

const hoverBg = {
  secondary: { background: 'rgba(0,229,255,0.08)', borderColor: 'rgba(0,229,255,0.5)' },
  ghost: { background: 'rgba(255,255,255,0.08)' },
};

export default function GlowButton({ children, variant = 'primary', href, onClick, className = '', icon: Icon, download }) {
  const baseClasses = `relative inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full font-medium text-sm tracking-wide transition-all duration-300 cursor-pointer ${variants[variant]} ${className}`;

  const motionProps = {
    whileHover: { scale: variant === 'primary' ? 1.05 : 1.03, ...(hoverBg[variant] || {}) },
    whileTap: { scale: 0.97 },
    transition: { type: 'spring', stiffness: 400, damping: 25 },
  };

  const content = (
    <>
      {children}
      {Icon && <Icon size={16} />}
    </>
  );

  if (href) {
    return (
      <motion.a
        href={href}
        className={baseClasses}
        style={{ fontFamily: "'Poppins', sans-serif", ...bgStyles[variant] }}
        target={href.startsWith('http') ? '_blank' : undefined}
        rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
        download={download}
        {...motionProps}
      >
        {content}
      </motion.a>
    );
  }

  return (
    <motion.button onClick={onClick} className={baseClasses} style={{ fontFamily: "'Poppins', sans-serif", ...bgStyles[variant] }} {...motionProps}>
      {content}
    </motion.button>
  );
}
