import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Download, ChevronDown, Linkedin, Instagram, Github, Mail } from 'lucide-react';
import ParticleBackground from '../ui/ParticleBackground';
import GlowButton from '../ui/GlowButton';
import { personalInfo } from '../../data/content';

function BehanceIcon({ size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M22 7h-7V5h7v2zm1.726 10c-.442 1.297-2.029 3-5.101 3-3.074 0-5.564-1.729-5.564-5.675 0-3.91 2.325-5.92 5.466-5.92 3.082 0 4.964 1.782 5.375 4.426.078.506.109 1.188.095 2.14H15.97c.13 3.211 3.483 3.312 4.588 2.029h3.168zm-7.686-4h4.965c-.105-1.547-1.136-2.219-2.477-2.219-1.466 0-2.277.768-2.488 2.219zm-9.574 6.988H0V5.021h6.953c5.476.081 5.58 5.444 2.72 6.906 3.461 1.26 3.577 6.053-2.207 7.061zM2.928 8.99v3.009h3.661c1.968 0 2.256-1.504 2.256-1.504C8.845 8.99 7.591 8.99 6.589 8.99H2.928zm3.695 5.091H2.928v3.275h3.695c2.108 0 2.384-1.646 2.384-1.646 0-1.629-1.383-1.629-2.384-1.629z"/>
    </svg>
  );
}

function useTypingEffect(texts, typingSpeed = 100, deletingSpeed = 60, pauseDuration = 1500) {
  const [displayText, setDisplayText] = useState('');
  const [textIndex, setTextIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentText = texts[textIndex];
    const timeout = setTimeout(() => {
      if (!isDeleting) {
        setDisplayText(currentText.substring(0, displayText.length + 1));
        if (displayText.length === currentText.length) {
          setTimeout(() => setIsDeleting(true), pauseDuration);
        }
      } else {
        setDisplayText(currentText.substring(0, displayText.length - 1));
        if (displayText.length === 0) {
          setIsDeleting(false);
          setTextIndex((prev) => (prev + 1) % texts.length);
        }
      }
    }, isDeleting ? deletingSpeed : typingSpeed);
    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, textIndex, texts, typingSpeed, deletingSpeed, pauseDuration]);

  return displayText;
}

const socialLinks = [
  { icon: Linkedin, href: personalInfo.social.linkedin, label: 'LinkedIn' },
  { icon: Instagram, href: personalInfo.social.instagram, label: 'Instagram' },
  { icon: BehanceIcon, href: personalInfo.social.behance, label: 'Behance', custom: true },
  { icon: Github, href: personalInfo.social.github, label: 'GitHub' },
  { icon: Mail, href: personalInfo.social.email, label: 'Email' },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.15, delayChildren: 0.3 } },
};
const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
};

export default function Hero() {
  const typedText = useTypingEffect(personalInfo.typingTexts);

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden" style={{ paddingTop: '5rem' }}>
      <ParticleBackground />

      {/* Gradient Orbs */}
      <div className="absolute top-1/4 -left-32 w-[500px] h-[500px] rounded-full blur-[150px] pointer-events-none" style={{ background: 'rgba(0,229,255,0.04)' }} />
      <div className="absolute bottom-1/4 -right-32 w-[500px] h-[500px] rounded-full blur-[150px] pointer-events-none" style={{ background: 'rgba(123,47,255,0.04)' }} />

      <motion.div
        className="relative z-10 text-center px-6 sm:px-10 md:px-16 w-full max-w-4xl mx-auto"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Available Tag */}
        <motion.div variants={itemVariants} className="mb-10">
          <span
            className="inline-flex items-center gap-2.5 px-5 py-2.5 text-xs font-medium tracking-[0.15em] uppercase rounded-full"
            style={{ color: '#00E5FF', background: 'rgba(0,229,255,0.05)', border: '1px solid rgba(0,229,255,0.2)' }}
          >
            <span className="w-2 h-2 rounded-full animate-pulse" style={{ background: '#00E5FF' }} />
            Available for new projects
          </span>
        </motion.div>

        {/* Profile Initials */}
        <motion.div variants={itemVariants} className="mb-10 flex justify-center">
          <div
            className="relative w-32 h-32 md:w-36 md:h-36 rounded-full flex items-center justify-center"
            style={{ background: 'linear-gradient(135deg, rgba(0,229,255,0.15), rgba(123,47,255,0.15))', border: '2px solid rgba(0,229,255,0.3)', boxShadow: '0 0 50px rgba(0,229,255,0.12)' }}
          >
            <span className="text-5xl md:text-6xl font-bold" style={{ fontFamily: "'Space Grotesk', sans-serif", color: '#00E5FF' }}>SJ</span>
            <div className="absolute inset-0 rounded-full animate-[spin_8s_linear_infinite]" style={{ border: '2px solid transparent', borderTopColor: 'rgba(0,229,255,0.4)' }} />
          </div>
        </motion.div>

        {/* Name */}
        <motion.h1
          variants={itemVariants}
          className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-white mb-6 leading-[1.05] tracking-tight"
          style={{ fontFamily: "'Space Grotesk', sans-serif" }}
        >
          Surya <span className="glow-text" style={{ color: '#00E5FF' }}>Jith</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p variants={itemVariants} className="text-lg md:text-xl mb-4 leading-relaxed max-w-2xl mx-auto" style={{ color: '#94A3B8' }}>
          {personalInfo.title}
        </motion.p>

        {/* Typing Effect */}
        <motion.div variants={itemVariants} className="mb-14 h-12 flex items-center justify-center">
          <span className="text-xl md:text-2xl lg:text-3xl font-semibold" style={{ fontFamily: "'Space Grotesk', sans-serif", color: '#00E5FF' }}>
            {typedText}
          </span>
          <span className="typing-cursor" />
        </motion.div>

        {/* CTA Buttons */}
        <motion.div variants={itemVariants} className="flex flex-wrap justify-center gap-4 sm:gap-5 mb-14">
          <GlowButton href="#portfolio" variant="primary" icon={ArrowRight}>View Portfolio</GlowButton>
          <GlowButton href="#contact" variant="secondary" icon={Mail}>Contact Me</GlowButton>
          <GlowButton href={personalInfo.resumeUrl} variant="ghost" icon={Download} download>Download Resume</GlowButton>
        </motion.div>

        {/* Social Icons */}
        <motion.div variants={itemVariants} className="flex justify-center gap-4">
          {socialLinks.map((social) => (
            <motion.a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300"
              style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', color: '#94A3B8' }}
              whileHover={{ scale: 1.1, y: -2, color: '#00E5FF', borderColor: 'rgba(0,229,255,0.4)', background: 'rgba(0,229,255,0.06)' }}
              whileTap={{ scale: 0.95 }}
              aria-label={social.label}
            >
              {social.custom ? <social.icon size={18} /> : <social.icon size={20} />}
            </motion.a>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.a
        href="#about"
        className="absolute bottom-10 left-1/2 flex flex-col items-center gap-3 scroll-indicator"
        style={{ color: '#64748B' }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
      >
        <span className="text-xs tracking-[0.2em] uppercase">Scroll</span>
        <ChevronDown size={20} />
      </motion.a>
    </section>
  );
}
