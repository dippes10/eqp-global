"use client"

import { motion } from "framer-motion"
import { ArrowDown, ArrowRight } from "lucide-react"
import { useEffect, useState } from "react"
import { TYPING_ROLES, PERSONAL_INFO } from "@/lib/constants"
import { Github, Linkedin, Mail } from "lucide-react"
import { HeroScene } from "@/components/hero-scene"

export function HeroSection() {
  const [currentRoleIndex, setCurrentRoleIndex] = useState(0)
  const [displayedRole, setDisplayedRole] = useState(TYPING_ROLES[0])
  const [isTyping, setIsTyping] = useState(true)

  useEffect(() => {
    const role = TYPING_ROLES[currentRoleIndex]

    if (isTyping) {
      if (displayedRole.length < role.length) {
        const timeoutId = setTimeout(() => {
          setDisplayedRole(role.substring(0, displayedRole.length + 1))
        }, 100)
        return () => clearTimeout(timeoutId)
      } else {
        setIsTyping(false)
        const timeoutId = setTimeout(() => {
          setIsTyping(false)
        }, 2000)
        return () => clearTimeout(timeoutId)
      }
    } else {
      if (displayedRole.length > 0) {
        const timeoutId = setTimeout(() => {
          setDisplayedRole(displayedRole.substring(0, displayedRole.length - 1))
        }, 50)
        return () => clearTimeout(timeoutId)
      } else {
        setIsTyping(true)
        setCurrentRoleIndex((currentRoleIndex + 1) % TYPING_ROLES.length)
      }
    }
  }, [displayedRole, isTyping, currentRoleIndex])

  return (
    <section className="relative min-h-[calc(100vh-4rem)] w-full flex flex-col items-center justify-center overflow-hidden">
      {/* Background gradient */}
      <HeroScene />

      <div className="container relative z-10 mx-auto px-4 py-16 sm:px-6 lg:px-8 flex flex-col items-center justify-center text-center">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="mx-auto max-w-4xl"
        >
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl"
          >
            <span className="block">Unlock Your Business</span>
            <span className="block text-gradient mt-2">Transformation</span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="h-10 flex justify-center items-center mb-6 mt-8"
          >
            <span className="text-lg sm:text-xl md:text-2xl font-medium">
              <span className="text-muted-foreground">We are </span>
              <span className="text-primary relative font-bold">
                {displayedRole}
                <span
                  className={`absolute right-[-4px] top-0 h-full w-[2px] bg-primary ${
                    isTyping ? "animate-pulse" : "opacity-0"
                  }`}
                ></span>
              </span>
            </span>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.6 }}
            className="mt-6 text-base sm:text-lg leading-8 text-muted-foreground max-w-2xl mx-auto"
          >
            {PERSONAL_INFO.description}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.8 }}
            className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6"
          >
            <a
              href="#contact"
              className="flex items-center gap-2 bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-3 rounded-full font-semibold shadow-lg hover:shadow-primary/20 transition-all duration-300 hover:scale-105"
            >
              Get Started
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#services"
              className="w-full sm:w-auto rounded-full bg-secondary/10 hover:bg-secondary/20 border border-secondary px-8 py-3 text-sm font-semibold text-foreground transition-all duration-300 hover:scale-105"
            >
              Explore Services
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 1 }}
            className="mt-12 flex justify-center space-x-6"
          >
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-foreground transition-colors"
              aria-label="GitHub"
            >
              <Github className="h-6 w-6" />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-foreground transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin className="h-6 w-6" />
            </a>
            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              className="text-muted-foreground hover:text-foreground transition-colors"
              aria-label="Email"
            >
              <Mail className="h-6 w-6" />
            </a>
          </motion.div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 1.2 }}
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2 items-center flex flex-col"
      >
        <a
          href="#services"
          className="flex flex-col items-center text-muted-foreground hover:text-foreground transition-colors"
        >
          <span className="text-sm mb-2">Scroll Down</span>
          <ArrowDown className="h-5 w-5 animate-bounce" />
        </a>
      </motion.div>
    </section>
  )
}
