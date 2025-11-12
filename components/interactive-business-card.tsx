"use client"

import { motion } from "framer-motion"
import { useState } from "react"
import { HeroScene } from "@/components/hero-scene"
import { Phone, Mail, MapPin, MessageCircle, Copy, Check } from "lucide-react"

export function InteractiveBusinessCard() {
  const [isFlipped, setIsFlipped] = useState(false)
  const [copied, setCopied] = useState<string | null>(null)

  const handleCopy = (text: string, type: string) => {
    navigator.clipboard.writeText(text)
    setCopied(type)
    setTimeout(() => setCopied(null), 2000)
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      className="w-full max-w-sm h-80 cursor-pointer perspective"
      onClick={() => setIsFlipped(!isFlipped)}
    >
      <motion.div
        initial={false}
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ duration: 0.6, type: "spring", stiffness: 300, damping: 30 }}
        style={{ transformStyle: "preserve-3d" }}
        className="relative w-full h-full"
      >
        {/* Front Side */}
        <motion.div style={{ backfaceVisibility: "hidden" }} className="absolute w-full h-full">
          <div className="relative w-full h-full rounded-2xl overflow-hidden shadow-2xl">
            {/* Background with gradient */}
            <div className="absolute inset-0 bg-gradient-to-br from-sky-400/20 to-cyan-400/20 dark:from-sky-900/30 dark:to-cyan-900/30" />

            {/* Hero Scene Background */}
            <div className="absolute inset-0">
              <HeroScene />
            </div>

            {/* Content Overlay */}
            <div className="relative z-10 flex flex-col justify-between h-full p-6 text-white">
              {/* Top Section */}
              <div>
                <motion.h2
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="text-2xl font-bold text-white drop-shadow-lg"
                >
                  EQP GLOBAL
                </motion.h2>
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3 }}
                  className="text-sm text-white/90 drop-shadow-md mt-1"
                >
                  Education & Immigration Consultancy
                </motion.p>
              </div>

              {/* Bottom Section */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="space-y-2 text-xs text-white/80 drop-shadow-lg"
              >
                <p>Global Education Solutions</p>
                <p>Student Success Story</p>
                <p className="text-white font-semibold">Click to flip →</p>
              </motion.div>
            </div>
          </div>
        </motion.div>

        {/* Back Side */}
        <motion.div style={{ backfaceVisibility: "hidden", rotateY: 180 }} className="absolute w-full h-full">
          <div className="relative w-full h-full rounded-2xl overflow-hidden shadow-2xl bg-card border border-border p-6 flex flex-col justify-between">
            <div>
              <motion.h3
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="font-bold text-primary mb-4"
              >
                Contact Details
              </motion.h3>
              <div className="space-y-3">
                {/* Email */}
                <motion.div
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.35 }}
                  className="flex items-start gap-2 group"
                >
                  <Mail className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                  <div className="flex-1 min-w-0">
                    <a
                      href="mailto:info@eqpglobal.com"
                      className="text-xs text-primary hover:text-primary/80 break-all"
                    >
                      info@eqpglobal.com
                    </a>
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation()
                      handleCopy("info@eqpglobal.com", "email")
                    }}
                    className="opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    {copied === "email" ? (
                      <Check className="h-4 w-4 text-green-500" />
                    ) : (
                      <Copy className="h-4 w-4 text-muted-foreground hover:text-primary" />
                    )}
                  </button>
                </motion.div>

                {/* Phone */}
                <motion.div
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 }}
                  className="flex items-start gap-2 group"
                >
                  <Phone className="h-4 w-4 text-accent flex-shrink-0 mt-0.5" />
                  <div className="flex-1">
                    <a href="tel:+977" className="text-xs text-accent hover:text-accent/80">
                      +977 1 XXXXXXX
                    </a>
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation()
                      handleCopy("+977 1 XXXXXXX", "phone")
                    }}
                    className="opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    {copied === "phone" ? (
                      <Check className="h-4 w-4 text-green-500" />
                    ) : (
                      <Copy className="h-4 w-4 text-muted-foreground hover:text-accent" />
                    )}
                  </button>
                </motion.div>

                {/* WhatsApp */}
                <motion.div
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.45 }}
                  className="flex items-start gap-2"
                >
                  <MessageCircle className="h-4 w-4 text-green-500 flex-shrink-0 mt-0.5" />
                  <a
                    href="https://wa.me/977"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-green-600 hover:text-green-700"
                  >
                    WhatsApp
                  </a>
                </motion.div>

                {/* Location */}
                <motion.div
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 }}
                  className="flex items-start gap-2"
                >
                  <MapPin className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                  <a
                    href="https://maps.app.goo.gl/gQCGBe8xK2xWgZR3A"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-primary hover:text-primary/80"
                  >
                    View Location
                  </a>
                </motion.div>
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.55 }}
              className="text-xs text-muted-foreground text-center"
            >
              ← Click to flip back
            </motion.div>
          </div>
        </motion.div>
      </motion.div>
    </motion.div>
  )
}
