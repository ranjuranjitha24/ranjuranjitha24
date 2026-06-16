"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Search, FileText, User, Briefcase, Mail, Command } from "lucide-react"

export default function CommandPalette() {
  const [isOpen, setIsOpen] = useState(false)
  const [search, setSearch] = useState("")

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault()
        setIsOpen((open) => !open)
      }
      if (e.key === "Escape") setIsOpen(false)
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [])

  const actions = [
    { id: "about", title: "Go to About", icon: <User className="w-4 h-4" /> },
    { id: "projects", title: "View Projects", icon: <Briefcase className="w-4 h-4" /> },
    { id: "contact", title: "Contact Me", icon: <Mail className="w-4 h-4" /> },
    { id: "recruiter", title: "Toggle Recruiter Mode", icon: <FileText className="w-4 h-4 text-[#00E5FF]" /> },
  ]

  const filteredActions = actions.filter(action => action.title.toLowerCase().includes(search.toLowerCase()))

  const handleSelect = (id: string) => {
    setIsOpen(false)
    if (id === "recruiter") {
      alert("Recruiter Mode Activated! A concise summary modal would appear here.")
    } else {
      const element = document.getElementById(id)
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' })
      }
    }
  }

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />
            
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-xl glass-panel bg-[#050505]/90 border-[#00E5FF]/30 shadow-2xl overflow-hidden relative z-10"
            >
              <div className="flex items-center px-4 border-b border-white/10">
                <Search className="w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  autoFocus
                  placeholder="Type a command or search..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full bg-transparent border-none text-white px-4 py-4 focus:outline-none placeholder:text-gray-500"
                />
                <div className="flex items-center gap-1 text-xs text-gray-500 bg-white/5 px-2 py-1 rounded">
                  <Command className="w-3 h-3" /> K
                </div>
              </div>

              <div className="max-h-72 overflow-y-auto p-2">
                {filteredActions.length === 0 ? (
                  <div className="p-4 text-center text-gray-500 text-sm">No results found.</div>
                ) : (
                  filteredActions.map((action) => (
                    <button
                      key={action.id}
                      onClick={() => handleSelect(action.id)}
                      className="w-full flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-[#00E5FF]/10 hover:text-[#00E5FF] text-gray-300 transition-colors text-left"
                    >
                      {action.icon}
                      <span>{action.title}</span>
                    </button>
                  ))
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  )
}
