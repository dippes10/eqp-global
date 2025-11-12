"use client"

import { useTheme } from "next-themes"
import { useEffect, useState } from "react"
import { motion } from "framer-motion"
import { Moon, Sun } from "lucide-react"

export function CreativeThemeToggle() {
  const [mounted, setMounted] = useState(false)
  const { theme, setTheme } = useTheme()

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return <div className="w-12 h-6" />
  }

  return (
    <motion.button
      onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
      className="relative inline-flex items-center justify-center rounded-full p-0 transition-all duration-300 hover:shadow-lg"
      aria-label="Toggle theme"
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
    >
      <div className="relative w-12 h-6 bg-gradient-to-r from-sky-300 to-sky-200 dark:from-slate-700 dark:to-slate-800 rounded-full flex items-center px-1 transition-all duration-300 border-none">
        <motion.div
          initial={false}
          animate={{
            x: theme === "dark" ? 20 : 0,
          }}
          transition={{ type: "spring", stiffness: 500, damping: 30 }}
          className="relative w-5 h-5 bg-white rounded-full shadow-md flex items-center justify-center"
        >
          {theme === "dark" ? (
            <Moon size={14} className="text-slate-700" />
          ) : (
            <Sun size={14} className="text-amber-500" />
          )}
        </motion.div>
      </div>
    </motion.button>
  )
}
