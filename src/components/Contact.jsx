import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Phone, MapPin, Send, CheckCircle, AlertTriangle } from 'lucide-react';

const Contact = () => {
  const [formState, setFormState] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState('idle'); // idle, sending, success, error

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formState.name || !formState.email || !formState.message) {
      setStatus('error');
      setTimeout(() => setStatus('idle'), 3000);
      return;
    }

    setStatus('sending');

    // Simulate sending message API
    setTimeout(() => {
      setStatus('success');
      setFormState({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setStatus('idle'), 5000);
    }, 1800);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <section id="contact" className="py-24 relative bg-obsidian-darker">
      {/* Background glowing spheres */}
      <div className="absolute bottom-0 right-0 w-[350px] h-[350px] rounded-full bg-brand-blue/5 blur-[120px] pointer-events-none" />
      <div className="absolute top-1/3 left-1/4 w-[350px] h-[350px] rounded-full bg-brand-purple/5 blur-[120px] pointer-events-none" />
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
            Communication
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl sm:text-4xl font-extrabold tracking-tight mt-4 text-white"
          >
            Get In <span className="text-gradient-accent">Touch</span>
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: '60px' }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="h-1 bg-gradient-to-r from-brand-blue to-brand-purple mt-4 rounded-full"
          />
        </div>

        {/* Contact Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch mt-8">
          {/* Info card side */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 flex flex-col justify-between glass-panel p-8 rounded-3xl border border-white/5 relative overflow-hidden"
          >
            <div className="flex flex-col space-y-6">
              <h3 className="text-2xl font-bold text-white tracking-tight">Let's design something epic.</h3>
              <p className="text-zinc-400 font-light leading-relaxed text-xs sm:text-sm">
                Have an internship requirement, full-stack project development, or general software discussion? Drop me a message, and let's construct the future together!
              </p>

              {/* Direct Info list */}
              <div className="flex flex-col space-y-5 pt-4">
                <div className="flex items-center space-x-4">
                  <div className="p-3 bg-brand-blue/10 border border-brand-blue/20 text-brand-blue rounded-xl">
                    <Mail size={18} />
                  </div>
                  <div>
                    <h4 className="text-[10px] uppercase font-bold text-zinc-500 tracking-wider">Email Me</h4>
                    <a href="mailto:mani.s.madineni@gmail.com" className="text-xs sm:text-sm text-white font-medium hover:text-brand-blue transition-colors">
                      mani.s.madineni@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <div className="p-3 bg-brand-purple/10 border border-brand-purple/20 text-brand-purple rounded-xl">
                    <Phone size={18} />
                  </div>
                  <div>
                    <h4 className="text-[10px] uppercase font-bold text-zinc-500 tracking-wider">Call Me</h4>
                    <a href="tel:+919640634242" className="text-xs sm:text-sm text-white font-medium hover:text-brand-purple transition-colors">
                      +91 9640634242
                    </a>
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <div className="p-3 bg-emerald-400/10 border border-emerald-400/20 text-emerald-400 rounded-xl">
                    <MapPin size={18} />
                  </div>
                  <div>
                    <h4 className="text-[10px] uppercase font-bold text-zinc-500 tracking-wider">My Location</h4>
                    <span className="text-xs sm:text-sm text-white font-medium">
                      Vijayawada, Andhra Pradesh, India
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Social linkages */}
            <div className="mt-12 pt-6 border-t border-white/5 flex items-center space-x-4">
              <a
                href="https://github.com/madinenimanisankar"
                target="_blank"
                rel="noreferrer"
                className="p-3 text-zinc-400 hover:text-white rounded-xl bg-white/5 border border-white/5 hover:border-white/10 transition-colors flex-1 flex items-center justify-center space-x-2 text-xs font-semibold"
              >
                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                </svg>
                <span>GitHub</span>
              </a>
              <a
                href="https://linkedin.com/in/manisankar-madineni"
                target="_blank"
                rel="noreferrer"
                className="p-3 text-zinc-400 hover:text-white rounded-xl bg-white/5 border border-white/5 hover:border-white/10 transition-colors flex-1 flex items-center justify-center space-x-2 text-xs font-semibold"
              >
                <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                </svg>
                <span>LinkedIn</span>
              </a>
            </div>
          </motion.div>

          {/* Form side */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 glass-panel p-8 rounded-3xl border border-white/5 flex flex-col justify-between relative"
          >
            <form onSubmit={handleSubmit} className="flex flex-col space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {/* Name */}
                <div className="flex flex-col space-y-2">
                  <label htmlFor="name" className="text-[10px] uppercase font-bold text-zinc-400 tracking-wider">Your Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formState.name}
                    onChange={handleInputChange}
                    placeholder="John Doe"
                    disabled={status === 'sending'}
                    className="px-4 py-3 bg-white/5 border border-white/5 focus:border-brand-blue/50 focus:bg-white/[0.08] text-white placeholder-zinc-500 rounded-xl outline-none text-xs sm:text-sm transition-all duration-300"
                  />
                </div>

                {/* Email */}
                <div className="flex flex-col space-y-2">
                  <label htmlFor="email" className="text-[10px] uppercase font-bold text-zinc-400 tracking-wider">Your Email</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formState.email}
                    onChange={handleInputChange}
                    placeholder="john@example.com"
                    disabled={status === 'sending'}
                    className="px-4 py-3 bg-white/5 border border-white/5 focus:border-brand-blue/50 focus:bg-white/[0.08] text-white placeholder-zinc-500 rounded-xl outline-none text-xs sm:text-sm transition-all duration-300"
                  />
                </div>
              </div>

              {/* Subject */}
              <div className="flex flex-col space-y-2">
                <label htmlFor="subject" className="text-[10px] uppercase font-bold text-zinc-400 tracking-wider">Subject</label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formState.subject}
                  onChange={handleInputChange}
                  placeholder="Internship / Collaboration Opportunities"
                  disabled={status === 'sending'}
                  className="px-4 py-3 bg-white/5 border border-white/5 focus:border-brand-blue/50 focus:bg-white/[0.08] text-white placeholder-zinc-500 rounded-xl outline-none text-xs sm:text-sm transition-all duration-300"
                />
              </div>

              {/* Message */}
              <div className="flex flex-col space-y-2">
                <label htmlFor="message" className="text-[10px] uppercase font-bold text-zinc-400 tracking-wider">Message</label>
                <textarea
                  id="message"
                  name="message"
                  value={formState.message}
                  onChange={handleInputChange}
                  placeholder="Write your proposal details here..."
                  rows="4"
                  disabled={status === 'sending'}
                  className="px-4 py-3 bg-white/5 border border-white/5 focus:border-brand-blue/50 focus:bg-white/[0.08] text-white placeholder-zinc-500 rounded-xl outline-none text-xs sm:text-sm transition-all duration-300 resize-none"
                />
              </div>

              {/* Submit CTA */}
              <button
                type="submit"
                disabled={status === 'sending'}
                className="w-full inline-flex items-center justify-center space-x-2 py-3.5 rounded-xl text-xs font-semibold uppercase tracking-wider text-white bg-gradient-to-r from-brand-blue to-brand-purple shadow-neon-blue hover:shadow-neon-purple hover:opacity-95 transition-all duration-300"
              >
                {status === 'sending' ? (
                  <span>Dispatching Message...</span>
                ) : (
                  <>
                    <span>Dispatch Message</span>
                    <Send size={13} />
                  </>
                )}
              </button>
            </form>

            {/* Validation / Success Overlays */}
            <AnimatePresence>
              {status === 'success' && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="absolute inset-0 z-10 bg-obsidian/95 backdrop-blur-md rounded-3xl flex flex-col items-center justify-center text-center p-6"
                >
                  <motion.div
                    initial={{ scale: 0.8 }}
                    animate={{ scale: 1 }}
                    transition={{ type: 'spring', stiffness: 200, damping: 15 }}
                    className="p-4 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-full mb-4"
                  >
                    <CheckCircle size={40} />
                  </motion.div>
                  <h3 className="text-xl font-bold text-white mb-2">Message Dispatched!</h3>
                  <p className="text-xs sm:text-sm text-zinc-400 max-w-sm font-light">
                    Thank you for reaching out, Manisankar. Your message has been simulated successfully and is stored locally!
                  </p>
                </motion.div>
              )}

              {status === 'error' && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="absolute inset-0 z-10 bg-obsidian/95 backdrop-blur-md rounded-3xl flex flex-col items-center justify-center text-center p-6"
                >
                  <div className="p-4 bg-rose-500/10 border border-rose-500/20 text-rose-400 rounded-full mb-4">
                    <AlertTriangle size={40} />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">Validation Failure!</h3>
                  <p className="text-xs sm:text-sm text-zinc-400 max-w-sm font-light">
                    Please ensure that your Name, Email, and Message are fully filled out before dispatching.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
