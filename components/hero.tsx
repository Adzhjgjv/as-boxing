"use client"

import { motion } from "framer-motion"
import { ChevronDown } from "lucide-react"
import Link from "next/link"
import { PictureImage } from "@/components/picture-image"
import { bookingMessages, createWhatsAppLink } from "@/lib/whatsapp"

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <PictureImage
          webpSrc="/image.webp"
          avifSrc="/image.avif"
          alt="Boxing in competition"
          fill
          className="object-cover object-[78%_center] sm:object-right"
          sizes="100vw"
          loading="eager"
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/75 via-black/55 to-black/65 sm:bg-black/20" />
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-28 sm:py-32">
        <div className="max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span             className="inline-block text-primary font-semibold uppercase tracking-[0.24em] sm:tracking-[0.3em] text-xs sm:text-sm mb-5 sm:mb-6"
>
              1-to-1 Boxing Coaching · Belvedere, Bexley
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-bold uppercase tracking-tight leading-none mb-5 sm:mb-6"
            style={{ fontFamily: 'var(--font-oswald), sans-serif' }}
          >
           Personal Trainer
<span className="block text-primary">Bexley</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-base sm:text-xl text-white/90 max-w-2xl mb-8 sm:mb-10 leading-relaxed"
          >
            AS Boxing &amp; Fitness provides one-to-one boxing coaching and a{" "}
            <Link href="/boxing-personal-trainer-bexley" className="underline decoration-primary/70 underline-offset-4 transition-colors hover:text-primary">
              personal trainer in Bexley
            </Link>{" "}
            for clients across Bexley and Erith. The coach trains clients at PureGym Erith as well as Belvedere Boxing Club at 66 Gilbert Rd, Belvedere, DA17 5DA. A 3x London Champion and active competitive boxer coaches in English and Polish.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <a
              href={createWhatsAppLink(bookingMessages.firstSession)}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-primary text-primary-foreground px-8 py-4 text-lg font-semibold uppercase tracking-wider hover:bg-primary/90 transition-all duration-300 text-center inline-flex items-center justify-center gap-2 group"
            >
              Book Your First Session
              <span className="group-hover:translate-x-1 transition-transform">→</span>
            </a>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="mt-12 sm:mt-16 grid grid-cols-2 sm:grid-cols-4 gap-6 sm:gap-8"
          >
            {[
              { value: "3X", label: "London Champion" },
              { value: "#2", label: "in England 2023" },
              { value: "40+", label: "Fights Experience" },
              { value: "#1", label: "King of the Ring, Sweden" },
            ].map((stat, index) => (
              <div key={index} className="text-center sm:text-left">
                                  <div className="text-4xl sm:text-6xl font-bold text-primary" style={{ fontFamily: 'var(--font-oswald), sans-serif' }}>

                  {stat.value}
                </div>
                <div className="text-xs sm:text-sm text-white/70 uppercase tracking-wider mt-2 sm:mt-3 text-center">
                  {stat.label}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          <ChevronDown className="text-primary w-8 h-8" />
        </motion.div>
      </motion.div>
    </section>
  )
}
