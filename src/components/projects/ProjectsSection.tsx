"use client"

import { motion } from "framer-motion"
import { ExternalLink, Github, MonitorPlay, Layers } from "lucide-react"
import { portfolioData } from "@/config/data"

const projects = portfolioData.projects

export default function ProjectsSection() {
  return (
    <section id="projects" className="py-24 relative bg-background">
      <div className="container mx-auto px-4 max-w-7xl">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Featured <span className="text-gradient-accent">Projects</span></h2>
          <div className="w-24 h-1 bg-[#00E5FF] mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              whileHover={{ y: -10 }}
              className="glass-panel p-6 flex flex-col h-full group relative overflow-hidden"
            >
              {/* Hover Glow Effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#00E5FF]/0 to-[#00E5FF]/0 group-hover:from-[#00E5FF]/10 group-hover:to-transparent transition-all duration-500 z-0"></div>
              
              <div className="relative z-10 flex-1">
                <div className="flex justify-between items-start mb-4">
                  <div className="p-3 bg-white/5 rounded-lg border border-white/10 group-hover:border-[#00E5FF]/50 transition-colors">
                    <MonitorPlay className="w-6 h-6 text-[#00E5FF]" />
                  </div>
                  <div className="flex gap-3">
                    <a href={project.links.github} className="text-gray-400 hover:text-white transition-colors" title="GitHub">
                      <Github className="w-5 h-5" />
                    </a>
                    <a href={project.links.demo} className="text-gray-400 hover:text-[#00E5FF] transition-colors" title="Live Demo">
                      <ExternalLink className="w-5 h-5" />
                    </a>
                  </div>
                </div>
                
                <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-[#00E5FF] transition-colors">{project.title}</h3>
                <p className="text-gray-400 mb-6 text-sm leading-relaxed">{project.description}</p>
                
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map(t => (
                    <span key={t} className="text-xs font-medium text-[#00E5FF] bg-[#00E5FF]/10 px-2.5 py-1 rounded-full">
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="relative z-10 mt-auto pt-4 border-t border-white/10 flex justify-between items-center">
                <button className="text-sm font-medium text-gray-300 hover:text-white flex items-center gap-2 transition-colors">
                  <Layers className="w-4 h-4" /> Architecture
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
