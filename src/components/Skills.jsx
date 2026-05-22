import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Layout, Server, Database, Library, Terminal, ShieldAlert } from 'lucide-react';

const skillCategories = [
  {
    title: 'Programming Languages',
    icon: <Code2 className="text-brand-blue" size={20} />,
    skills: [
      { name: 'Java (Core & OOPs)' },
      { name: 'JavaScript (ES6+)' },
      { name: 'HTML5 / CSS3' }
    ]
  },
  {
    title: 'Frontend Tech',
    icon: <Layout className="text-brand-purple" size={20} />,
    skills: [
      { name: 'ReactJS' },
      { name: 'Bootstrap' },
      { name: 'Tailwind CSS' },
      { name: 'Context API' }
    ]
  },
  {
    title: 'Backend Tech',
    icon: <Server className="text-brand-cyan" size={20} />,
    skills: [
      { name: 'Node.js' },
      { name: 'Express.js' },
      { name: 'REST APIs' }
    ]
  },
  {
    title: 'Databases & Analytics',
    icon: <Database className="text-emerald-400" size={20} />,
    skills: [
      { name: 'MongoDB' },
      { name: 'DBMS / SQL' },
    ]
  },
  {
    title: 'Core CS Subjects',
    icon: <Library className="text-amber-400" size={20} />,
    skills: [
      { name: 'Data Structures & Algorithms' },
      { name: 'Operating Systems'},
      { name: 'Computer Networks'}
    ]
  },
  {
    title: 'Tools & Platforms',
    icon: <Terminal className="text-rose-400" size={20} />,
    skills: [
      { name: 'Git',},
      { name: 'GitHub',  },
      { name: 'VS Code',  },
      { name: 'Local Storage API' }
    ]
  }
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: 'spring',
      stiffness: 100,
      damping: 15
    }
  }
};

const Skills = () => {
  return (
    <section id="skills" className="py-24 relative bg-obsidian-darker border-b border-white/5">
      {/* Background glowing sphere */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-brand-purple/5 blur-[150px] pointer-events-none" />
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
            Technical Capability
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl sm:text-4xl font-extrabold tracking-tight mt-4 text-white"
          >
            Core Skill <span className="text-gradient-accent">Landscape</span>
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: '60px' }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="h-1 bg-gradient-to-r from-brand-blue to-brand-purple mt-4 rounded-full"
          />
        </div>

        {/* Skills Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {skillCategories.map((category) => (
            <motion.div
              key={category.title}
              variants={cardVariants}
              className="glass-panel p-6 rounded-2xl border border-white/5 hover-glow-card relative group flex flex-col justify-between"
            >
              <div>
                {/* Category Header */}
                <div className="flex items-center space-x-3 mb-6">
                  <div className="p-2.5 bg-white/5 border border-white/10 rounded-xl">
                    {category.icon}
                  </div>
                  <h3 className="font-bold text-white tracking-wide text-sm sm:text-base">{category.title}</h3>
                </div>

                {/* Skills Badges list */}
                <div className="flex flex-col space-y-3">
                  {category.skills.map((skill) => (
                    <div
                      key={skill.name}
                      className="flex items-center justify-between p-3 rounded-xl bg-white/0 border border-white/0 hover:bg-white/5 hover:border-white/5 transition-all duration-300"
                    >
                      <span className="text-xs font-semibold text-zinc-300 tracking-wide">{skill.name}</span>
                      <span className="text-[10px] font-bold tracking-widest text-brand-blue uppercase px-2 py-0.5 rounded bg-brand-blue/10 border border-brand-blue/20">
                        {skill.level}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
              
              {/* Subtle background decoration accent lines */}
              <div className="h-0.5 w-0 bg-gradient-to-r from-brand-blue to-brand-purple absolute bottom-0 left-0 right-0 group-hover:w-full transition-all duration-500 rounded-b-2xl" />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
