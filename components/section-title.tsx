"use client"

import { motion } from "framer-motion"

interface SectionTitleProps {
  title: string
  subtitle: string
  highlightWord?: string
  className?: string
  center?: boolean
}

export function SectionTitle({ title, subtitle, highlightWord, className = "", center = true }: SectionTitleProps) {
  const formattedTitle = highlightWord
    ? title.replace(highlightWord, `<span class="text-gradient">${highlightWord}</span>`)
    : title

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className={`${center ? "text-center" : ""} mb-16 ${className}`}
    >
      <h2
        className="text-3xl font-bold tracking-tight sm:text-4xl mb-4"
        dangerouslySetInnerHTML={{ __html: formattedTitle }}
      />
      <p className="text-muted-foreground max-w-2xl mx-auto">{subtitle}</p>
    </motion.div>
  )
}
