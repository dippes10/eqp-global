"use client"

import { useEffect } from "react"

export function PerformanceMonitor() {
  useEffect(() => {
    if (typeof window !== "undefined" && "performance" in window) {
      window.addEventListener("load", () => {
        const perfData = window.performance.timing
        const pageLoadTime = perfData.loadEventEnd - perfData.navigationStart
        console.log(`[v0] Page load time: ${pageLoadTime}ms`)

        // Log Core Web Vitals
        if ("PerformanceObserver" in window) {
          try {
            const observer = new PerformanceObserver((list) => {
              for (const entry of list.getEntries()) {
                console.log(`[v0] ${entry.name}:`, entry)
              }
            })
            observer.observe({ entryTypes: ["largest-contentful-paint", "first-input", "layout-shift"] })
          } catch (e) {
            // Browser doesn't support PerformanceObserver
          }
        }
      })
    }
  }, [])

  return null
}
