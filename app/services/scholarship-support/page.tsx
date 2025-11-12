"use client"

import { motion } from "framer-motion"
import { Lightbulb, Award } from "lucide-react"

const breadcrumbItems = ["Home", "Services", "Scholarship Support"]

const scholarships = [
  { name: "Merit-Based Scholarships", coverage: "50-100%", count: "500+", desc: "Excellence in academics" },
  { name: "Need-Based Aid", coverage: "25-80%", count: "400+", desc: "Financial assistance" },
  { name: "Country-Specific", coverage: "40-70%", count: "300+", desc: "Regional opportunities" },
  { name: "Subject-Specific", coverage: "30-100%", count: "250+", desc: "Field-focused funding" },
]

export default function ScholarshipSupportPage() {
  return (
    <div className="min-h-screen pt-20">
      {/* Breadcrumb */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="container px-4 md:px-6 mb-8"
      >
        <div className="flex items-center gap-2 text-sm flex-wrap">
          {breadcrumbItems.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: index * 0.1 }}
            >
              <a href={index === 0 ? "/" : "#"} className="text-muted-foreground hover:text-primary transition-colors">
                {item}
              </a>
              {index < breadcrumbItems.length - 1 && <span className="text-muted-foreground ml-2">/</span>}
            </motion.div>
          ))}
        </div>
      </motion.div>

      <div className="container px-4 md:px-6">
        {/* Hero */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-20">
          <div className="flex gap-4 items-start mb-6">
            <div className="w-14 h-14 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0">
              <Lightbulb className="h-7 w-7 text-accent" />
            </div>
            <div>
              <h1 className="text-4xl md:text-5xl font-bold mb-4">Scholarship Support</h1>
              <p className="text-lg text-muted-foreground max-w-2xl">
                Unlock your education potential with our comprehensive scholarship guidance. We help you find and secure
                funding opportunities tailored to your profile.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Scholarships */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {scholarships.map((scholarship, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-card border border-border rounded-lg p-6"
            >
              <Award className="h-8 w-8 text-accent mb-3" />
              <h3 className="font-bold mb-1">{scholarship.name}</h3>
              <p className="text-xs text-muted-foreground mb-3">{scholarship.desc}</p>
              <div className="space-y-1 text-xs">
                <p>
                  <span className="text-accent font-semibold">{scholarship.coverage}</span> coverage
                </p>
                <p>{scholarship.count} opportunities</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mb-20 py-12 bg-gradient-to-r from-accent/5 to-primary/5 rounded-xl border border-accent/10"
        >
          <h2 className="text-3xl font-bold mb-4">Find Your Scholarship</h2>
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">Let us guide you to financial opportunities</p>
          <a
            href="/contact"
            className="inline-block bg-accent hover:bg-accent/90 text-accent-foreground px-8 py-3 rounded-lg font-semibold transition-all"
          >
            Explore Opportunities
          </a>
        </motion.div>
      </div>
    </div>
  )
}
