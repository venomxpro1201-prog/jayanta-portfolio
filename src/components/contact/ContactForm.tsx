import React, { useState } from 'react';
import { SectionWrapper } from '@/src/components/shared/SectionWrapper';
import { PORTFOLIO_DATA } from '@/src/data/portfolioData';
import { Mail, Phone, MapPin, Send, Check, Copy, Github, Linkedin, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';
import confetti from 'canvas-confetti';

export const ContactForm: React.FC = () => {
  const [copied, setCopied] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PORTFOLIO_DATA.personal.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    // Trigger celebratory confetti burst
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#6366F1', '#A855F7', '#EC4899', '#10B981'],
    });

    setFormSubmitted(true);

    // Fallback mailto trigger for direct email client execution
    const mailtoLink = `mailto:${PORTFOLIO_DATA.personal.email}?subject=${encodeURIComponent(
      formData.subject + ' - ' + formData.name
    )}&body=${encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    )}`;

    setTimeout(() => {
      window.location.href = mailtoLink;
    }, 600);
  };

  return (
    <SectionWrapper
      id="contact"
      badge="Let's Connect"
      sectionNumber="06"
      title="Get In Touch"
      subtitle="Have a project in mind or interested in hiring a Full-Stack Web Developer? Send a message or reach out directly."
    >
      <div className="relative">
        {/* Ambient Gradient Blob Background */}
        <div className="absolute -top-12 -left-12 w-96 h-96 bg-purple-600/10 rounded-full blur-[100px] pointer-events-none" />
        <div className="absolute -bottom-12 -right-12 w-96 h-96 bg-indigo-600/10 rounded-full blur-[100px] pointer-events-none" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start relative z-10">
          {/* Contact Details & Social Links (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="glass-card rounded-2xl p-6 sm:p-8 border border-[#1F1F2B] space-y-6">
              <div>
                <h3 className="text-xl font-heading font-bold text-[#F5F5F7] mb-2">
                  Contact Details
                </h3>
                <p className="text-sm text-[#8B8B96]">
                  Open for software development roles, freelance web applications, and technical collaborations.
                </p>
              </div>

              <div className="space-y-4">
                {/* Email with copy action */}
                <div className="p-3.5 rounded-xl bg-[#0A0A0F] border border-[#1F1F2B] flex items-center justify-between gap-3 group hover:border-purple-500/30 transition-colors">
                  <div className="flex items-center gap-3 overflow-hidden">
                    <div className="p-2.5 rounded-lg bg-purple-500/10 text-purple-400 shrink-0">
                      <Mail className="w-4 h-4" />
                    </div>
                    <div className="overflow-hidden">
                      <div className="text-[10px] font-mono uppercase text-[#8B8B96]">Email Address</div>
                      <div className="text-xs sm:text-sm text-[#F5F5F7] font-medium truncate">
                        {PORTFOLIO_DATA.personal.email}
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={handleCopyEmail}
                    className="p-2 rounded-lg bg-[#12121A] text-[#8B8B96] hover:text-[#F5F5F7] hover:bg-[#1A1A26] transition-all border border-[#1F1F2B] shrink-0"
                    title="Copy Email to Clipboard"
                  >
                    {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>

                {/* Phone */}
                <a
                  href={`tel:${PORTFOLIO_DATA.personal.phone}`}
                  className="p-3.5 rounded-xl bg-[#0A0A0F] border border-[#1F1F2B] flex items-center gap-3 group hover:border-purple-500/30 transition-colors"
                >
                  <div className="p-2.5 rounded-lg bg-indigo-500/10 text-indigo-400 shrink-0">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[10px] font-mono uppercase text-[#8B8B96]">Phone / WhatsApp</div>
                    <div className="text-xs sm:text-sm text-[#F5F5F7] font-medium">
                      {PORTFOLIO_DATA.personal.phone}
                    </div>
                  </div>
                </a>

                {/* Location */}
                <div className="p-3.5 rounded-xl bg-[#0A0A0F] border border-[#1F1F2B] flex items-center gap-3">
                  <div className="p-2.5 rounded-lg bg-pink-500/10 text-pink-400 shrink-0">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[10px] font-mono uppercase text-[#8B8B96]">Location</div>
                    <div className="text-xs sm:text-sm text-[#F5F5F7] font-medium">
                      Jamshedpur / Jharkhand, India (Open to Remote)
                    </div>
                  </div>
                </div>
              </div>

              {/* Social profile buttons */}
              <div className="pt-4 border-t border-[#1F1F2B] flex items-center gap-3">
                <a
                  href={PORTFOLIO_DATA.personal.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-2.5 px-3 rounded-xl bg-[#0A0A0F] border border-[#1F1F2B] hover:border-purple-500/40 text-xs font-mono font-medium text-[#F5F5F7] flex items-center justify-center gap-2 transition-all"
                >
                  <Github className="w-4 h-4 text-purple-400" />
                  <span>GitHub</span>
                </a>
                <a
                  href={PORTFOLIO_DATA.personal.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-2.5 px-3 rounded-xl bg-[#0A0A0F] border border-[#1F1F2B] hover:border-purple-500/40 text-xs font-mono font-medium text-[#F5F5F7] flex items-center justify-center gap-2 transition-all"
                >
                  <Linkedin className="w-4 h-4 text-purple-400" />
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>
          </div>

          {/* Contact Form (7 cols) */}
          <div className="lg:col-span-7">
            <div className="glass-card rounded-2xl p-6 sm:p-8 border border-[#1F1F2B]">
              {formSubmitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-12 text-center space-y-4"
                >
                  <div className="w-16 h-16 rounded-full bg-purple-500/20 border border-purple-500/40 flex items-center justify-center mx-auto text-purple-400">
                    <Sparkles className="w-8 h-8 animate-bounce" />
                  </div>
                  <h3 className="text-2xl font-heading font-bold text-[#F5F5F7]">
                    Message Prepared!
                  </h3>
                  <p className="text-sm text-[#8B8B96] max-w-md mx-auto leading-relaxed">
                    Thank you, <span className="text-purple-300 font-semibold">{formData.name}</span>. Your message has been prepared for transmission.
                  </p>
                  <button
                    onClick={() => setFormSubmitted(false)}
                    className="px-6 py-2.5 rounded-xl bg-[#1A1A26] border border-[#1F1F2B] text-xs font-mono text-purple-400 hover:text-white transition-colors"
                  >
                    Send Another Message
                  </button>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-mono text-[#8B8B96] uppercase mb-1.5">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="e.g., Alex Rivera"
                        className="w-full px-4 py-3 rounded-xl bg-[#0A0A0F] border border-[#1F1F2B] focus:border-purple-500 text-sm text-[#F5F5F7] placeholder:text-[#8B8B96]/50 outline-none transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-mono text-[#8B8B96] uppercase mb-1.5">
                        Your Email *
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="alex@company.com"
                        className="w-full px-4 py-3 rounded-xl bg-[#0A0A0F] border border-[#1F1F2B] focus:border-purple-500 text-sm text-[#F5F5F7] placeholder:text-[#8B8B96]/50 outline-none transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-[#8B8B96] uppercase mb-1.5">
                      Subject
                    </label>
                    <input
                      type="text"
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      placeholder="e.g., SDE Role / Project Collaboration"
                      className="w-full px-4 py-3 rounded-xl bg-[#0A0A0F] border border-[#1F1F2B] focus:border-purple-500 text-sm text-[#F5F5F7] placeholder:text-[#8B8B96]/50 outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-[#8B8B96] uppercase mb-1.5">
                      Message *
                    </label>
                    <textarea
                      required
                      rows={5}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Hi Jayanta, I'd like to discuss an upcoming project / career opportunity..."
                      className="w-full px-4 py-3 rounded-xl bg-[#0A0A0F] border border-[#1F1F2B] focus:border-purple-500 text-sm text-[#F5F5F7] placeholder:text-[#8B8B96]/50 outline-none transition-colors resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 px-6 rounded-xl text-sm font-heading font-medium text-white bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 hover:from-indigo-500 hover:to-pink-500 shadow-lg shadow-purple-500/20 hover:shadow-purple-500/35 transition-all duration-300 flex items-center justify-center gap-2 active:scale-95"
                  >
                    <span>Send Direct Message</span>
                    <Send className="w-4 h-4" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
};
