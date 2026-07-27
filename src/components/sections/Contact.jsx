import { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, MapPin, Phone, Mail, Linkedin, Instagram, Github } from 'lucide-react';
import SectionHeading from '../ui/SectionHeading';
import GlowButton from '../ui/GlowButton';
import { personalInfo } from '../../data/content';

function BehanceIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M22 7h-7V5h7v2zm1.726 10c-.442 1.297-2.029 3-5.101 3-3.074 0-5.564-1.729-5.564-5.675 0-3.91 2.325-5.92 5.466-5.92 3.082 0 4.964 1.782 5.375 4.426.078.506.109 1.188.095 2.14H15.97c.13 3.211 3.483 3.312 4.588 2.029h3.168zm-7.686-4h4.965c-.105-1.547-1.136-2.219-2.477-2.219-1.466 0-2.277.768-2.488 2.219zm-9.574 6.988H0V5.021h6.953c5.476.081 5.58 5.444 2.72 6.906 3.461 1.26 3.577 6.053-2.207 7.061zM2.928 8.99v3.009h3.661c1.968 0 2.256-1.504 2.256-1.504C8.845 8.99 7.591 8.99 6.589 8.99H2.928zm3.695 5.091H2.928v3.275h3.695c2.108 0 2.384-1.646 2.384-1.646 0-1.629-1.383-1.629-2.384-1.629z"/>
    </svg>
  );
}

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
};

const contactDetails = [
  { icon: Mail, label: 'Email', value: personalInfo.email, href: `mailto:${personalInfo.email}` },
  { icon: Phone, label: 'Phone', value: personalInfo.phone, href: `tel:${personalInfo.phone.replace(/\s/g, '')}` },
  { icon: MapPin, label: 'Location', value: personalInfo.location },
];

const socialLinks = [
  { icon: Linkedin, href: personalInfo.social.linkedin, label: 'LinkedIn' },
  { icon: Instagram, href: personalInfo.social.instagram, label: 'Instagram' },
  { icon: BehanceIcon, href: personalInfo.social.behance, label: 'Behance', custom: true },
  { icon: Github, href: personalInfo.social.github, label: 'GitHub' },
];

const inputStyle = {
  width: '100%',
  padding: '0.875rem 1.25rem',
  background: 'rgba(255,255,255,0.04)',
  border: '1px solid rgba(255,255,255,0.08)',
  borderRadius: '0.75rem',
  color: '#FFFFFF',
  fontFamily: "'Poppins', sans-serif",
  fontSize: '0.875rem',
  outline: 'none',
  transition: 'all 0.3s',
};

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e) => setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 4000);
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <section id="contact" className="px-6 md:px-8" style={{ paddingTop: '7rem', paddingBottom: '7rem' }}>
      <div className="max-w-6xl mx-auto">
        <SectionHeading subtitle="Get In Touch" title="Let's Work Together" />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 lg:gap-20">
          {/* Left */}
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={{ visible: { transition: { staggerChildren: 0.1 } } }}>
            <motion.p className="text-lg leading-[1.9] mb-10" style={{ color: '#94A3B8' }} variants={fadeUp}>
              Have an idea in mind? Whether you need a brand identity, thumbnails, or a complete UI design, I'd love to hear from you. Let's bring your vision to life!
            </motion.p>

            <div className="space-y-5 mb-10">
              {contactDetails.map((item) => (
                <motion.div
                  key={item.label}
                  className="flex items-center gap-5 p-5 rounded-xl transition-all duration-300"
                  style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.08)' }}
                  variants={fadeUp}
                >
                  <div className="w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: 'rgba(0,229,255,0.08)' }}>
                    <item.icon size={20} style={{ color: '#00E5FF' }} />
                  </div>
                  <div>
                    <span className="text-xs uppercase tracking-wider block mb-1" style={{ color: '#64748B' }}>{item.label}</span>
                    {item.href ? (
                      <a href={item.href} className="block text-white text-sm hover:opacity-80 transition-opacity">{item.value}</a>
                    ) : (
                      <p className="text-white text-sm">{item.value}</p>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.div variants={fadeUp}>
              <h4 className="font-semibold text-white mb-5 text-lg" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>Follow Me</h4>
              <div className="flex gap-4">
                {socialLinks.map((social) => (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-11 h-11 rounded-lg flex items-center justify-center transition-all duration-300"
                    style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', color: '#94A3B8' }}
                    whileHover={{ scale: 1.1, color: '#00E5FF' }}
                    whileTap={{ scale: 0.95 }}
                    aria-label={social.label}
                  >
                    {social.custom ? <social.icon size={18} /> : <social.icon size={18} />}
                  </motion.a>
                ))}
              </div>
            </motion.div>

            <motion.div className="mt-10 map-container" style={{ height: '240px' }} variants={fadeUp}>
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d501725.3380631947!2d76.0!3d10.85!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3b0812fceaa1e1a7%3A0x61d4acb1e3d3e0c!2sKerala!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                width="100%" height="100%" style={{ border: 0 }} allowFullScreen="" loading="lazy" referrerPolicy="no-referrer-when-downgrade" title="Location Map"
              />
            </motion.div>
          </motion.div>

          {/* Right — Form */}
          <motion.form
            className="rounded-2xl p-8 md:p-10 h-fit"
            style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.08)', backdropFilter: 'blur(20px)' }}
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="mb-6">
              <label className="block text-sm font-medium mb-2.5" style={{ color: '#94A3B8' }}>Full Name</label>
              <input type="text" name="name" value={formData.name} onChange={handleChange} required placeholder="John Doe" style={inputStyle}
                onFocus={(e) => { e.target.style.borderColor = 'rgba(0,229,255,0.5)'; e.target.style.boxShadow = '0 0 15px rgba(0,229,255,0.08)'; }}
                onBlur={(e) => { e.target.style.borderColor = 'rgba(255,255,255,0.08)'; e.target.style.boxShadow = 'none'; }}
              />
            </div>
            <div className="mb-6">
              <label className="block text-sm font-medium mb-2.5" style={{ color: '#94A3B8' }}>Email Address</label>
              <input type="email" name="email" value={formData.email} onChange={handleChange} required placeholder="john@example.com" style={inputStyle}
                onFocus={(e) => { e.target.style.borderColor = 'rgba(0,229,255,0.5)'; e.target.style.boxShadow = '0 0 15px rgba(0,229,255,0.08)'; }}
                onBlur={(e) => { e.target.style.borderColor = 'rgba(255,255,255,0.08)'; e.target.style.boxShadow = 'none'; }}
              />
            </div>
            <div className="mb-6">
              <label className="block text-sm font-medium mb-2.5" style={{ color: '#94A3B8' }}>Subject</label>
              <input type="text" name="subject" value={formData.subject} onChange={handleChange} required placeholder="Brand Design Inquiry" style={inputStyle}
                onFocus={(e) => { e.target.style.borderColor = 'rgba(0,229,255,0.5)'; e.target.style.boxShadow = '0 0 15px rgba(0,229,255,0.08)'; }}
                onBlur={(e) => { e.target.style.borderColor = 'rgba(255,255,255,0.08)'; e.target.style.boxShadow = 'none'; }}
              />
            </div>
            <div className="mb-8">
              <label className="block text-sm font-medium mb-2.5" style={{ color: '#94A3B8' }}>Your Message</label>
              <textarea name="message" value={formData.message} onChange={handleChange} required rows={6} placeholder="Tell me about your project..." style={{ ...inputStyle, resize: 'none' }}
                onFocus={(e) => { e.target.style.borderColor = 'rgba(0,229,255,0.5)'; e.target.style.boxShadow = '0 0 15px rgba(0,229,255,0.08)'; }}
                onBlur={(e) => { e.target.style.borderColor = 'rgba(255,255,255,0.08)'; e.target.style.boxShadow = 'none'; }}
              />
            </div>

            {!isSubmitted ? (
              <GlowButton variant="primary" icon={Send} className="w-full justify-center" onClick={handleSubmit}>Send Message</GlowButton>
            ) : (
              <motion.div className="text-center py-5 font-medium text-lg" style={{ color: '#00E5FF' }} initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}>
                ✓ Message sent! I'll get back to you soon.
              </motion.div>
            )}
          </motion.form>
        </div>
      </div>
    </section>
  );
}
