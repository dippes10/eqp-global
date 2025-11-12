"use client"

import Link from "next/link"
import { useState, useEffect } from "react"
import { Menu, X } from "lucide-react"
import { motion } from "framer-motion"
import { CreativeThemeToggle } from "@/components/creative-theme-toggle"
import { NAV_LINKS } from "@/lib/constants"
import { useScrollSpy } from "@/hooks/use-scroll-spy"

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const activeSection = useScrollSpy(
    NAV_LINKS.map((link) => link.href.replace("#", "") || "home"),
    100,
  )

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }

    window.addEventListener("scroll", handleScroll)
    handleScroll()

    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const handleNavClick = (href: string, label: string) => {
    setMobileMenuOpen(false)

    if (href === "/") {
      window.scrollTo({ top: 0, behavior: "smooth" })
      return
    }

    if (href.startsWith("/")) {
      window.location.href = href
      return
    }

    if (href.startsWith("#")) {
      const element = document.getElementById(href.substring(1))
      if (element) {
        const offsetTop = element.offsetTop
        window.scrollTo({
          top: offsetTop,
          behavior: "smooth",
        })
      }
    }
  }

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className={`sticky top-0 z-50 w-full backdrop-blur-lg transition-all duration-300 ${
        scrolled ? "bg-background/80 shadow-md border-b border-border" : "bg-transparent"
      }`}
    >
      <div className="container flex h-16 items-center justify-between">
        <Link
          href="/"
          className="flex items-center gap-2 font-bold text-base sm:text-lg"
          onClick={() => handleNavClick("/", "Home")}
        >
          <motion.img
            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/503267989_17876746551344305_5625242248257420328_n-zwvp8m6Q0B3mHPjGpM2etgm6bhAIOF.jpg"
            alt="EQP Global Logo"
            className="h-12 w-auto object-contain"
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 400, damping: 10 }}
          />
        </Link>

        <div className="hidden md:flex items-center gap-2">
          <nav className="flex items-center gap-6">
            {NAV_LINKS.map((route, index) => (
              <motion.div
                key={route.href}
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index }}
              >
                <Link
                  href={route.href}
                  className={`text-sm font-medium transition-colors hover:text-primary relative ${
                    route.label === "Home"
                      ? "text-primary" // Home text always sky blue
                      : (route.href === "/" && activeSection === "home") || route.href === `#${activeSection}`
                        ? "text-foreground"
                        : "text-muted-foreground"
                  }`}
                  onClick={(e) => {
                    e.preventDefault()
                    handleNavClick(route.href, route.label)
                  }}
                >
                  {route.label}
                  {((route.href === "/" && activeSection === "home") || route.href === `#${activeSection}`) && (
                    <motion.span
                      className="absolute -bottom-1 left-0 w-full h-0.5 bg-primary"
                      layoutId="activeSection"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                </Link>
              </motion.div>
            ))}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.7 }}
            >
              <CreativeThemeToggle />
            </motion.div>
          </nav>
        </div>

        <div className="flex items-center gap-4 md:hidden">
          <CreativeThemeToggle />
          <button
            className="text-foreground"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-16 left-0 right-0 bg-background/95 backdrop-blur-lg border-b md:hidden"
          >
            <nav className="container flex flex-col py-4 gap-4">
              {NAV_LINKS.map((route) => (
                <Link
                  key={route.href}
                  href={route.href}
                  className={`text-sm font-medium transition-colors hover:text-primary ${
                    route.label === "Home"
                      ? "text-primary"
                      : (route.href === "/" && activeSection === "home") || route.href === `#${activeSection}`
                        ? "text-foreground"
                        : "text-muted-foreground"
                  }`}
                  onClick={(e) => {
                    e.preventDefault()
                    handleNavClick(route.href, route.label)
                  }}
                >
                  {route.label}
                </Link>
              ))}
            </nav>
          </motion.div>
        )}
      </div>
    </motion.header>
  )
}
