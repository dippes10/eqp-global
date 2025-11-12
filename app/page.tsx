"use client"

import { motion } from "framer-motion"
import { HeroSection } from "@/components/hero-section"
import { ServicesSection } from "@/components/services-section"
import { BlogSection } from "@/components/blog-section"

const breadcrumbItems = ["Home"]

export default function Home() {
  return (
    <>
      {/* Breadcrumb Navigation with Animation */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="fixed top-20 left-4 md:left-6 z-40 pt-2"
      >
        <div className="flex items-center gap-2 text-xs md:text-sm">
          {breadcrumbItems.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: index * 0.1 }}
              className="flex items-center gap-2 px-3 py-1 rounded-full bg-primary/5 border border-primary/20 backdrop-blur-sm hover:bg-primary/10 transition-colors"
            >
              <span className="text-muted-foreground hover:text-primary transition-colors font-medium">{item}</span>
            </motion.div>
          ))}
        </div>
      </motion.div>

      <HeroSection />
      <ServicesSection />
      <BlogSection />
    </>
  )
}
