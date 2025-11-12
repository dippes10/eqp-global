"use client"

import { motion, AnimatePresence } from "framer-motion"
import { SectionTitle } from "@/components/section-title"
import { Briefcase, TrendingUp, Lightbulb, Users, BarChart3, Zap, ChevronDown } from "lucide-react"
import { useState } from "react"

const services = [
  {
    icon: Briefcase,
    title: "University Selection",
    description: "Expert guidance in choosing the perfect university fit for your academic goals and aspirations.",
    countries: ["UK", "USA", "Canada", "Australia", "Germany"],
    universities: ["Oxford", "Cambridge", "Harvard", "MIT", "Stanford"],
    href: "/services/university-selection",
  },
  {
    icon: TrendingUp,
    title: "Visa & Immigration",
    description:
      "Complete support with student visa applications and immigration processes to ensure smooth transitions abroad.",
    countries: ["UK", "USA", "Canada", "Australia", "New Zealand"],
    universities: ["All major universities"],
    href: "/services/visa-immigration",
  },
  {
    icon: Lightbulb,
    title: "Scholarship Support",
    description:
      "Access to exclusive scholarships and financial aid opportunities from leading international institutions.",
    countries: ["UK", "USA", "Canada", "Australia", "Europe"],
    universities: ["Top 500 Universities Worldwide"],
    href: "/services/scholarship-support",
  },
  {
    icon: Users,
    title: "Career Counseling",
    description: "Strategic career guidance and professional development planning for global opportunities.",
    countries: ["UK", "USA", "Canada", "Australia", "Singapore"],
    universities: ["Career aligned universities"],
    href: "/services/career-counseling",
  },
  {
    icon: BarChart3,
    title: "Test Preparation",
    description: "Comprehensive preparation for IELTS, TOEFL, GRE, GMAT and other international standardized tests.",
    countries: ["All Countries"],
    universities: ["All major universities"],
    href: "/services/test-preparation",
  },
  {
    icon: Zap,
    title: "Profile Building",
    description:
      "Develop a strong academic profile with guidance on applications, essays, and extracurricular activities.",
    countries: ["UK", "USA", "Canada", "Australia", "Europe"],
    universities: ["Ivy League & Russell Group"],
  },
]

export function ServicesSection() {
  const [expandedService, setExpandedService] = useState<number | null>(null)

  return (
    <section id="services" className="py-20 md:py-28 bg-secondary/5">
      <div className="container px-4 md:px-6">
        <SectionTitle
          title="Our Services"
          subtitle="Comprehensive consulting solutions tailored to drive your success"
          highlightWord="Services"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon
            const isExpanded = expandedService === index

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="h-full"
              >
                <motion.div
                  onClick={() => setExpandedService(isExpanded ? null : index)}
                  className="bg-card border border-border rounded-xl p-6 shadow-lg hover:shadow-xl transition-all cursor-pointer h-full flex flex-col group hover:-translate-y-1"
                  layout
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                      <Icon className="h-6 w-6 text-primary" />
                    </div>
                    <motion.div animate={{ rotate: isExpanded ? 180 : 0 }} transition={{ duration: 0.3 }}>
                      <ChevronDown className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors" />
                    </motion.div>
                  </div>
                  <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">{service.title}</h3>
                  <p className="text-muted-foreground text-sm mb-4 flex-grow">{service.description}</p>

                  <AnimatePresence>
                    {isExpanded && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                        className="mt-4 pt-4 border-t border-border space-y-3"
                      >
                        <div>
                          <h4 className="text-xs font-semibold text-primary mb-2 uppercase">Countries</h4>
                          <div className="flex flex-wrap gap-2">
                            {service.countries.map((country) => (
                              <motion.span
                                key={country}
                                initial={{ opacity: 0, scale: 0.8 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-full hover:bg-primary/20 transition-colors"
                              >
                                {country}
                              </motion.span>
                            ))}
                          </div>
                        </div>

                        <div>
                          <h4 className="text-xs font-semibold text-accent mb-2 uppercase">Top Universities</h4>
                          <div className="flex flex-wrap gap-2">
                            {service.universities.map((university) => (
                              <motion.span
                                key={university}
                                initial={{ opacity: 0, scale: 0.8 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="text-xs bg-accent/10 text-accent px-2 py-1 rounded-full hover:bg-accent/20 transition-colors"
                              >
                                {university}
                              </motion.span>
                            ))}
                          </div>
                        </div>

                        <motion.a
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          href={service.href}
                          className="inline-block mt-3 text-sm font-semibold text-primary hover:text-primary/80 transition-colors"
                        >
                          Learn more →
                        </motion.a>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              </motion.div>
            )
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-16 text-center"
        >
          <div className="bg-card border border-border rounded-xl p-8 max-w-3xl mx-auto">
            <h3 className="text-2xl font-bold mb-4">Ready to transform your future?</h3>
            <p className="text-muted-foreground mb-6">
              Let's discuss how our comprehensive consultancy services can help you achieve your global education dreams
              and career aspirations.
            </p>
            <a
              href="/contact"
              className="inline-flex items-center justify-center bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-3 rounded-full font-medium transition-colors shadow-lg hover:shadow-primary/40"
            >
              Start Your Journey
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
