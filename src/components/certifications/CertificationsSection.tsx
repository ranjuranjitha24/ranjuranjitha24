"use client"

import { motion } from "framer-motion"
import { Award } from "lucide-react"

const certifications = [
  "Applied Machine Learning Phase 1 & 2",
  "Probability and Statistics Using Python",
  "Statistical Inference Using Python",
  "AI and ML in Materialistic Engineering",
  "Deloitte Data Analytics Job Simulation",
  "Commonwealth Bank Data Science Simulation"
]

export default function CertificationsSection() {
  return (
    <section id="certifications" className="py-24 relative overflow-hidden bg-secondaryBg">
      <div className="container mx-auto px-4 max-w-6xl">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Professional <span className="text-gradient-accent">Certifications</span></h2>
          <div className="w-24 h-1 bg-[#00E5FF] mx-auto rounded-full"></div>
        </motion.div>

        <div className="relative">
          {/* Horizontal Timeline Line */}
          <div className="hidden md:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-[#00E5FF]/50 to-transparent -translate-y-1/2 z-0"></div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative z-10">
            {certifications.map((cert, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                whileHover={{ y: -5, borderColor: "rgba(0, 229, 255, 0.5)" }}
                className="glass-panel p-6 flex items-start gap-4 transition-all duration-300 relative group"
              >
                <div className="absolute inset-0 bg-[#00E5FF]/5 opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl"></div>
                
                <div className="p-3 bg-white/5 rounded-full text-[#00E5FF] shrink-0 border border-[#00E5FF]/20 group-hover:bg-[#00E5FF]/10 transition-colors">
                  <Award className="w-6 h-6" />
                </div>
                
                <div>
                  <h4 className="text-lg font-semibold text-gray-200 group-hover:text-white transition-colors">{cert}</h4>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
