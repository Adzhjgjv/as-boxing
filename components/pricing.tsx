"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import { Check } from "lucide-react"
import Link from "next/link"
import { getTrainingPackages } from "@/content/packages"
import { getSiteCopy } from "@/content/site-copy"
import { localizedPath, type Locale } from "@/lib/i18n"
import { type TrainingPackageId } from "@/lib/local-seo"
import { createWhatsAppLink, getBookingMessages } from "@/lib/whatsapp"

export function Pricing({ locale = "en" }: { locale?: Locale }) {
  const copy = getSiteCopy(locale).pricing
  const packages = getTrainingPackages(locale)
  const messages = getBookingMessages(locale)
  const messageById: Record<TrainingPackageId, string> = {
    single: messages.singleSession,
    block5: messages.fiveSessionBundle,
    block10: messages.tenSessionBundle,
    two: messages.twoToOne,
    group: messages.smallGroup,
  }
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="pricing" className="py-24 lg:py-32 bg-secondary/30">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-primary font-semibold uppercase tracking-[0.3em] text-sm">
            {copy.eyebrow}
          </span>
          <h2
            className="text-4xl sm:text-5xl font-bold uppercase tracking-tight mt-4 mb-6"
            style={{ fontFamily: "var(--font-oswald), sans-serif" }}
          >
            {copy.title}
          </h2>
          <p className="text-muted-foreground text-lg">
            <Link
              href={localizedPath(locale, "/boxing-coaching-prices")}
              className="underline decoration-primary/60 underline-offset-4 hover:text-primary"
            >
              {copy.linkPrices}
            </Link>
            {copy.afterPrices}{" "}
            <Link
              href={localizedPath(locale, "/five-session-boxing-bundle")}
              className="underline decoration-primary/60 underline-offset-4 hover:text-primary"
            >
              {copy.linkBundle}
            </Link>
            .
          </p>
        </motion.div>

        <div className="grid gap-8 sm:grid-cols-2 xl:grid-cols-3 max-w-6xl mx-auto">
          {packages.map((plan, index) => (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="relative bg-card border border-border hover:border-primary/50 p-8 flex flex-col transition-all duration-300"
            >
              <h3
                className="text-2xl font-bold uppercase tracking-tight mb-2"
                style={{ fontFamily: "var(--font-oswald), sans-serif" }}
              >
                {plan.name}
              </h3>

              <div className="mb-4">
                <span
                  className={`${plan.price.length > 4 ? "text-4xl" : "text-5xl"} font-bold text-primary`}
                  style={{ fontFamily: "var(--font-oswald), sans-serif" }}
                >
                  {plan.price}
                </span>
                <span className="text-muted-foreground text-sm ml-2">
                  {plan.period}
                </span>
              </div>

              <p className="text-muted-foreground text-sm mb-6">
                {plan.description}
              </p>

              <ul className="space-y-3 mb-8 flex-1">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-muted-foreground">
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              <a
                href={createWhatsAppLink(messageById[plan.id])}
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full py-3 text-center font-semibold uppercase tracking-wider text-sm transition-all duration-300 border border-primary text-primary hover:bg-primary hover:text-primary-foreground"
              >
                {plan.cta}
              </a>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-center mt-10"
        >
          <a
            href={createWhatsAppLink(messages.general)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center bg-primary text-primary-foreground px-8 py-4 text-sm font-semibold uppercase tracking-wider hover:bg-primary/90 transition-colors"
          >
            {copy.book}
          </a>
          <p className="text-muted-foreground text-sm mt-4">
            {copy.juniors}
          </p>
        </motion.div>
      </div>
    </section>
  )
}
