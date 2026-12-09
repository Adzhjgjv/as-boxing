"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { Shield, BadgeCheck, Dumbbell, Users } from "lucide-react"
import Link from "next/link"
import { getSiteCopy } from "@/content/site-copy"
import { gymTrainingVenueNotePl } from "@/content/pl/shared"
import { localizedPath, type Locale } from "@/lib/i18n"
import { businessAddressLine, businessName, gymTrainingVenueNote } from "@/lib/local-seo"

const featureIcons = [Shield, BadgeCheck, Dumbbell, Users]

export function About({ locale = "en" }: { locale?: Locale }) {
  const copy = getSiteCopy(locale).about
  const gymNote = locale === "pl" ? gymTrainingVenueNotePl : gymTrainingVenueNote
  const features = copy.features.map((feature, index) => ({
    icon: featureIcons[index],
    title: feature.title,
    description:
      index === 2
        ? gymNote
          ? `${copy.boxingWithGym} ${gymNote}`
          : copy.boxingWithoutGym
        : feature.description,
  }))
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="about" className="py-24 lg:py-32 bg-secondary/30">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div ref={ref} className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Video */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative aspect-[4/5] overflow-hidden">
              <video
                autoPlay
                muted
                loop
                playsInline
                className="w-full h-full object-cover"
              >
                <source src="/hero-video.mp4.mp4" type="video/mp4" />
              </video>
              <div className="absolute inset-0 bg-gradient-to-t from-background/50 to-transparent" />
            </div>
            <div className="absolute bottom-3 right-3 bg-primary p-6 sm:-bottom-6 sm:-right-6 sm:p-8">
              <div className="text-4xl sm:text-5xl font-bold text-primary-foreground" style={{ fontFamily: 'var(--font-oswald), sans-serif' }}>
                40+
              </div>
              <div className="text-sm uppercase tracking-wider text-primary-foreground/80">
                {copy.fights}
              </div>
            </div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <span className="text-primary font-semibold uppercase tracking-[0.3em] text-sm">
              {copy.eyebrow}
            </span>
            <h2
              className="text-4xl sm:text-5xl font-bold uppercase tracking-tight mt-4 mb-6"
              style={{ fontFamily: 'var(--font-oswald), sans-serif' }}
            >
              {copy.title}
            </h2>
            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                {copy.p1}
              </p>
              <p>
                {copy.p2Before} {gymNote}
              </p>
              <p className="text-foreground font-medium">
                {businessName}, {businessAddressLine}.{" "}
                <Link href={localizedPath(locale, "/about")} className="underline decoration-primary/70 underline-offset-4 hover:text-primary">
                  {copy.link}
                </Link>
              </p>
            </div>

            {/* Features Grid */}
            <div className="grid sm:grid-cols-2 gap-6 mt-10">
              {features.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                  className="flex gap-4"
                >
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-primary/10 flex items-center justify-center">
                      <feature.icon className="w-6 h-6 text-primary" />
                    </div>
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground mb-1">{feature.title}</h3>
                    <p className="text-sm text-muted-foreground">{feature.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
