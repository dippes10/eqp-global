"use client"

import { motion } from "framer-motion"
import { Mail, Phone, MessageCircle, Linkedin, MapPin, ArrowRight } from "lucide-react"
import Link from "next/link"
import { PERSONAL_INFO } from "@/lib/constants"

const footerSections = [
  {
    title: "Quick Links",
    links: [
      { label: "Home", href: "/" },
      { label: "Services", href: "#services" },
      { label: "Insights", href: "/blog" },
      { label: "Community", href: "/community" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Services",
    links: [
      { label: "University Selection", href: "#services" },
      { label: "Visa & Immigration", href: "#services" },
      { label: "Scholarship Support", href: "#services" },
      { label: "Career Counseling", href: "#services" },
      { label: "Test Preparation", href: "#services" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About Us", href: "#" },
      { label: "Success Stories", href: "/blog" },
      { label: "Blog", href: "/blog" },
      { label: "FAQ", href: "#" },
      { label: "Privacy Policy", href: "#" },
    ],
  },
]

const contactInfo = [
  {
    icon: Mail,
    label: "Email",
    value: "info@eqpglobal.com",
    href: "mailto:info@eqpglobal.com",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+977 1 XXXXXXX",
    href: "tel:+977",
  },
  {
    icon: MessageCircle,
    label: "WhatsApp",
    value: "+977 98XXXXXXXX",
    href: "https://wa.me/977",
  },
  {
    icon: MapPin,
    label: "Location",
    value: "Global Operations",
    href: "https://maps.app.goo.gl/gQCGBe8xK2xWgZR3A",
  },
]

const socialLinks = [
  {
    icon: Linkedin,
    label: "LinkedIn",
    href: "https://linkedin.com",
  },
  {
    icon: MessageCircle,
    label: "WhatsApp",
    href: "https://wa.me/977",
  },
  {
    icon: Mail,
    label: "Email",
    href: "mailto:info@eqpglobal.com",
  },
]

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-card border-t border-border">
      {/* Main Footer Content */}
      <div className="container px-4 md:px-6 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-12 mb-12">
          {/* Brand Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="md:col-span-2 space-y-4"
          >
            <Link href="/" className="inline-block">
              <div className="relative px-4 py-2 rounded-full border-2 border-primary bg-gradient-to-br from-sky-400/10 to-cyan-400/10 flex items-center justify-center hover:shadow-lg transition-shadow">
                <span className="text-primary font-black text-base">EQP GLOBAL</span>
              </div>
            </Link>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Empowering global education through expert consultancy, guiding Nepali students toward their dreams and
              international success.
            </p>
            {/* Social links section */}
            <div className="flex gap-3 pt-2">
              {socialLinks.map((social, index) => {
                const Icon = social.icon
                return (
                  <motion.a
                    key={index}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.1, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary hover:bg-primary/20 transition-colors"
                    title={social.label}
                  >
                    <Icon size={18} />
                  </motion.a>
                )
              })}
            </div>
          </motion.div>

          {/* Footer Links */}
          {footerSections.map((section, sectionIndex) => (
            <motion.div
              key={section.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 * (sectionIndex + 1) }}
              className="space-y-4"
            >
              <h3 className="font-semibold text-foreground">{section.title}</h3>
              <ul className="space-y-2">
                {section.links.map((link) => (
                  <motion.li key={link.label} whileHover={{ x: 4 }} className="group">
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground hover:text-primary transition-colors flex items-center gap-1"
                    >
                      {link.label}
                      <ArrowRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                    </Link>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Contact Information */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12 pb-12 border-b border-border"
        >
          {contactInfo.map((contact, index) => {
            const Icon = contact.icon
            return (
              <motion.a
                key={index}
                href={contact.href}
                target={contact.href.startsWith("http") ? "_blank" : undefined}
                rel={contact.href.startsWith("http") ? "noopener noreferrer" : undefined}
                whileHover={{ y: -2 }}
                className="group p-4 rounded-lg bg-secondary/30 border border-border hover:border-primary/30 hover:bg-secondary/50 transition-all"
              >
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 transition-colors">
                    <Icon size={18} className="text-primary" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-muted-foreground uppercase">{contact.label}</p>
                    <p className="text-sm font-medium text-foreground truncate group-hover:text-primary transition-colors">
                      {contact.value}
                    </p>
                  </div>
                </div>
              </motion.a>
            )
          })}
        </motion.div>

        {/* Bottom Footer */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center md:text-left"
          >
            <p>
              &copy; {currentYear} {PERSONAL_INFO.name}. All rights reserved.{" "}
              <span className="text-primary font-semibold">Empowering Global Education.</span>
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="flex gap-6"
          >
            <a href="#" className="hover:text-primary transition-colors">
              Privacy
            </a>
            <a href="#" className="hover:text-primary transition-colors">
              Terms
            </a>
            <a href="#" className="hover:text-primary transition-colors">
              Cookies
            </a>
          </motion.div>
        </div>
      </div>
    </footer>
  )
}
