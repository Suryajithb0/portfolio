import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useMousePosition } from './hooks/useMousePosition';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import FloatingContact from './components/layout/FloatingContact';
import Hero from './components/sections/Hero';
import About from './components/sections/About';
import Skills from './components/sections/Skills';
import Portfolio from './components/sections/Portfolio';
import Services from './components/sections/Services';

import Contact from './components/sections/Contact';

function LoadingScreen({ onComplete }) {
  useEffect(() => {
    const timer = setTimeout(onComplete, 2200);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <motion.div
      className="loading-screen"
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6, ease: 'easeInOut' }}
    >
      <motion.div
        className="loading-logo"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
      >
        SU
      </motion.div>
      <div className="loading-bar-container">
        <div className="loading-bar" />
      </div>
      <motion.p
        className="mt-4 text-xs text-text-muted font-body tracking-[0.3em] uppercase"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        Loading Experience
      </motion.p>
    </motion.div>
  );
}

function CursorGlow() {
  const { x, y } = useMousePosition();

  return (
    <div
      className="cursor-glow hidden md:block"
      style={{ left: x, top: y }}
    />
  );
}

export default function App() {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <div className="relative bg-bg min-h-screen">
      {/* Loading Screen */}
      <AnimatePresence mode="wait">
        {isLoading && <LoadingScreen onComplete={() => setIsLoading(false)} />}
      </AnimatePresence>

      {/* Cursor Glow Effect */}
      <CursorGlow />

      {/* Main Content */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: isLoading ? 0 : 1 }}
        transition={{ duration: 0.8, delay: 0.2 }}
      >
        <Navbar />

        <main>
          <Hero />
          <div className="section-divider" />
          <About />
          <div className="section-divider" />
          <Skills />
          <div className="section-divider" />
          <Portfolio />
          <div className="section-divider" />
          <Services />
          <div className="section-divider" />
          <Contact />
        </main>

        <Footer />
        <FloatingContact />
      </motion.div>
    </div>
  );
}
