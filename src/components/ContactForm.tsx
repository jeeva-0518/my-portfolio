/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Send, CheckCircle, Github, Linkedin, Mail, Globe, Instagram, Phone as PhoneIcon } from "lucide-react";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: ""
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSent, setIsSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate sending data over 1800ms
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSent(true);
      setFormData({ name: "", email: "", phone: "", subject: "", message: "" });

      // Reset success status after 5s
      setTimeout(() => setIsSent(false), 5000);
    }, 1800);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch select-none">
      {/* Sidebar Info column */}
      <div className="lg:col-span-4 flex flex-col justify-between glassmorphism rounded-3xl p-6 md:p-8 border border-white/5 relative overflow-hidden">
        {/* Soft radial decoration */}
        <div className="absolute top-0 left-0 w-32 h-32 bg-cyber-purple/10 rounded-full blur-3xl pointer-events-none" />

        <div className="flex flex-col gap-6 relative z-10">
          <div>
            <span className="text-xs font-mono text-cyber-purple tracking-widest uppercase mb-1 block">
              TRANSMIT LOG
            </span>
            <h4 className="text-2xl md:text-3xl font-display italic text-white leading-tight">
              Start a *connection*
            </h4>
          </div>

          <p className="text-xs md:text-sm text-muted leading-relaxed">
            I enjoy developing high-performance analytical portals, robust full stack web architectures, and mobile platforms. Reach out to schedule a consultation.
          </p>

          <div className="flex flex-col gap-4 text-xs font-mono text-white/80 pt-4 border-t border-white/5">
            <div className="flex items-center gap-3">
              <Mail className="w-4 h-4 text-cyber-blue" />
              <span>jeeva05062007@gmail.com</span>
            </div>
            <div className="flex items-center gap-3">
              <PhoneIcon className="w-4 h-4 text-cyber-cyan" />
              <span>+91 8838222623</span>
            </div>
            <div className="flex items-center gap-3">
              <Globe className="w-4 h-4 text-cyber-purple" />
              <span>Available Globally // Remote</span>
            </div>
          </div>
        </div>

        {/* Social media connections */}
        <div className="flex flex-col gap-4 mt-10 pt-6 border-t border-white/5">
          <span className="text-[10px] font-mono text-muted uppercase tracking-[0.2em]">
            CONNECT_NODES
          </span>
          <div className="flex flex-wrap gap-3">
            {[
              { icon: Github, label: "GitHub", url: "https://github.com", color: "hover:border-cyber-blue hover:shadow-cyber-blue/30 text-white" },
              { icon: Linkedin, label: "LinkedIn", url: "https://linkedin.com", color: "hover:border-cyber-purple hover:shadow-cyber-purple/30 text-white" },
              { icon: Mail, label: "Email", url: "mailto:jeeva05062007@gmail.com", color: "hover:border-cyber-cyan hover:shadow-cyber-cyan/30 text-white" },
              { icon: Globe, label: "Portfolio", url: "https://demo.com", color: "hover:border-cyber-blue hover:shadow-cyber-blue/30 text-white" },
              { icon: Instagram, label: "Instagram", url: "https://instagram.com", color: "hover:border-[#ff007c] hover:shadow-[#ff007c]/30 text-white" }
            ].map((soc, idx) => {
              const IconComp = soc.icon;
              return (
                <motion.a
                  key={idx}
                  href={soc.url}
                  target="_blank"
                  rel="noreferrer"
                  whileHover={{ scale: 1.1, y: -2 }}
                  className={`p-2.5 rounded-full bg-[#121212] border border-white/5 transition-all duration-300 shadow-md ${soc.color} cursor-pointer`}
                >
                  <IconComp className="w-4 h-4" />
                </motion.a>
              );
            })}
          </div>
        </div>
      </div>

      {/* Form column */}
      <div className="lg:col-span-8 glassmorphism rounded-3xl p-6 md:p-8 border border-white/5 relative">
        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          {/* Name & Email Group */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* Name */}
            <div className="flex flex-col gap-2">
              <label htmlFor="name" className="text-[10px] font-mono text-white/70 uppercase tracking-widest pl-1">
                Your Name
              </label>
              <input
                type="text"
                id="name"
                name="name"
                required
                value={formData.name}
                onChange={handleChange}
                placeholder="e.g. Michael Smith"
                className="w-full bg-white/[0.03] border border-white/5 rounded-xl px-4 py-3 text-sm text-white placeholder-white/20 focus:outline-none focus:border-cyber-blue focus:bg-white/[0.05] transition-all duration-300"
              />
            </div>

            {/* Email */}
            <div className="flex flex-col gap-2">
              <label htmlFor="email" className="text-[10px] font-mono text-white/70 uppercase tracking-widest pl-1">
                Email Address
              </label>
              <input
                type="email"
                id="email"
                name="email"
                required
                value={formData.email}
                onChange={handleChange}
                placeholder="name@company.com"
                className="w-full bg-white/[0.03] border border-white/5 rounded-xl px-4 py-3 text-sm text-white placeholder-white/20 focus:outline-none focus:border-cyber-blue focus:bg-white/[0.05] transition-all duration-300"
              />
            </div>
          </div>

          {/* Phone & Subject Group */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* Phone */}
            <div className="flex flex-col gap-2">
              <label htmlFor="phone" className="text-[10px] font-mono text-white/70 uppercase tracking-widest pl-1">
                Contact Phone (Optional)
              </label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="+1 (555) 000-0000"
                className="w-full bg-white/[0.03] border border-white/5 rounded-xl px-4 py-3 text-sm text-white placeholder-white/20 focus:outline-none focus:border-cyber-blue focus:bg-white/[0.05] transition-all duration-300"
              />
            </div>

            {/* Subject */}
            <div className="flex flex-col gap-2">
              <label htmlFor="subject" className="text-[10px] font-mono text-white/70 uppercase tracking-widest pl-1">
                Subject Area
              </label>
              <input
                type="text"
                id="subject"
                name="subject"
                required
                value={formData.subject}
                onChange={handleChange}
                placeholder="e.g. Full Stack Consultation"
                className="w-full bg-white/[0.03] border border-white/5 rounded-xl px-4 py-3 text-sm text-white placeholder-white/20 focus:outline-none focus:border-cyber-blue focus:bg-white/[0.05] transition-all duration-300"
              />
            </div>
          </div>

          {/* Message Area */}
          <div className="flex flex-col gap-2">
            <label htmlFor="message" className="text-[10px] font-mono text-white/70 uppercase tracking-widest pl-1">
              Brief Message Description
              <span className="text-cyber-purple/70"> *</span>
            </label>
            <textarea
              id="message"
              name="message"
              required
              rows={5}
              value={formData.message}
              onChange={handleChange}
              placeholder="Detail your requirements, project schedules, or analytics targets..."
              className="w-full bg-white/[0.03] border border-white/5 rounded-xl px-4 py-3 text-sm text-white placeholder-white/20 focus:outline-none focus:border-cyber-blue focus:bg-white/[0.05] transition-all duration-300 resize-none"
            />
          </div>

          {/* Button Submit Container */}
          <div className="pt-2">
            <button
              type="submit"
              disabled={isSubmitting || isSent}
              className="w-full group relative inline-flex items-center justify-center rounded-xl font-semibold cursor-pointer overflow-hidden py-3.5 focus:outline-none disabled:cursor-not-allowed"
            >
              {/* Outer sliding neon border frame */}
              <span className="absolute inset-0 bg-[#121212] border border-white/10 group-hover:border-transparent transition-all duration-300" />
              <span className="absolute -inset-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-300 cyber-gradient blur-[3px]" />

              <span className="relative flex items-center gap-2 text-sm text-white">
                <AnimatePresence mode="wait">
                  {isSent ? (
                    <motion.div
                      key="sent"
                      initial={{ scale: 0.8, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      className="flex items-center gap-2 text-cyber-cyan font-bold"
                    >
                      <CheckCircle className="w-4 h-4 shrink-0" />
                      <span>TRANSMITTED SUCCESSFULLY</span>
                    </motion.div>
                  ) : isSubmitting ? (
                    <motion.div
                      key="sending"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="flex items-center gap-3 font-mono text-xs tracking-widest uppercase text-cyber-blue"
                    >
                      {/* Spin loader */}
                      <span className="w-4 h-4 rounded-full border border-t-cyber-blue border-b-cyber-blue animate-spin shrink-0" />
                      <span>UPLOADING_NODES...</span>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="idle"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="flex items-center gap-2"
                    >
                      <span>TRANSMIT PACKET</span>
                      <Send className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-0.5" />
                    </motion.div>
                  )}
                </AnimatePresence>
              </span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
