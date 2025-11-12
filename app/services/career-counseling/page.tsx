"use client"

import { motion } from "framer-motion"
import { Users, Briefcase, TrendingUp, BarChart3 } from "lucide-react"

const breadcrumbItems = ["Home", "Services", "Career Counseling"]

export default function CareerCounselingPage() {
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
            <div className="w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
              <Users className="h-7 w-7 text-primary" />
            </div>
            <div>
              <h1 className="text-4xl md:text-5xl font-bold mb-4">Career Counseling</h1>
              <p className="text-lg text-muted-foreground max-w-2xl">
                Shape your professional future with expert career guidance tailored to the global job market and your
                unique strengths.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Services */}
        <div className="grid md:grid-cols-2 gap-6 mb-20">
          {[
            {
              icon: Briefcase,
              title: "Career Path Planning",
              desc: "Identify the perfect career trajectory aligned with your skills and interests",
            },
            { icon: BarChart3, title: "Market Analysis", desc: "Understand global job markets and industry trends" },
            { icon: TrendingUp, title: "Professional Development", desc: "Build skills that employers value most" },
            { icon: Users, title: "Networking", desc: "Connect with industry professionals and mentors" },
          ].map((service, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-card border border-border rounded-lg p-6"
            >
              <service.icon className="h-8 w-8 text-primary mb-3" />
              <h3 className="font-bold mb-2">{service.title}</h3>
              <p className="text-sm text-muted-foreground">{service.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mb-20 py-12 bg-gradient-to-r from-primary/5 to-accent/5 rounded-xl border border-primary/10"
        >
          <h2 className="text-3xl font-bold mb-4">Start Your Career Journey</h2>
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
            Get personalized guidance for global career success
          </p>
          <a
            href="/contact"
            className="inline-block bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-3 rounded-lg font-semibold transition-all"
          >
            Book Consultation
          </a>
        </motion.div>
      </div>
    </div>
  )
}
