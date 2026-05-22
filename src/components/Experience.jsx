import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Award, BookOpen, Star, ShieldCheck } from 'lucide-react';

const timelineData = [
  {
    type: 'certification',
    title: 'MERN Stack Development Certification',
    organization: 'GeeksforGeeks',
    period: 'Jan. 2025 – May 2025',
    icon: <Award className="text-brand-purple" size={18} />,
    details: [
      'Comprehensive specialization covering MongoDB, Express.js, ReactJS, and Node.js backend integration.',
      'Developed dynamic responsive single-page platforms, utilizing complex routing strategies and Context API state controls.',
      'Completed multiple technical certifications covering REST API development and data storage schemas.',
    ],
  },
  {
    type: 'education',
    title: 'B.Tech in Computer Science and Engineering',
    organization: 'SRM University - Andhra Pradesh',
    period: 'Aug. 2023 – May 2027 (Expected)',
    icon: <BookOpen className="text-brand-blue" size={18} />,
    details: [
      'Specializing in Big Data Analytics with core focus on massive dataset structures, query optimization, and cluster systems.',
      'Maintained a stellar Academic CGPA: 8.15 / 10.00.',
      'Rigorous academic coursework in Data Structures & Algorithms, Database Management Systems (DBMS), Operating Systems, and Computer Networks.',
    ],
  },
];

const Experience = () => {
  return (
    <section id="experience" className="py-24 relative bg-obsidian-darker border-b border-white/5">
      {/* Background patterns */}
      <div className="absolute inset-0 bg-grid-pattern opacity-[0.03] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Title */}
        <div className="flex flex-col items-center text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.5 }}
            className="text-xs font-semibold uppercase tracking-widest text-brand-purple px-3 py-1 rounded-full bg-brand-purple/10 border border-brand-purple/20"
          >
            Academic & Industry Milestones
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl sm:text-4xl font-extrabold tracking-tight mt-4 text-white"
          >
            Timeline & <span className="text-gradient-accent">Credentials</span>
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: '60px' }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="h-1 bg-gradient-to-r from-brand-blue to-brand-purple mt-4 rounded-full"
          />
        </div>

        {/* Timeline Path */}
        <div className="relative max-w-4xl mx-auto mt-12">
          {/* Vertical line indicator */}
          <div className="absolute left-4 sm:left-1/2 top-0 bottom-0 w-0.5 bg-white/10 -translate-x-1/2" />

          {/* Timeline Nodes */}
          <div className="space-y-12">
            {timelineData.map((item, index) => {
              const isEven = index % 2 === 0;

              return (
                <div key={item.title} className="relative flex flex-col sm:flex-row items-start sm:items-center justify-between">
                  {/* Timeline Glowing Node Dot */}
                  <div className="absolute left-4 sm:left-1/2 transform -translate-x-1/2 z-10 flex items-center justify-center w-8 h-8 rounded-full bg-obsidian border border-white/20 shadow-neon-blue group-hover:scale-110 transition-transform">
                    {item.icon}
                  </div>

                  {/* Left Column Spacer / Card */}
                  <div className={`w-full sm:w-[45%] pl-12 sm:pl-0 ${isEven ? 'sm:text-right' : 'sm:order-2 text-left'}`}>
                    {isEven && (
                      <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="glass-panel p-6 rounded-2xl border border-white/5 hover-glow-card"
                      >
                        <div className="flex items-center space-x-2 justify-start sm:justify-end text-brand-purple mb-2">
                          <Calendar size={13} />
                          <span className="text-[10px] font-bold tracking-widest uppercase">{item.period}</span>
                        </div>
                        <h3 className="text-lg font-bold text-white tracking-tight">{item.title}</h3>
                        <h4 className="text-xs text-brand-blue font-semibold mt-1">{item.organization}</h4>
                        
                        <ul className="mt-4 space-y-2 text-left text-xs text-zinc-400 font-light list-disc pl-4 leading-relaxed">
                          {item.details.map((detail) => (
                            <li key={detail}>{detail}</li>
                          ))}
                        </ul>
                      </motion.div>
                    )}
                  </div>

                  {/* Spacer for clean grid spacing */}
                  <div className="hidden sm:block w-[5%]" />

                  {/* Right Column Spacer / Card */}
                  <div className={`w-full sm:w-[45%] pl-12 sm:pl-0 ${!isEven ? 'text-left' : 'sm:order-1 text-left'}`}>
                    {!isEven && (
                      <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="glass-panel p-6 rounded-2xl border border-white/5 hover-glow-card"
                      >
                        <div className="flex items-center space-x-2 text-brand-blue mb-2">
                          <Calendar size={13} />
                          <span className="text-[10px] font-bold tracking-widest uppercase">{item.period}</span>
                        </div>
                        <h3 className="text-lg font-bold text-white tracking-tight">{item.title}</h3>
                        <h4 className="text-xs text-brand-purple font-semibold mt-1">{item.organization}</h4>

                        <ul className="mt-4 space-y-2 text-xs text-zinc-400 font-light list-disc pl-4 leading-relaxed">
                          {item.details.map((detail) => (
                            <li key={detail}>{detail}</li>
                          ))}
                        </ul>
                      </motion.div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
