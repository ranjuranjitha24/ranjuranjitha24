"use client"

import { motion } from 'framer-motion'
import { Download, ChevronRight, Terminal } from 'lucide-react'
import dynamic from 'next/dynamic'
import { useState, useEffect } from 'react'
import Image from 'next/image'
import { portfolioData } from '@/config/data'

const ParticleBackground = dynamic(() => import('./ParticleBackground'), { ssr: false })

const headlines = [
  "Building Intelligent Systems",
  "Developing Scalable Applications",
  "Solving Real-World Problems with AI",
  "Engineering Data-Driven Solutions"
]

export default function HeroSection() {
  const [headlineIndex, setHeadlineIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setHeadlineIndex((prev) => (prev + 1) % headlines.length)
    }, 3000)
    return () => clearInterval(interval)
  }, [])

  return (
    <section className="relative min-h-screen w-full flex items-center justify-center overflow-hidden pt-20">
      <ParticleBackground />
      
      <div className="container mx-auto px-4 z-10">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="flex justify-center mb-4"
          >
            <div className="relative w-32 h-32 md:w-40 md:h-40 rounded-full overflow-hidden border-4 border-accent/30 shadow-[0_0_20px_rgba(0,179,204,0.2)]">
              <Image 
                src={portfolioData.personal.profilePhoto} 
                alt={portfolioData.personal.name} 
                fill
                className="object-cover"
                priority
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="inline-flex items-center space-x-2 glass-panel px-4 py-2 mb-8"
          >
            <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
            <span className="text-sm font-medium tracking-wider uppercase text-gray-300">
              System Online
            </span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-5xl md:text-7xl font-bold tracking-tight"
          >
            Hi, I'm <span className="text-gradient-accent">{portfolioData.personal.name}</span>
          </motion.h1>

          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="h-12"
          >
            <p className="text-xl md:text-3xl text-gray-400 font-light">
              {headlines[headlineIndex]}
            </p>
          </motion.div>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed"
          >
            {portfolioData.about.description}
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-8"
          >
            <a href={portfolioData.personal.resumePdf} download target="_blank" rel="noopener noreferrer" className="w-full sm:w-auto px-8 py-4 bg-accent text-background font-semibold rounded-lg flex items-center justify-center space-x-2 hover:bg-[#00B3CC] transition-colors">
              <Download size={20} />
              <span>Download Resume</span>
            </a>
            <a href="#projects" className="w-full sm:w-auto px-8 py-4 glass-panel font-semibold rounded-lg flex items-center justify-center space-x-2 hover:bg-white/10 transition-colors group">
              <Terminal size={20} className="group-hover:text-accent transition-colors" />
              <span>Explore Projects</span>
              <ChevronRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
