import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, FileText, Send } from 'lucide-react';
import profilePhoto from '../assets/Maniphoto.jpg';

const words = ['Full Stack Development', 'MERN Stack Applications', 'Big Data Analytics', 'Java Engineering', 'Problem Solving'];

const Hero = () => {
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(100);

  useEffect(() => {
    let timer;
    const fullWord = words[currentWordIndex];

    const handleType = () => {
      if (!isDeleting) {
        // Typing
        setCurrentText(fullWord.substring(0, currentText.length + 1));
        setTypingSpeed(100);

        if (currentText === fullWord) {
          // Pause before deleting
          timer = setTimeout(() => setIsDeleting(true), 2000);
          return;
        }
      } else {
        // Deleting
        setCurrentText(fullWord.substring(0, currentText.length - 1));
        setTypingSpeed(50);

        if (currentText === '') {
          setIsDeleting(false);
          setCurrentWordIndex((prev) => (prev + 1) % words.length);
        }
      }

      timer = setTimeout(handleType, typingSpeed);
    };

    timer = setTimeout(handleType, typingSpeed);
    return () => clearTimeout(timer);
  }, [currentText, isDeleting, currentWordIndex, typingSpeed]);

  const handleScrollTo = (id) => {
    const target = document.querySelector(id);
    if (target) {
      window.scrollTo({
        top: target.offsetTop - 80,
        behavior: 'smooth',
      });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center pt-28 pb-16 overflow-hidden bg-obsidian-darker"
    >
      {/* Background Mesh Gradients */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] rounded-full bg-brand-blue/10 blur-[120px] animate-mesh-1 pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-[350px] h-[350px] rounded-full bg-brand-purple/10 blur-[120px] animate-mesh-2 pointer-events-none" />

      {/* Background Grid Pattern Overlay */}
      <div className="absolute inset-0 bg-grid-pattern opacity-[0.4] mix-blend-overlay pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-b from-obsidian/0 via-obsidian/40 to-obsidian pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10 w-full">
        {/* Intro Text Block */}
        <div className="lg:col-span-7 flex flex-col space-y-6 text-left">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 w-fit"
          >
            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-ping" />
            <span className="text-xs font-semibold text-zinc-300 tracking-wider">AVAILABLE FOR OPPORTUNITIES</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-sm font-bold tracking-widest text-brand-blue uppercase"
          >
            MADINENI MANISANKAR
          </motion.h2>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white leading-[1.1] sm:leading-[1.05]"
          >
            Computer Science <span className="text-gradient-accent">Engineer</span>
          </motion.h1>

          {/* Typing Effect Container */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="text-lg sm:text-2xl font-medium text-zinc-300 h-10 flex items-center"
          >
            <span>Specializing in &nbsp;</span>
            <span className="text-white font-semibold border-b-2 border-brand-blue pb-1 typing-caret">
              {currentText}
            </span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-zinc-400 text-sm sm:text-base leading-relaxed max-w-xl font-light"
          >
            CSE undergraduate specializing in Big Data Analytics at SRM University - AP. Certified MERN stack engineer with expertise in structuring clean, component-based architectures, optimizing API performance, and building premium responsive platforms.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="flex flex-wrap gap-4 pt-4"
          >
            <button
              onClick={() => handleScrollTo('#projects')}
              className="inline-flex items-center space-x-2 px-6 py-3.5 rounded-full text-xs font-semibold uppercase tracking-wider text-white bg-gradient-to-r from-brand-blue to-brand-purple shadow-neon-blue hover:shadow-neon-purple transition-all duration-300 hover:scale-105 group"
            >
              <span>View Case Studies</span>
              <ArrowRight size={14} className="transform group-hover:translate-x-1 transition-transform" />
            </button>

            <button
              onClick={() => handleScrollTo('#contact')}
              className="inline-flex items-center space-x-2 px-6 py-3.5 rounded-full text-xs font-semibold uppercase tracking-wider text-zinc-200 glass-panel hover:text-white transition-all hover:border-white/25 hover:scale-105"
            >
              <span>Let's Discuss</span>
              <Send size={13} />
            </button>
          </motion.div>

          {/* Social icons */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="flex items-center space-x-5 pt-6"
          >
            <a
              href="https://github.com/madinenimanisankar"
              target="_blank"
              rel="noreferrer"
              className="text-zinc-500 hover:text-white transition-colors"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
              </svg>
            </a>
            <a
              href="https://linkedin.com/in/manisankar-madineni"
              target="_blank"
              rel="noreferrer"
              className="text-zinc-500 hover:text-white transition-colors"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
              </svg>
            </a>
            <span className="h-4 w-px bg-white/10" />
            <span className="text-xs font-medium text-zinc-500">Vijayawada, AP, India</span>
          </motion.div>
        </div>

        {/* Headshot Card */}
        <div className="lg:col-span-5 flex justify-center lg:justify-end mt-10 lg:mt-0">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="relative group cursor-pointer"
          >
            {/* Outer glowing decorative outlines */}
            <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-brand-blue to-brand-purple opacity-20 blur-xl group-hover:opacity-40 transition duration-700 animate-pulse-slow" />
            <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-brand-blue via-transparent to-brand-purple opacity-30 border border-brand-blue/30 scale-105 group-hover:scale-110 transition duration-500" />
            
            {/* Main Picture Frame */}
            <div className="relative w-[280px] h-[280px] sm:w-[320px] sm:h-[320px] rounded-2xl overflow-hidden glass-panel border border-white/10 p-2 transform group-hover:scale-[1.02] transition-transform duration-500">
              <img
                src={profilePhoto}
                alt="Madineni Manisankar"
                className="w-full h-full object-cover rounded-xl grayscale-[15%] group-hover:grayscale-0 transition-all duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-obsidian-darker/60 via-transparent to-transparent opacity-60 group-hover:opacity-20 transition-opacity" />
            </div>

            {/* Glowing Corner Accents */}
            <div className="absolute -top-2 -left-2 w-5 h-5 border-t-2 border-l-2 border-brand-blue rounded-tl" />
            <div className="absolute -bottom-2 -right-2 w-5 h-5 border-b-2 border-r-2 border-brand-purple rounded-br" />
          </motion.div>
        </div>
      </div>
      
      {/* Scroll Down Indicator */}
      <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex flex-col items-center space-y-1 opacity-60 hover:opacity-100 cursor-pointer transition-opacity" onClick={() => handleScrollTo('#about')}>
        <span className="text-[10px] tracking-widest text-zinc-500 font-semibold uppercase">Discover</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="h-5 w-3 border border-zinc-500 rounded-full flex justify-center p-1"
        >
          <div className="h-1 w-1 bg-brand-blue rounded-full" />
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
