"use client"

import { useRef, useEffect, useState } from "react"
import { useTheme } from "next-themes"
import { motion } from "framer-motion"

interface Particle {
  x: number
  y: number
  size: number
  speedX: number
  speedY: number
  color: string
}

export function HeroScene() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const { theme } = useTheme()
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 })
  const particlesRef = useRef<Particle[]>([])
  const mouseRef = useRef({ x: 0, y: 0 })
  const animationFrameRef = useRef<number>(0)

  useEffect(() => {
    const handleResize = () => {
      if (canvasRef.current) {
        const canvas = canvasRef.current
        const { width, height } = canvas.getBoundingClientRect()
        setDimensions({ width, height })
        canvas.width = width
        canvas.height = height
        initParticles()
      }
    }

    handleResize()
    window.addEventListener("resize", handleResize)
    return () => window.removeEventListener("resize", handleResize)
  }, [])

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (canvasRef.current) {
        const canvas = canvasRef.current
        const rect = canvas.getBoundingClientRect()
        mouseRef.current = {
          x: e.clientX - rect.left,
          y: e.clientY - rect.top,
        }
      }
    }

    window.addEventListener("mousemove", handleMouseMove)
    return () => window.removeEventListener("mousemove", handleMouseMove)
  }, [])

  const initParticles = () => {
    if (!canvasRef.current) return

    const { width, height } = canvasRef.current
    const particleCount = Math.min(Math.floor((width * height) / 10000), 100)
    const particles: Particle[] = []

    const primaryColor = theme === "dark" ? "rgba(255, 255, 255, 0.8)" : "rgba(2, 132, 199, 0.8)"
    const secondaryColor = theme === "dark" ? "rgba(200, 200, 200, 0.8)" : "rgba(6, 182, 212, 0.8)"

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        size: Math.random() * 4 + 2,
        speedX: (Math.random() - 0.5) * 0.5,
        speedY: (Math.random() - 0.5) * 0.5,
        color: Math.random() > 0.5 ? primaryColor : secondaryColor,
      })
    }

    particlesRef.current = particles
  }

  useEffect(() => {
    if (!canvasRef.current) return

    initParticles()

    const animate = () => {
      if (!canvasRef.current) return

      const canvas = canvasRef.current
      const ctx = canvas.getContext("2d")
      if (!ctx) return

      ctx.clearRect(0, 0, canvas.width, canvas.height)

      particlesRef.current.forEach((particle, i) => {
        particle.x += particle.speedX
        particle.y += particle.speedY

        if (particle.x < 0 || particle.x > canvas.width) particle.speedX *= -1
        if (particle.y < 0 || particle.y > canvas.height) particle.speedY *= -1

        ctx.beginPath()
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2)
        ctx.fillStyle = particle.color
        ctx.fill()

        const mouseDistance = Math.hypot(particle.x - mouseRef.current.x, particle.y - mouseRef.current.y)
        if (mouseDistance < 120) {
          ctx.beginPath()
          ctx.moveTo(particle.x, particle.y)
          ctx.lineTo(mouseRef.current.x, mouseRef.current.y)
          ctx.strokeStyle =
            theme === "dark"
              ? `rgba(255, 255, 255, ${0.3 - mouseDistance / 400})`
              : `rgba(2, 132, 199, ${0.3 - mouseDistance / 400})`
          ctx.lineWidth = 0.5
          ctx.stroke()
        }

        for (let j = i + 1; j < particlesRef.current.length; j++) {
          const particle2 = particlesRef.current[j]
          const distance = Math.hypot(particle.x - particle2.x, particle.y - particle2.y)

          if (distance < 100) {
            ctx.beginPath()
            ctx.moveTo(particle.x, particle.y)
            ctx.lineTo(particle2.x, particle2.y)
            ctx.strokeStyle =
              theme === "dark"
                ? `rgba(255, 255, 255, ${0.2 - distance / 500})`
                : `rgba(2, 132, 199, ${0.2 - distance / 500})`
            ctx.lineWidth = 0.5
            ctx.stroke()
          }
        }
      })

      animationFrameRef.current = requestAnimationFrame(animate)
    }

    animate()

    return () => {
      cancelAnimationFrame(animationFrameRef.current)
    }
  }, [theme])

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
      className="absolute inset-0 -z-10"
    >
      <canvas
        ref={canvasRef}
        className="w-full h-full"
        style={{
          background:
            theme === "dark"
              ? "radial-gradient(circle at center, rgba(15, 15, 15, 0.3) 0%, rgba(0, 0, 0, 0.9) 100%)"
              : "radial-gradient(circle at center, rgba(240, 249, 255, 0.3) 0%, rgba(255, 255, 255, 0.9) 100%)",
        }}
      />
    </motion.div>
  )
}
