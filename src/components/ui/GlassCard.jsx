import { useRef, useState } from 'react';
import { motion } from 'framer-motion';

export default function GlassCard({ children, className = '', hover = true, onClick }) {
  const cardRef = useRef(null);
  const [spotlightStyle, setSpotlightStyle] = useState({});
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e) => {
    if (!cardRef.current || !hover) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    setSpotlightStyle({
      background: `radial-gradient(300px circle at ${x}px ${y}px, rgba(0, 229, 255, 0.06), transparent 60%)`,
    });
  };

  return (
    <motion.div
      ref={cardRef}
      className={`relative overflow-hidden rounded-2xl transition-all duration-300 ${onClick ? 'cursor-pointer' : ''} ${className}`}
      style={{
        background: isHovered && hover ? 'rgba(255,255,255,0.05)' : 'rgba(255,255,255,0.02)',
        border: isHovered && hover ? '1px solid rgba(0,229,255,0.25)' : '1px solid rgba(255,255,255,0.08)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        boxShadow: isHovered && hover ? '0 0 30px rgba(0,229,255,0.04)' : 'none',
      }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={onClick}
      whileHover={hover ? { y: -4, transition: { duration: 0.25 } } : {}}
    >
      <div
        className="card-spotlight"
        style={{ ...spotlightStyle, opacity: isHovered ? 1 : 0 }}
      />
      <div className="relative z-10">{children}</div>
    </motion.div>
  );
}
