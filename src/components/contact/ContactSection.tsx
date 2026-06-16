"use client"

import { motion } from "framer-motion"
import { Mail, MapPin, Linkedin, Github, Code, Terminal } from "lucide-react"
import { portfolioData } from "@/config/data"

import { FormEvent } from "react"

export default function ContactSection() {
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const name = formData.get('name');
    const email = formData.get('email');
    const subject = formData.get('subject');
    const message = formData.get('message');
    
    const mailtoLink = `mailto:${portfolioData.personal.email}?subject=${encodeURIComponent(subject as string || 'Portfolio Contact')}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`)}`;
    window.location.href = mailtoLink;
  };
  return (
    <section id="contact" className="py-24 relative bg-secondaryBg">
      <div className="container mx-auto px-4 max-w-6xl">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Establish <span className="text-gradient-accent">Connection</span></h2>
          <div className="w-24 h-1 bg-[#00E5FF] mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Contact Info */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <p className="text-xl text-gray-300 leading-relaxed">
              I'm always open to discussing product design work, software engineering roles, or AI/ML collaborations.
            </p>

            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center border border-white/10 text-[#00E5FF]">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm text-gray-400">Email Address</h4>
                  <p className="text-white font-medium">{portfolioData.personal.email}</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center border border-white/10 text-[#00E5FF]">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm text-gray-400">Location</h4>
                  <p className="text-white font-medium">India</p>
                </div>
              </div>
            </div>

            <div className="pt-8 flex flex-wrap gap-4">
              <a href={portfolioData.social.linkedin} target="_blank" rel="noreferrer" className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center border border-white/10 hover:border-[#00E5FF] hover:text-[#00E5FF] transition-all">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href={portfolioData.social.github} target="_blank" rel="noreferrer" className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center border border-white/10 hover:border-[#00E5FF] hover:text-[#00E5FF] transition-all">
                <Github className="w-5 h-5" />
              </a>
              <a href={portfolioData.social.leetcode} target="_blank" rel="noreferrer" className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center border border-white/10 hover:border-[#00E5FF] hover:text-[#00E5FF] transition-all" title="LeetCode">
                <Code className="w-5 h-5" />
              </a>
              <a href={portfolioData.social.hackerrank} target="_blank" rel="noreferrer" className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center border border-white/10 hover:border-[#00E5FF] hover:text-[#00E5FF] transition-all" title="HackerRank">
                <Terminal className="w-5 h-5" />
              </a>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <form onSubmit={handleSubmit} className="glass-panel p-8 space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm text-gray-400">Name</label>
                  <input name="name" required type="text" className="w-full bg-[#050505] border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#00E5FF] transition-colors" placeholder="John Doe" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm text-gray-400">Email</label>
                  <input name="email" required type="email" className="w-full bg-[#050505] border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#00E5FF] transition-colors" placeholder="john@company.com" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm text-gray-400">Subject</label>
                <input name="subject" required type="text" className="w-full bg-[#050505] border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#00E5FF] transition-colors" placeholder="Opportunity Collaboration" />
              </div>
              <div className="space-y-2">
                <label className="text-sm text-gray-400">Message</label>
                <textarea name="message" required rows={4} className="w-full bg-[#050505] border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#00E5FF] transition-colors" placeholder="Hello Ranjitha..."></textarea>
              </div>
              <button type="submit" className="w-full py-4 bg-[#00E5FF] hover:bg-[#00B3CC] text-black font-semibold rounded-lg transition-colors">
                Initialize Transmission
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
