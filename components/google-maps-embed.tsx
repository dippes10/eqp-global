"use client"

import { motion } from "framer-motion"
import { MapPin, ExternalLink } from "lucide-react"

interface GoogleMapsEmbedProps {
  title?: string
  compact?: boolean
}

export function GoogleMapsEmbed({ title = "Our Location", compact = false }: GoogleMapsEmbedProps) {
  const mapsUrl = "https://maps.app.goo.gl/gQCGBe8xK2xWgZR3A"
  const embedUrl =
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3532.5456078!2d85.3!3d27.7!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39eb1234567890ab%3A0x1234567890abcdef!2sEQP%20Global!5e0!3m2!1sen!2sus!4v1234567890"

  if (compact) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        className="group relative h-64 rounded-lg overflow-hidden cursor-pointer shadow-lg hover:shadow-xl transition-all"
      >
        <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className="relative block w-full h-full">
          <iframe
            src={embedUrl}
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="group-hover:brightness-110 transition-all duration-300"
          />

          {/* Overlay */}
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center">
            <motion.div
              whileHover={{ scale: 1.1 }}
              className="opacity-0 group-hover:opacity-100 transition-opacity bg-white/90 text-foreground px-4 py-2 rounded-lg flex items-center gap-2 font-semibold"
            >
              <ExternalLink className="h-4 w-4" />
              Open in Maps
            </motion.div>
          </div>
        </a>
      </motion.div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="space-y-4"
    >
      <div className="flex items-center gap-3">
        <MapPin className="h-6 w-6 text-primary" />
        <h3 className="text-2xl font-bold">{title}</h3>
      </div>

      <div className="group relative h-96 rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all">
        <iframe
          src={embedUrl}
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="group-hover:brightness-110 transition-all duration-300"
        />

        {/* Click to open overlay */}
        <a
          href={mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-center pb-6"
        >
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="bg-primary hover:bg-primary/90 text-primary-foreground px-6 py-3 rounded-lg font-semibold flex items-center gap-2 shadow-lg"
          >
            <ExternalLink className="h-4 w-4" />
            View Full Map
          </motion.div>
        </a>
      </div>
    </motion.div>
  )
}
