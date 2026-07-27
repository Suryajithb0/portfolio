import { motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';

export default function FloatingContact() {
  const handleClick = () => {
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="floating-contact">
      {/* Pulse rings */}
      <div className="floating-contact-pulse" />
      <div className="floating-contact-pulse" style={{ animationDelay: '1s' }} />

      {/* Button */}
      <motion.button
        onClick={handleClick}
        className="relative w-14 h-14 rounded-full bg-accent text-bg flex items-center justify-center shadow-[0_0_30px_rgba(0,229,255,0.3)] cursor-pointer z-10"
        whileHover={{ scale: 1.1, boxShadow: '0 0 40px rgba(0, 229, 255, 0.5)' }}
        whileTap={{ scale: 0.95 }}
        aria-label="Contact me"
      >
        <MessageCircle size={22} />
      </motion.button>
    </div>
  );
}
