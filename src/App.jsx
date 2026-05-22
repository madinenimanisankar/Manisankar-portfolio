import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// Component Imports
import Navbar from './components/Navbar';
import ParticlesBackground from './components/ParticlesBackground';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import CodingProfiles from './components/CodingProfiles';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate premium entry loading animation delay
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1600);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      {/* Vercel-style loading screen entry animation */}
      <AnimatePresence mode="wait">
        {loading && (
          <motion.div
            key="loader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: 'easeInOut' }}
            className="fixed inset-0 z-[999] flex flex-col items-center justify-center bg-obsidian-darker"
          >
            <div className="flex flex-col items-center space-y-4">
              {/* Premium geometric loading icon */}
              <motion.div
                initial={{ rotate: 0, scale: 0.8, opacity: 0 }}
                animate={{ rotate: 360, scale: 1, opacity: 1 }}
                transition={{ duration: 1.2, ease: 'circOut' }}
                className="w-12 h-12 border-2 border-brand-blue border-t-brand-purple rounded-full"
              />
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="flex items-center space-x-1.5 text-lg font-bold text-white tracking-widest uppercase font-sans"
              >
                <span>MANISANKAR</span>
                <span className="h-2 w-2 rounded-full bg-brand-blue animate-pulse" />
              </motion.div>
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: '120px' }}
                transition={{ duration: 1, delay: 0.3 }}
                className="h-[1px] bg-gradient-to-r from-brand-blue via-brand-purple to-brand-cyan mt-2"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main app layout wrapper */}
      {!loading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="relative min-h-screen w-full bg-obsidian overflow-hidden selection:bg-brand-blue/35 selection:text-white"
        >
          {/* Performance-optimized canvas background particles */}
          <ParticlesBackground />

          {/* Sticky Navbar header */}
          <Navbar />

          {/* Section views */}
          <main className="relative z-10">
            <Hero />
            <About />
            <Skills />
            <Projects />
            <Experience />
            <CodingProfiles />
            <Contact />
          </main>

          {/* Minimal footer */}
          <Footer />
        </motion.div>
      )}
    </>
  );
}

export default App;
