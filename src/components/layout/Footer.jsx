import { motion } from 'framer-motion';
import { Linkedin, Instagram, Github, Mail, Heart } from 'lucide-react';
import { personalInfo } from '../../data/content';

function BehanceIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M22 7h-7V5h7v2zm1.726 10c-.442 1.297-2.029 3-5.101 3-3.074 0-5.564-1.729-5.564-5.675 0-3.91 2.325-5.92 5.466-5.92 3.082 0 4.964 1.782 5.375 4.426.078.506.109 1.188.095 2.14H15.97c.13 3.211 3.483 3.312 4.588 2.029h3.168zm-7.686-4h4.965c-.105-1.547-1.136-2.219-2.477-2.219-1.466 0-2.277.768-2.488 2.219zm-9.574 6.988H0V5.021h6.953c5.476.081 5.58 5.444 2.72 6.906 3.461 1.26 3.577 6.053-2.207 7.061zM2.928 8.99v3.009h3.661c1.968 0 2.256-1.504 2.256-1.504C8.845 8.99 7.591 8.99 6.589 8.99H2.928zm3.695 5.091H2.928v3.275h3.695c2.108 0 2.384-1.646 2.384-1.646 0-1.629-1.383-1.629-2.384-1.629z"/>
    </svg>
  );
}

const quickLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Services', href: '#services' },
  { label: 'Contact', href: '#contact' },
];

const socialLinks = [
  { icon: Linkedin, href: personalInfo.social.linkedin, label: 'LinkedIn' },
  { icon: Instagram, href: personalInfo.social.instagram, label: 'Instagram' },
  { icon: BehanceIcon, href: personalInfo.social.behance, label: 'Behance', custom: true },
  { icon: Github, href: personalInfo.social.github, label: 'GitHub' },
  { icon: Mail, href: personalInfo.social.email, label: 'Email' },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative" style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
      <div className="absolute top-0 left-0 right-0 h-px" style={{ background: 'linear-gradient(90deg, transparent, rgba(0,229,255,0.25), transparent)' }} />

      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <a href="#home" className="flex items-center gap-2.5 mb-5">
              <div className="w-9 h-9 rounded-lg flex items-center justify-center" style={{ background: 'rgba(0,229,255,0.1)', border: '1px solid rgba(0,229,255,0.3)' }}>
                <span className="font-bold text-sm" style={{ fontFamily: "'Space Grotesk', sans-serif", color: '#00E5FF' }}>SU</span>
              </div>
              <span className="font-bold text-lg text-white tracking-wide" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>SURYA</span>
            </a>
            <p className="text-sm leading-relaxed max-w-xs" style={{ color: '#94A3B8' }}>
              Freelance Graphic Designer & MCA Student from Kerala, India. Creating clean, bold, and visually appealing designs.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-white mb-5" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>Quick Links</h4>
            <nav className="flex flex-col gap-3">
              {quickLinks.map((link) => (
                <a key={link.label} href={link.href} className="text-sm w-fit transition-opacity hover:opacity-80" style={{ color: '#94A3B8' }}>{link.label}</a>
              ))}
            </nav>
          </div>

          {/* Social */}
          <div>
            <h4 className="font-semibold text-white mb-5" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>Connect</h4>
            <div className="flex gap-3 mb-6">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-lg flex items-center justify-center transition-all duration-300"
                  style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', color: '#94A3B8' }}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  aria-label={social.label}
                >
                  {social.custom ? <social.icon size={14} /> : <social.icon size={14} />}
                </motion.a>
              ))}
            </div>
            <p className="text-sm">
              <a href={`mailto:${personalInfo.email}`} className="hover:opacity-80 transition-opacity" style={{ color: '#94A3B8' }}>{personalInfo.email}</a>
            </p>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between gap-4" style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
          <p className="text-xs" style={{ color: '#64748B' }}>© {currentYear} Surya Jith. All rights reserved.</p>
          <p className="text-xs flex items-center gap-1" style={{ color: '#64748B' }}>
            Designed with <Heart size={12} style={{ color: '#00E5FF', fill: '#00E5FF' }} /> by Surya Jith
          </p>
        </div>
      </div>
    </footer>
  );
}
