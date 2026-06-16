"use client"

import { motion } from "framer-motion"
import { Github, Code2, TerminalSquare, Activity } from "lucide-react"

export default function AIDashboardSection() {
  return (
    <section id="dashboard" className="py-24 relative bg-background">
      <div className="container mx-auto px-4 max-w-6xl">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Command <span className="text-gradient-accent">Center</span></h2>
          <div className="w-24 h-1 bg-[#00E5FF] mx-auto rounded-full"></div>
          <p className="mt-4 text-gray-400">Live metrics from my developer profiles.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {[
            { label: "GitHub Contributions", value: "850+", icon: <Github className="w-5 h-5" />, color: "text-green-400" },
            { label: "LeetCode Problems", value: "100", icon: <Code2 className="w-5 h-5" />, color: "text-yellow-400" },
            { label: "HackerRank Score", value: "Top 5%", icon: <TerminalSquare className="w-5 h-5" />, color: "text-[#00E5FF]" },
            { label: "Projects Deployed", value: "2", icon: <Activity className="w-5 h-5" />, color: "text-purple-400" },
          ].map((stat, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="glass-panel p-6"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className={`p-2 bg-white/5 rounded-lg ${stat.color}`}>
                  {stat.icon}
                </div>
                <h4 className="text-sm font-medium text-gray-400">{stat.label}</h4>
              </div>
              <div className="text-3xl font-bold text-white">{stat.value}</div>
            </motion.div>
          ))}
        </div>

        {/* Mock Chart Area */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-panel p-8 h-64 flex flex-col items-center justify-center border border-white/10"
        >
          <Activity className="w-12 h-12 text-[#00E5FF]/50 mb-4 animate-pulse" />
          <h3 className="text-xl font-medium text-gray-300">Activity Heatmap Syncing...</h3>
          <p className="text-sm text-gray-500 mt-2">Connecting to APIs to render activity graphs.</p>
        </motion.div>
      </div>
    </section>
  )
}
