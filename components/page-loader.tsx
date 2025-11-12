"use client"

import { useEffect, useState } from "react"
import { motion } from "framer-motion"

export function PageLoader() {
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    if (typeof window !== "undefined") {
      const hasVisited = sessionStorage.getItem("eqp_visited")
      if (hasVisited) {
        setIsLoading(false)
      } else {
        sessionStorage.setItem("eqp_visited", "true")
        const timer = setTimeout(() => {
          setIsLoading(false)
        }, 2500)
        return () => clearTimeout(timer)
      }
    }
  }, [])

  if (!isLoading) return null

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-gradient-to-br from-background via-background to-primary/5 backdrop-blur-sm"
    >
      <div className="flex flex-col items-center justify-center gap-6">
        {/* Logo with animated glow */}
        <motion.div
          animate={{
            scale: [1, 1.05, 1],
            rotate: [0, 2, -2, 0],
          }}
          transition={{
            duration: 2,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
          className="relative"
        >
          <motion.div
            animate={{
              boxShadow: [
                "0 0 20px rgba(2, 132, 199, 0.3)",
                "0 0 40px rgba(2, 132, 199, 0.6)",
                "0 0 20px rgba(2, 132, 199, 0.3)",
              ],
            }}
            transition={{
              duration: 2,
              repeat: Number.POSITIVE_INFINITY,
              ease: "easeInOut",
            }}
            className="relative px-4 py-2 rounded-full border-2 border-primary bg-gradient-to-br from-sky-400/10 to-cyan-400/10 flex items-center justify-center"
          >
            <span className="text-primary font-black text-xl">EQP</span>
          </motion.div>
        </motion.div>

        {/* Animated text */}
        <div className="flex flex-col items-center gap-2">
          <h2 className="text-2xl font-bold text-foreground">EQP Global</h2>
          <p className="text-sm text-muted-foreground">Education & Migration Partner</p>
        </div>

        {/* Animated loading bars */}
        <div className="flex items-center gap-1 mt-4">
          {[0, 1, 2, 3, 4].map((index) => (
            <motion.div
              key={index}
              animate={{
                scaleY: [0.5, 1, 0.5],
              }}
              transition={{
                duration: 0.8,
                repeat: Number.POSITIVE_INFINITY,
                delay: index * 0.1,
              }}
              className="w-1 h-6 bg-gradient-to-t from-primary to-cyan-400 rounded-full"
            />
          ))}
        </div>

        {/* Progress text */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-xs text-muted-foreground mt-6"
        >
          Preparing your journey...
        </motion.p>
      </div>

      {/* Animated background elements */}
      <motion.div
        animate={{
          rotate: 360,
        }}
        transition={{
          duration: 8,
          repeat: Number.POSITIVE_INFINITY,
          ease: "linear",
        }}
        className="absolute inset-0 flex items-center justify-center pointer-events-none"
      >
        <div className="w-40 h-40 border border-primary/20 rounded-full" />
      </motion.div>

      <motion.div
        animate={{
          rotate: -360,
        }}
        transition={{
          duration: 12,
          repeat: Number.POSITIVE_INFINITY,
          ease: "linear",
        }}
        className="absolute inset-0 flex items-center justify-center pointer-events-none"
      >
        <div className="w-56 h-56 border border-primary/10 rounded-full" />
      </motion.div>
    </motion.div>
  )
}
