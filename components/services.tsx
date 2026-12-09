"use client"

import { motion, useInView } from "framer-motion"
import { useRef } from "react"
import { Dumbbell, GraduationCap, Target } from "lucide-react"
import Link from "next/link"
import { bookingMessages, createWhatsAppLink } from "@/lib/whatsapp"

const services = [
  {
    icon: Dumbbell,
    title: "Strength and fat loss",
    href: "/personal-trainer-erith",
    text: "One-to-one gym sessions in Erith, built around your goal and your week.",
  },
  {
    icon: Target,
    title: "Boxing",
    href: "/boxing-coach-belvedere",
    text: "Pad work, bag work and technique at Belvedere Boxing Club or in Erith, for complete beginners up to competitors.",
  },
  {
    icon: GraduationCap,
    title: "Never trained before",
    href: "/personal-trainer-erith#beginners",
    text: "Start at your level, in the gym in Erith or with boxing basics at Belvedere. No experience needed.",
  },
]

export function Services() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="services" className="py-16 sm:py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center max-w-2xl mx-auto mb-10 sm:mb-16"
        >
          <span className="text-primary font-semibold uppercase tracking-[0.24em] sm:tracking-[0.3em] text-xs sm:text-sm">
            What I Offer
          </span>
          <h2
            className="text-4xl sm:text-5xl font-bold uppercase tracking-tight mt-4 mb-4"
            style={{ fontFamily: "var(--font-oswald), sans-serif" }}
          >
            How you can train
          </h2>
          <p className="text-muted-foreground text-base sm:text-lg">
            Gym sessions are in Erith. Boxing is at Belvedere Boxing Club, and can be added in Erith. See a{" "}
            <Link href="/personal-trainer-erith" className="underline decoration-primary/60 underline-offset-4 hover:text-primary">
              personal trainer in Erith
            </Link>
            .
          </p>
        </motion.div>

        <div className="grid gap-4 sm:grid-cols-3">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: index * 0.08 }}
            >
              <Link
                href={service.href}
                className="group flex h-full flex-col border border-border bg-card p-5 text-left hover:border-primary/50 sm:p-6"
              >
                <div className="mb-4 flex h-12 w-12 items-center justify-center bg-primary/10 group-hover:bg-primary/20">
                  <service.icon className="h-6 w-6 text-primary" />
                </div>
                <h3
                  className="text-lg font-bold uppercase tracking-tight sm:text-xl"
                  style={{ fontFamily: "var(--font-oswald), sans-serif" }}
                >
                  {service.title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-muted-foreground">{service.text}</p>
              </Link>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="text-center mt-10 sm:mt-12"
        >
          <a
            href={createWhatsAppLink(bookingMessages.general)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 bg-primary text-primary-foreground px-8 py-4 text-base sm:text-lg font-semibold uppercase tracking-wider hover:bg-primary/90 transition-all duration-300 group"
          >
            Book a Session
            <span className="group-hover:translate-x-1 transition-transform">→</span>
          </a>
        </motion.div>
      </div>
    </section>
  )
}
