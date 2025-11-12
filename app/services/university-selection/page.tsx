"use client"

import { motion } from "framer-motion"
import { Briefcase, Globe, Users, Award } from "lucide-react"

const breadcrumbItems = ["Home", "Services", "University Selection"]

const universities = [
  { name: "University of Oxford", country: "UK", ranking: "#1", programs: "All Disciplines" },
  { name: "University of Cambridge", country: "UK", ranking: "#2", programs: "All Disciplines" },
  { name: "Harvard University", country: "USA", ranking: "#3", programs: "All Disciplines" },
  { name: "Stanford University", country: "USA", ranking: "#5", programs: "Engineering, Business" },
  { name: "MIT", country: "USA", ranking: "#6", programs: "STEM, Engineering" },
  { name: "University of Melbourne", country: "Australia", ranking: "#37", programs: "All Disciplines" },
  { name: "University of Toronto", country: "Canada", ranking: "#26", programs: "All Disciplines" },
  { name: "ETH Zurich", country: "Switzerland", ranking: "#9", programs: "STEM" },
]

const countries = [
  {
    name: "United Kingdom",
    universities: 150,
    description: "Home to world-class universities with centuries of academic excellence",
  },
  {
    name: "United States",
    universities: 200,
    description: "Leading innovation and research with diverse academic opportunities",
  },
  { name: "Canada", universities: 95, description: "High quality education with welcoming immigration policies" },
  {
    name: "Australia",
    universities: 43,
    description: "Excellent universities with post-study work visa opportunities",
  },
  { name: "Germany", universities: 400, description: "World-class education with affordable tuition in many programs" },
  {
    name: "Switzerland",
    universities: 50,
    description: "Premium education with strong focus on research and innovation",
  },
]

export default function UniversitySelectionPage() {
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
        {/* Hero Section */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-20">
          <div className="flex gap-4 items-start mb-6">
            <div className="w-14 h-14 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
              <Briefcase className="h-7 w-7 text-primary" />
            </div>
            <div>
              <h1 className="text-4xl md:text-5xl font-bold mb-4">University Selection</h1>
              <p className="text-lg text-muted-foreground max-w-2xl">
                Discover the perfect university that aligns with your academic aspirations, career goals, and lifestyle
                preferences. Our expert consultants provide personalized guidance through every step of the selection
                process.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Key Benefits */}
        <div className="grid md:grid-cols-3 gap-6 mb-20">
          {[
            { icon: Globe, title: "Global Network", desc: "Access to 1000+ partner universities worldwide" },
            { icon: Users, title: "Expert Advisors", desc: "Personalized guidance from experienced consultants" },
            { icon: Award, title: "Success Proven", desc: "95% acceptance rate into target universities" },
          ].map((benefit, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-card border border-border rounded-lg p-6"
            >
              <benefit.icon className="h-8 w-8 text-primary mb-3" />
              <h3 className="font-bold mb-2">{benefit.title}</h3>
              <p className="text-sm text-muted-foreground">{benefit.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Featured Universities */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <h2 className="text-3xl font-bold mb-8">Featured Universities</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {universities.map((uni, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                whileHover={{ y: -5 }}
                className="bg-gradient-to-br from-primary/5 to-accent/5 border border-primary/10 rounded-lg p-4 hover:border-primary/30 transition-all cursor-pointer"
              >
                <h4 className="font-bold text-sm mb-2">{uni.name}</h4>
                <p className="text-xs text-muted-foreground mb-2">
                  {uni.country} • Ranking {uni.ranking}
                </p>
                <p className="text-xs text-primary font-medium">{uni.programs}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Countries */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <h2 className="text-3xl font-bold mb-8">Study Destinations</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {countries.map((country, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-card border border-border rounded-lg p-6 hover:shadow-lg transition-all"
              >
                <div className="flex justify-between items-start mb-3">
                  <h3 className="text-xl font-bold">{country.name}</h3>
                  <span className="text-sm font-semibold bg-primary/10 text-primary px-3 py-1 rounded-full">
                    {country.universities}+ Universities
                  </span>
                </div>
                <p className="text-muted-foreground">{country.description}</p>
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
          <h2 className="text-3xl font-bold mb-4">Ready to Choose Your University?</h2>
          <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
            Let our experts help you find the perfect institution that matches your goals and aspirations.
          </p>
          <a
            href="/contact"
            className="inline-block bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-3 rounded-lg font-semibold transition-all"
          >
            Schedule Consultation
          </a>
        </motion.div>
      </div>
    </div>
  )
}
