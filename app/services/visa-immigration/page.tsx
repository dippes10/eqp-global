"use client"

import { motion } from "framer-motion"
import { TrendingUp, CheckCircle, Clock } from "lucide-react"

const breadcrumbItems = ["Home", "Services", "Visa & Immigration"]

const visaTypes = [
  {
    type: "Student Visa",
    description: "UK Tier 4 Student Visa, US F-1 Visa, Australian Student Visa and more",
    requirements: ["Valid Passport", "Admission Letter", "Financial Proof", "IELTS Score"],
    timeline: "4-8 weeks",
  },
  {
    type: "Work Visa",
    description: "Skilled worker visas and post-study work permits for career opportunities",
    requirements: ["Job Offer", "Qualification Proof", "Financial Stability", "Health Check"],
    timeline: "6-12 weeks",
  },
  {
    type: "Partnership Visa",
    description: "Visa sponsorship for partners and family members",
    requirements: ["Relationship Proof", "Financial Support", "Health Check", "Character Assessment"],
    timeline: "3-6 months",
  },
]

export default function VisaImmigrationPage() {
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
              <TrendingUp className="h-7 w-7 text-primary" />
            </div>
            <div>
              <h1 className="text-4xl md:text-5xl font-bold mb-4">Visa & Immigration</h1>
              <p className="text-lg text-muted-foreground max-w-2xl">
                Navigate complex visa processes with confidence. Our experienced immigration consultants provide
                comprehensive support for all visa types and countries.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Visa Types */}
        <div className="grid md:grid-cols-3 gap-6 mb-20">
          {visaTypes.map((visa, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-card border border-border rounded-lg p-6 hover:shadow-lg transition-all"
            >
              <h3 className="text-xl font-bold mb-2">{visa.type}</h3>
              <p className="text-sm text-muted-foreground mb-4">{visa.description}</p>
              <div className="mb-4">
                <p className="text-xs font-semibold text-primary mb-2 uppercase">Requirements</p>
                <ul className="space-y-1">
                  {visa.requirements.map((req, j) => (
                    <li key={j} className="text-xs text-muted-foreground flex items-center gap-2">
                      <CheckCircle className="h-3 w-3 text-accent flex-shrink-0" />
                      {req}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Clock className="h-4 w-4 text-primary" />
                <span className="font-semibold">{visa.timeline}</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Process */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <h2 className="text-3xl font-bold mb-8">Our Process</h2>
          <div className="space-y-4">
            {[
              { step: 1, title: "Assessment", desc: "We evaluate your profile and visa eligibility" },
              { step: 2, title: "Documentation", desc: "Complete preparation of all required documents" },
              { step: 3, title: "Application", desc: "Submission and tracking of your visa application" },
              { step: 4, title: "Interview Prep", desc: "Mock interviews and preparation guidance" },
              { step: 5, title: "Approval", desc: "Celebration and post-approval support" },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="flex gap-4 items-start"
              >
                <div className="w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold flex-shrink-0">
                  {item.step}
                </div>
                <div>
                  <h3 className="font-bold">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mb-20 py-12 bg-gradient-to-r from-primary/5 to-accent/5 rounded-xl border border-primary/10"
        >
          <h2 className="text-3xl font-bold mb-4">Start Your Visa Journey</h2>
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">Get expert guidance every step of the way</p>
          <a
            href="/contact"
            className="inline-block bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-3 rounded-lg font-semibold transition-all"
          >
            Begin Consultation
          </a>
        </motion.div>
      </div>
    </div>
  )
}
