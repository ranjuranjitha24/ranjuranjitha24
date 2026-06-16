"use client"

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const skillCategories = {
  "Programming": ["Python", "SQL", "JavaScript"],
  "Frontend": ["React.js", "HTML", "CSS", "Vite", "Next.js"],
  "Backend": ["FastAPI", "Flask", "REST APIs", "JWT"],
  "Databases": ["MongoDB Atlas", "SQLite", "SQLAlchemy", "PyMongo"],
  "AI / ML": ["NLP", "RAG Systems", "TF-IDF", "Machine Learning", "Statistical Inference"],
  "Security": ["RBAC", "SSL/TLS", "CORS Management"],
  "Cloud": ["MongoDB Atlas", "Deployment", "Monitoring"]
}

export default function SkillsSection() {
  const [activeCategory, setActiveCategory] = useState<string | null>(null)

  return (
    <section id="skills" className="py-24 relative bg-secondaryBg overflow-hidden">
      <div className="container mx-auto px-4 max-w-6xl">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Neural <span className="text-gradient-accent">Skills</span> Network</h2>
          <div className="w-24 h-1 bg-[#00E5FF] mx-auto rounded-full"></div>
        </motion.div>

        <div className="flex flex-col md:flex-row gap-8 items-start">
          {/* Categories / Nodes */}
          <div className="w-full md:w-1/3 flex flex-col gap-4">
            {Object.keys(skillCategories).map((category, idx) => (
              <motion.button
                key={category}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                onClick={() => setActiveCategory(category === activeCategory ? null : category)}
                className={`text-left px-6 py-4 rounded-xl transition-all duration-300 border ${
                  activeCategory === category 
                    ? 'bg-[#00E5FF]/10 border-[#00E5FF] shadow-[0_0_15px_rgba(0,229,255,0.3)]' 
                    : 'bg-white/5 border-white/10 hover:border-white/30'
                }`}
              >
                <h3 className="text-xl font-semibold text-white">{category}</h3>
              </motion.button>
            ))}
          </div>

          {/* Details / Network Visualization mock */}
          <div className="w-full md:w-2/3 min-h-[400px] glass-panel p-8 relative flex items-center justify-center">
            <AnimatePresence mode="wait">
              {activeCategory ? (
                <motion.div
                  key={activeCategory}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  className="w-full h-full flex flex-wrap gap-4 justify-center items-center"
                >
                  {skillCategories[activeCategory as keyof typeof skillCategories].map((skill, i) => (
                    <motion.div
                      key={skill}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.1 }}
                      whileHover={{ scale: 1.1, y: -5 }}
                      className="px-6 py-3 bg-[#0F1117] border border-[#00E5FF]/30 rounded-full text-[#00E5FF] font-medium shadow-[0_0_10px_rgba(0,229,255,0.1)] cursor-pointer"
                    >
                      {skill}
                    </motion.div>
                  ))}
                </motion.div>
              ) : (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="text-gray-400 text-center space-y-4"
                >
                  <div className="w-16 h-16 border-4 border-[#00E5FF]/20 border-t-[#00E5FF] rounded-full animate-spin mx-auto mb-4"></div>
                  <p className="text-xl">Select a node to inspect neural pathways.</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}
