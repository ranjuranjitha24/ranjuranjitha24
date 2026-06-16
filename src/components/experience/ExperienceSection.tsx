"use client"

import { motion } from "framer-motion"
import { portfolioData } from "@/config/data"

const experiences = portfolioData.experience

export default function ExperienceSection() {
  return (
    <section id="experience" className="py-24 relative bg-background">
      <div className="container mx-auto px-4 max-w-5xl">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Work <span className="text-gradient-accent">Experience</span></h2>
          <div className="w-24 h-1 bg-[#00E5FF] mx-auto rounded-full"></div>
        </motion.div>

        <div className="relative border-l border-white/10 ml-4 md:ml-0 md:pl-0">
          {experiences.map((exp, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className="mb-12 relative md:flex md:justify-between items-start w-full group"
            >
              {/* Timeline dot */}
              <div className="absolute -left-[5px] md:left-1/2 md:-translate-x-[5px] top-1 w-2.5 h-2.5 rounded-full bg-[#00E5FF] shadow-[0_0_10px_#00E5FF] z-10"></div>
              
              {/* Desktop layout logic: Alternate left/right */}
              <div className={`md:w-[45%] ml-8 md:ml-0 ${index % 2 === 0 ? 'md:text-right md:pr-12' : 'md:pl-12 md:ml-auto'}`}>
                <div className="glass-panel p-6 md:p-8 hover:border-[#00E5FF]/30 transition-colors duration-300">
                  <h3 className="text-2xl font-bold text-white mb-1">{exp.role}</h3>
                  <div className="text-lg text-[#00E5FF] mb-2">{exp.company}</div>
                  <div className="text-sm text-gray-400 mb-6 flex items-center md:justify-start gap-2">
                    <span className="inline-block w-2 h-2 rounded-full bg-white/20"></span>
                    {exp.duration}
                  </div>
                  
                  <ul className={`space-y-3 ${index % 2 === 0 ? 'md:text-right' : 'md:text-left'} text-left text-gray-300 text-sm md:text-base`}>
                    {exp.responsibilities.map((resp, i) => (
                      <li key={i} className={`flex items-start ${index % 2 === 0 ? 'md:flex-row-reverse' : ''} gap-3`}>
                        <span className="text-[#00E5FF] mt-1 opacity-70">▹</span>
                        <span>{resp}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </motion.div>
          ))}
          {/* Vertical line for desktop */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-white/10"></div>
        </div>
      </div>
    </section>
  )
}
