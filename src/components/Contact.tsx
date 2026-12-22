import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Mail,
  Phone,
  MapPin,
  Linkedin,
  Github,
  Copy,
  Check,
  Send,
  Download,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

const Contact: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [message, setMessage] = useState('');

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback if clipboard API is unavailable
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  /**
   * Static mailto handler.
   * To use Formspree instead, replace with fetch('[PLACEHOLDER_FORMSPREE_ENDPOINT]', ...).
   */
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio Inquiry from ${name || 'Visitor'}`);
    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${senderEmail}\n\nMessage:\n${message}`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="py-24 bg-[var(--bg-primary)] transition-colors duration-300">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true, amount: 0.15 }}
          className="max-w-5xl mx-auto"
        >
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-semibold uppercase tracking-widest text-sky-600 dark:text-cyan-400">
              Get In Touch
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold mt-2 text-slate-900 dark:text-white">
              Let&apos;s Build Something Together
            </h2>
            <p className="text-slate-600 dark:text-slate-400 mt-3">
              Open to Full Stack MERN roles, multi-tenant SaaS architecture, and product engineering opportunities.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Direct Contact Cards */}
            <div className="lg:col-span-5 space-y-4">
              <div className="glass-card rounded-2xl p-5 flex items-center justify-between gap-3">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="flex items-center gap-3.5 min-w-0 group"
                >
                  <div className="p-2.5 rounded-xl bg-sky-500/15 dark:bg-cyan-400/15 text-sky-600 dark:text-cyan-400 shrink-0">
                    <Mail className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                      Email
                    </h3>
                    <p className="text-sm font-medium text-slate-900 dark:text-white truncate group-hover:text-sky-600 dark:hover:text-cyan-400 transition-colors">
                      {PROFILE.email}
                    </p>
                  </div>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:text-sky-600 dark:hover:text-cyan-400 transition-colors shrink-0"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-500" aria-hidden="true" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      Copy
                    </>
                  )}
                </button>
              </div>

              <a
                href={PROFILE.phoneHref}
                className="glass-card rounded-2xl p-5 flex items-center gap-3.5 hover:border-sky-600/40 dark:hover:border-cyan-400/40 transition-colors"
              >
                <div className="p-2.5 rounded-xl bg-sky-500/15 dark:bg-cyan-400/15 text-sky-600 dark:text-cyan-400 shrink-0">
                  <Phone className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Phone
                  </h3>
                  <p className="text-sm font-medium text-slate-900 dark:text-white">
                    {PROFILE.phone}
                  </p>
                </div>
              </a>

              <div className="glass-card rounded-2xl p-5 flex items-center gap-3.5">
                <div className="p-2.5 rounded-xl bg-sky-500/15 dark:bg-cyan-400/15 text-sky-600 dark:text-cyan-400 shrink-0">
                  <MapPin className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Location
                  </h3>
                  <p className="text-sm font-medium text-slate-900 dark:text-white">
                    {PROFILE.location}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-card rounded-2xl p-4 flex items-center gap-3 hover:border-sky-600/40 dark:hover:border-cyan-400/40 transition-colors"
                >
                  <Linkedin className="w-5 h-5 text-sky-600 dark:text-cyan-400 shrink-0" aria-hidden="true" />
                  <span className="text-sm font-semibold text-slate-900 dark:text-white">
                    LinkedIn
                  </span>
                </a>
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-card rounded-2xl p-4 flex items-center gap-3 hover:border-sky-600/40 dark:hover:border-cyan-400/40 transition-colors"
                >
                  <Github className="w-5 h-5 text-sky-600 dark:text-cyan-400 shrink-0" aria-hidden="true" />
                  <span className="text-sm font-semibold text-slate-900 dark:text-white">
                    GitHub
                  </span>
                </a>
              </div>

              <a
                href={PROFILE.resumeUrl}
                download="Mukul_Dixit_Resume.pdf"
                className="w-full glass-card rounded-2xl p-4 flex items-center justify-center gap-2 text-sm font-semibold text-slate-900 dark:text-white hover:border-sky-600/50 dark:hover:border-cyan-400/50 transition-colors"
              >
                <Download className="w-4 h-4 text-sky-600 dark:text-cyan-400" aria-hidden="true" />
                Download Resume (PDF)
              </a>
            </div>

            {/* Static Contact Form */}
            <form
              onSubmit={handleSubmit}
              className="lg:col-span-7 glass-card rounded-3xl p-6 sm:p-8 space-y-5"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-2"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Jane Doe"
                    className="w-full px-4 py-3 rounded-xl bg-white/70 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white text-sm focus:border-sky-600 dark:focus:border-cyan-400 focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-2"
                  >
                    Your Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={senderEmail}
                    onChange={(e) => setSenderEmail(e.target.value)}
                    placeholder="jane@example.com"
                    className="w-full px-4 py-3 rounded-xl bg-white/70 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white text-sm focus:border-sky-600 dark:focus:border-cyan-400 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-2"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me about your project or role..."
                  className="w-full px-4 py-3 rounded-xl bg-white/70 dark:bg-slate-900/70 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white text-sm focus:border-sky-600 dark:focus:border-cyan-400 focus:outline-none resize-none"
                />
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pt-1">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-sky-600 hover:bg-sky-700 text-white dark:bg-cyan-400 dark:hover:bg-cyan-300 dark:text-slate-950 font-semibold text-sm transition-colors shadow-md"
                >
                  <Send className="w-4 h-4" aria-hidden="true" />
                  Send via Email Client
                </button>
                <span className="text-xs text-slate-500 dark:text-slate-400">
                  Static mailto form (or wire to [PLACEHOLDER_FORMSPREE_ENDPOINT])
                </span>
              </div>
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;
