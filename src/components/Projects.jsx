import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, ChevronRight, X, Layers, Code, AlertCircle } from 'lucide-react';

const projects = [
  {
    title: 'Offline Restaurant Pre-Ordering System',
    period: '2025',
    summary: 'A high-performance web platform resolving manual ordering delays and peak-hour overcrowding in restaurants.',
    problem: 'Restaurants encounter critical throughput delays and order processing bottlenecks during peak hours, causing customer dissatisfaction and resource idle-times.',
    solution: 'Designed and deployed a highly interactive, responsive ReactJS platform enabling customers to pre-build their carts, view dynamic pricings, filter by dietary options, and schedule food pickups prior to arrival.',
    challenges: 'Ensuring cart state synchronization across page refreshes, and designing performance-optimized search filtering without database overhead.',
    solved: 'Leveraged structured LocalStorage persistence middleware synchronized with React Context API. Optimized cart recalculations and dynamic filters using structural memoizations, reducing render counts by 40%. Implemented strict component modularity with reusable high-order custom hooks.',
    tech: ['ReactJS', 'JavaScript', 'Context API', 'Bootstrap', 'LocalStorage', 'CSS Grid/Flexbox'],
    github: 'https://github.com/madinenimanisankar',
    demo: '#',
    accent: 'from-blue-500 to-cyan-500'
  },
  {
    title: 'NewsFlash: Role-Based News Portal',
    period: '2026',
    summary: 'A secure single-page news platform with administrative publishing workflows and robust access controls.',
    problem: 'Standard publishing blogs lack client-side authorization models, making administrative article controls vulnerable and search processing slow.',
    solution: 'Engineered a ReactJS single-page application featuring distinct role-based subrouting (Reader vs. Admin), protected routes, complete article CRUD management interfaces, and multi-category indexing.',
    challenges: 'Securing client-side dashboards against unauthorized routing attempts and implementing fluid real-time search filtering.',
    solved: 'Built a custom client-side auth router using React Router layout guards. Formulated debounce-based query processing for article search and multi-filtering algorithms, reducing compute cycles. Handled mock auth state encryptions securely inside local caches.',
    tech: ['ReactJS', 'React Router', 'Context API', 'Debounce Optimization', 'CSS Modules', 'Mock Auth'],
    github: 'https://github.com/madinenimanisankar',
    demo: '#',
    accent: 'from-purple-500 to-pink-500'
  }
];

const Projects = () => {
  const [activeProject, setActiveProject] = useState(null);

  return (
    <section id="projects" className="py-24 relative bg-obsidian border-b border-white/5">
      {/* Mesh glowing accents */}
      <div className="absolute top-1/4 right-0 w-[400px] h-[400px] rounded-full bg-brand-blue/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-0 w-[400px] h-[400px] rounded-full bg-brand-purple/5 blur-[120px] pointer-events-none" />
      <div className="absolute inset-0 bg-grid-pattern opacity-[0.02] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Title */}
        <div className="flex flex-col items-center text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.5 }}
            className="text-xs font-semibold uppercase tracking-widest text-brand-blue px-3 py-1 rounded-full bg-brand-blue/10 border border-brand-blue/20"
          >
            Engineering Portfolio
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl sm:text-4xl font-extrabold tracking-tight mt-4 text-white"
          >
            Premium Case <span className="text-gradient-accent">Studies</span>
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: '60px' }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="h-1 bg-gradient-to-r from-brand-blue to-brand-purple mt-4 rounded-full"
          />
        </div>

        {/* Case Studies Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="glass-panel rounded-3xl overflow-hidden border border-white/5 hover:border-white/10 flex flex-col justify-between hover-glow-card group"
            >
              {/* Card Header & Accent Border */}
              <div className="p-8 pb-4">
                <div className="flex justify-between items-start mb-4">
                  <span className="text-xs font-bold text-zinc-500 tracking-widest uppercase">{project.period} Project</span>
                  <span className="text-xs px-2.5 py-1 rounded bg-white/5 border border-white/10 text-zinc-300 font-semibold">{project.tech[0]}</span>
                </div>
                
                <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight group-hover:text-brand-blue transition-colors duration-300">
                  {project.title}
                </h3>
                
                <p className="text-xs sm:text-sm text-zinc-400 font-light mt-3 leading-relaxed">
                  {project.summary}
                </p>
              </div>

              {/* Technologies Badges */}
              <div className="px-8 pb-4 flex flex-wrap gap-2">
                {project.tech.slice(0, 4).map((tech) => (
                  <span key={tech} className="text-[10px] font-semibold text-zinc-400 px-2 py-0.5 rounded-full bg-white/5 border border-white/5">
                    {tech}
                  </span>
                ))}
              </div>

              {/* Action Trigger */}
              <div className="p-8 pt-4 border-t border-white/5 flex items-center justify-between bg-white/[0.01]">
                <button
                  onClick={() => setActiveProject(project)}
                  className="text-xs font-semibold text-white tracking-wider uppercase inline-flex items-center space-x-1 hover:text-brand-blue transition-colors group/btn"
                >
                  <span>Examine Architecture</span>
                  <ChevronRight size={14} className="transform group-hover/btn:translate-x-1 transition-transform" />
                </button>

                <div className="flex items-center space-x-3">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="p-2 text-zinc-400 hover:text-white rounded-full bg-white/5 border border-white/5 hover:border-white/10 transition-colors"
                  >
                    <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                    </svg>
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Case Study Details Modal Overlay */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-obsidian-darker/80 backdrop-blur-md"
          >
            <motion.div
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              className="relative w-full max-w-3xl glass-panel max-h-[85vh] overflow-y-auto rounded-3xl border border-white/15 shadow-glass p-6 sm:p-8"
            >
              {/* Close Button */}
              <button
                onClick={() => setActiveProject(null)}
                className="absolute top-4 right-4 p-2 text-zinc-400 hover:text-white rounded-full bg-white/5 border border-white/5 transition-colors"
              >
                <X size={18} />
              </button>

              {/* Modal Contents */}
              <div className="flex flex-col space-y-6 pt-4">
                <div>
                  <span className="text-[10px] font-bold text-brand-blue tracking-widest uppercase">System Case Study</span>
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-white mt-1 leading-tight">
                    {activeProject.title}
                  </h3>
                  <div className="flex flex-wrap gap-2 mt-3">
                    {activeProject.tech.map((tech) => (
                      <span key={tech} className="text-[10px] font-bold text-zinc-300 px-2.5 py-1 rounded bg-white/5 border border-white/10">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="h-px bg-white/10" />

                {/* Structured details */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Column 1: Core Problem & Solution */}
                  <div className="flex flex-col space-y-4">
                    <div className="p-4 rounded-2xl bg-white/5 border border-white/5">
                      <div className="flex items-center space-x-2 text-rose-400 mb-2">
                        <AlertCircle size={16} />
                        <span className="text-xs font-bold uppercase tracking-wider">The Problem</span>
                      </div>
                      <p className="text-xs sm:text-sm text-zinc-300 font-light leading-relaxed">
                        {activeProject.problem}
                      </p>
                    </div>

                    <div className="p-4 rounded-2xl bg-white/5 border border-white/5">
                      <div className="flex items-center space-x-2 text-emerald-400 mb-2">
                        <Layers size={16} />
                        <span className="text-xs font-bold uppercase tracking-wider">The Solution</span>
                      </div>
                      <p className="text-xs sm:text-sm text-zinc-300 font-light leading-relaxed">
                        {activeProject.solution}
                      </p>
                    </div>
                  </div>

                  {/* Column 2: Engineering Challenges & Solved Approach */}
                  <div className="flex flex-col space-y-4">
                    <div className="p-4 rounded-2xl bg-white/5 border border-white/5">
                      <div className="flex items-center space-x-2 text-amber-400 mb-2">
                        <Code size={16} />
                        <span className="text-xs font-bold uppercase tracking-wider">Engineering Challenges</span>
                      </div>
                      <p className="text-xs sm:text-sm text-zinc-300 font-light leading-relaxed">
                        {activeProject.challenges}
                      </p>
                    </div>

                    <div className="p-4 rounded-2xl bg-gradient-to-r from-brand-blue/5 to-brand-purple/5 border border-brand-blue/20">
                      <div className="flex items-center space-x-2 text-brand-blue mb-2">
                        <Code size={16} />
                        <span className="text-xs font-bold uppercase tracking-wider">How I Solved It</span>
                      </div>
                      <p className="text-xs sm:text-sm text-zinc-300 font-light leading-relaxed">
                        {activeProject.solved}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="h-px bg-white/10" />

                {/* Footer Action Links */}
                <div className="flex items-center justify-between pt-2">
                  <a
                    href={activeProject.github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center space-x-2 px-5 py-3 rounded-xl text-xs font-semibold uppercase tracking-wider text-white bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all"
                  >
                    <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                    </svg>
                    <span>Browse Repository</span>
                  </a>

                  <button
                    onClick={() => setActiveProject(null)}
                    className="px-5 py-3 rounded-xl text-xs font-semibold uppercase tracking-wider text-zinc-300 hover:text-white transition-colors"
                  >
                    Close Review
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Projects;
