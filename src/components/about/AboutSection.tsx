"use client"

import { motion } from "framer-motion"
import { GraduationCap, Award, Briefcase, FileCode2 } from "lucide-react"
import { portfolioData } from '@/config/data'

const stats = [
  { label: "CGPA", value: "8.78/10", icon: <GraduationCap className="w-6 h-6 text-[#00E5FF]" /> },
  { label: "Major Projects", value: "5+", icon: <FileCode2 className="w-6 h-6 text-[#00E5FF]" /> },
  { label: "Internships", value: "2", icon: <Briefcase className="w-6 h-6 text-[#00E5FF]" /> },
  { label: "Certifications", value: "6+", icon: <Award className="w-6 h-6 text-[#00E5FF]" /> },
]

export default function AboutSection() {
  return (
    <section id="about" className="py-24 relative overflow-hidden bg-secondaryBg">
      <div className="container mx-auto px-4">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">About <span className="text-gradient-accent">Me</span></h2>
          <div className="w-24 h-1 bg-[#00E5FF] mx-auto rounded-full"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
          {/* Text Content */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-6"
          >
            <div className="glass-panel p-8">
              <h3 className="text-2xl font-semibold mb-2">Education Journey</h3>
              <p className="text-xl text-[#00E5FF] mb-6">{portfolioData.about.education}</p>
              
              <div className="space-y-4 border-l-2 border-white/10 pl-6 relative">
                <div className="absolute w-3 h-3 bg-[#00E5FF] rounded-full -left-[7px] top-2 blur-[2px]"></div>
                <div className="absolute w-3 h-3 bg-[#00E5FF] rounded-full -left-[7px] top-2"></div>
                <h4 className="text-lg font-medium text-white">{portfolioData.about.college}</h4>
                <p className="text-gray-400">Expected Graduation: {portfolioData.about.graduation}</p>
                <p className="text-sm text-gray-300 leading-relaxed mt-2">
                  {portfolioData.about.description}
                </p>
              </div>
            </div>
          </motion.div>

          {/* Stats Grid */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="grid grid-cols-2 gap-4 md:gap-6"
          >
            {stats.map((stat, index) => (
              <motion.div 
                key={index}
                whileHover={{ scale: 1.05, borderColor: "rgba(0, 229, 255, 0.5)" }}
                className="glass-panel p-6 flex flex-col items-center text-center space-y-3 transition-colors duration-300"
              >
                <div className="p-3 bg-white/5 rounded-xl">
                  {stat.icon}
                </div>
                <h4 className="text-3xl font-bold text-white">{stat.value}</h4>
                <p className="text-sm text-gray-400 font-medium">{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
