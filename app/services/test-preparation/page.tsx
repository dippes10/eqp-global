"use client"

import { motion } from "framer-motion"
import { Zap } from "lucide-react"

const breadcrumbItems = ["Home", "Services", "Test Preparation"]

const tests = [
  { name: "IELTS", score: "8.5+", students: "200+", focus: "English proficiency" },
  { name: "TOEFL", score: "110+", students: "150+", focus: "Academic English" },
  { name: "GRE", score: "320+", students: "120+", focus: "Graduate exams" },
  { name: "GMAT", score: "700+", students: "100+", focus: "Business school" },
]

export default function TestPreparationPage() {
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
              <Zap className="h-7 w-7 text-accent" />
            </div>
            <div>
              <h1 className="text-4xl md:text-5xl font-bold mb-4">Test Preparation</h1>
              <p className="text-lg text-muted-foreground max-w-2xl">
                Master international standardized tests with our proven strategies and personalized coaching programs.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Tests */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {tests.map((test, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-card border border-border rounded-lg p-6 text-center"
            >
              <h3 className="text-2xl font-bold mb-3">{test.name}</h3>
              <p className="text-xs text-muted-foreground mb-3">{test.focus}</p>
              <div className="space-y-2 mb-4">
                <p className="text-sm">
                  <span className="font-bold text-primary">{test.score}</span>
                </p>
                <p className="text-xs text-muted-foreground">{test.students} students coached</p>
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
          <h2 className="text-3xl font-bold mb-4">Achieve Your Target Score</h2>
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">Join hundreds of successful test takers</p>
          <a
            href="/contact"
            className="inline-block bg-accent hover:bg-accent/90 text-accent-foreground px-8 py-3 rounded-lg font-semibold transition-all"
          >
            Start Preparation
          </a>
        </motion.div>
      </div>
    </div>
  )
}
