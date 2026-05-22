import React from 'react';
import { motion } from 'framer-motion';
import { Award, BookOpen, BrainCircuit, Code, Users } from 'lucide-react';

const traits = [
  {
    icon: <BrainCircuit className="text-brand-blue" size={24} />,
    title: 'Advanced Problem Solving',
    description: 'Strong analytical skills anchored by a solid foundation in Data Structures and Algorithms (DSA). Passionate about decoding complex logic and writing clean, scalable solutions.',
  },
  {
    icon: <Users className="text-brand-purple" size={24} />,
    title: 'Collaborative Teamwork',
    description: 'An active contributor in cross-functional projects. Experienced in coordinating version controls (Git/GitHub) and aligning components with product timelines.',
  },
  {
    icon: <Code className="text-brand-cyan" size={24} />,
    title: 'Full-Stack Development',
    description: 'Specialized in the MERN Stack. Enthusiastic about engineering robust backends (NodeJS, ExpressJS) and interactive, responsive frontends (ReactJS).',
  },
];

const About = () => {
  return (
    <section id="about" className="py-24 relative bg-obsidian border-b border-white/5">
      {/* Subtle grid lines background overlay */}
      <div className="absolute inset-0 bg-grid-pattern opacity-[0.02] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Title */}
        <div className="flex flex-col items-center text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.5 }}
            className="text-xs font-semibold uppercase tracking-widest text-brand-blue px-3 py-1 rounded-full bg-brand-blue/10 border border-brand-blue/20"
          >
            Engineering Foundation
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl sm:text-4xl font-extrabold tracking-tight mt-4 text-white"
          >
            About <span className="text-gradient-accent">Me</span>
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: '60px' }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="h-1 bg-gradient-to-r from-brand-blue to-brand-purple mt-4 rounded-full"
          />
        </div>

        {/* Contents Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Main Professional Bio Column */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 flex flex-col space-y-6"
          >
            <h3 className="text-2xl font-bold text-white tracking-tight">
              Bridging the gap between software complexity and user-centric efficiency.
            </h3>
            <p className="text-zinc-400 font-light leading-relaxed text-sm sm:text-base">
              I am a dedicated Computer Science and Engineering undergraduate specializing in **Big Data Analytics** at **SRM University - Andhra Pradesh**. Fueled by a passion for creating high-performance software, I enjoy translating complex business problem statements into fully functional applications.
            </p>
            <p className="text-zinc-400 font-light leading-relaxed text-sm sm:text-base">
              Through my certifications and projects, I have developed a strong mastery of modern frontend development, state management, role-based protection routes, and database optimization. I continuously seek opportunities to apply software engineering principles to solve real-world challenges.
            </p>

            {/* University Details Card */}
            <div className="glass-panel p-6 rounded-2xl border border-white/5 relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-8 opacity-[0.03] text-brand-blue group-hover:scale-110 transition-transform duration-500 pointer-events-none">
                <BookOpen size={120} />
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="p-3 bg-brand-blue/10 border border-brand-blue/20 rounded-xl text-brand-blue">
                  <BookOpen size={20} />
                </div>
                <div>
                  <span className="text-[10px] uppercase font-bold text-brand-blue tracking-widest">Education Pathway</span>
                  <h4 className="text-lg font-bold text-white mt-1">SRM University - Andhra Pradesh</h4>
                  <p className="text-xs text-zinc-300 font-medium mt-1">
                    B.Tech in Computer Science and Engineering
                  </p>
                  <p className="text-xs text-zinc-400 font-light mt-0.5">
                    Specialization in Big Data Analytics (Aug. 2023 – May 2027)
                  </p>
                  
                  <div className="flex items-center space-x-4 mt-4">
                    <div className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 flex items-center space-x-2">
                      <span className="text-xs text-zinc-400 font-light">CGPA:</span>
                      <span className="text-xs text-emerald-400 font-bold">8.15 / 10.00</span>
                    </div>
                    <div className="px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 flex items-center space-x-2">
                      <span className="text-xs text-zinc-400 font-light">Location:</span>
                      <span className="text-xs text-zinc-300">Vijayawada, India</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Key Traits & Strengths Column */}
          <div className="lg:col-span-5 flex flex-col space-y-4">
            <h4 className="text-sm font-bold tracking-widest text-zinc-400 uppercase mb-2">Core Pillars of Excellence</h4>
            {traits.map((trait, index) => (
              <motion.div
                key={trait.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="glass-panel p-5 rounded-2xl hover-glow-card flex space-x-4 items-start border border-white/5"
              >
                <div className="p-3.5 bg-white/5 border border-white/10 rounded-2xl flex-shrink-0">
                  {trait.icon}
                </div>
                <div className="flex flex-col space-y-1">
                  <h5 className="font-bold text-white text-sm sm:text-base">{trait.title}</h5>
                  <p className="text-xs text-zinc-400 leading-relaxed font-light">{trait.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
