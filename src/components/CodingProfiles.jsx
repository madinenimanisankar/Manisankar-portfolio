import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';

const profiles = [
  {
    name: 'GitHub',
    role: 'Open Source & Projects',
    link: 'https://github.com/madinenimanisankar',
    accent: '#24292e',
    glowColor: 'rgba(255, 255, 255, 0.05)',
    details:
      '10+ repositories, including production React applications, full stack architectures, and custom hooks structures.',
    stat: 'Active Contributions',
    icon: (
      <svg
        className="w-8 h-8 text-white"
        viewBox="0 0 24 24"
        fill="currentColor"
      >
        <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
      </svg>
    ),
  },

  {
    name: 'LinkedIn',
    role: 'Professional Network',
    link: 'https://linkedin.com/in/manisankar-madineni',
    accent: '#0077b5',
    glowColor: 'rgba(0, 119, 181, 0.15)',
    details:
      'Connecting with software engineers, database admins, and tech recruiters. Open for professional collaborations.',
    stat: 'Verified Student',
    icon: (
      <svg
        className="w-8 h-8 text-[#0077b5]"
        viewBox="0 0 24 24"
        fill="currentColor"
      >
        <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
      </svg>
    ),
  },
];

const CodingProfiles = () => {
  return (
    <section
      id="profiles"
      className="py-24 relative bg-obsidian border-b border-white/5"
    >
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
            Professional Profiles
          </motion.span>

          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl sm:text-4xl font-extrabold tracking-tight mt-4 text-white"
          >
            Online <span className="text-gradient-accent">Presence</span>
          </motion.h2>

          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: '60px' }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="h-1 bg-gradient-to-r from-brand-blue to-brand-purple mt-4 rounded-full"
          />
        </div>

        {/* Profiles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {profiles.map((profile, index) => (
            <motion.div
              key={profile.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass-panel p-6 rounded-2xl border border-white/5 hover-glow-card relative group flex flex-col justify-between"
              style={{
                '--hover-glow-color': profile.glowColor,
              }}
            >
              <div>
                {/* Header */}
                <div className="flex justify-between items-start mb-6">
                  <div className="p-3 bg-white/5 rounded-xl border border-white/10 group-hover:scale-105 transition-transform duration-300">
                    {profile.icon}
                  </div>

                  <a
                    href={profile.link}
                    target="_blank"
                    rel="noreferrer"
                    className="p-2 text-zinc-400 hover:text-white rounded-full bg-white/5 border border-white/5 hover:border-white/10 transition-colors"
                  >
                    <ExternalLink size={14} />
                  </a>
                </div>

                <h3 className="text-lg font-bold text-white tracking-tight">
                  {profile.name}
                </h3>

                <h4 className="text-xs text-zinc-500 font-medium mt-0.5">
                  {profile.role}
                </h4>

                <p className="text-xs text-zinc-400 font-light mt-4 leading-relaxed">
                  {profile.details}
                </p>
              </div>

              {/* Bottom Badge */}
              <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between">
                <span className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">
                  Status
                </span>

                <span
                  className="text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded"
                  style={{
                    backgroundColor: `${profile.accent}15`,
                    color:
                      profile.accent === '#24292e'
                        ? '#ffffff'
                        : profile.accent,
                    border: `1px solid ${profile.accent}30`,
                  }}
                >
                  {profile.stat}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CodingProfiles;