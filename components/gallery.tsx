"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"
import Image from "next/image"
import { getSiteCopy } from "@/content/site-copy"
import type { Locale } from "@/lib/i18n"

const galleryImages = [
  {
    src: "/gallery-1.jpg",
    alt: "",
    className: "col-span-2 row-span-2",
    focus: "center",
  },
  {
    src: "/gallery-2.jpg",
    alt: "",
    className: "col-span-1 row-span-1",
    focus: "top",
  },
  {
    src: "/gallery-3.jpg",
    alt: "",
    className: "col-span-1 row-span-1",
    focus: "top",
  },
  {
    src: "/gallery-4.jpg",
    alt: "",
    className: "col-span-1 row-span-1",
    focus: "top",
  },
  {
    src: "/gallery-5.jpg",
    alt: "",
    className: "col-span-1 row-span-1",
    focus: "center",
  },
  {
    src: "/gallery-6.jpg",
    alt: "",
    className: "col-span-2 row-span-1",
    focus: "top",
  },
]

export function Gallery({ locale = "en" }: { locale?: Locale }) {
  const copy = getSiteCopy(locale).gallery
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })

  return (
    <section id="gallery" className="py-24 lg:py-32">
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
            style={{ fontFamily: 'var(--font-oswald), sans-serif' }}
          >
            {copy.title}
          </h2>
          <p className="text-muted-foreground text-lg">
            {copy.intro}
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {galleryImages.map((image, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`relative overflow-hidden group bg-black ${image.className}`}
            >
              <div className="relative w-full h-full min-h-[200px]">
                <Image
                  src={image.src}
                  alt={copy.alts[index]}
                  fill
                  className="object-contain group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-primary/0 group-hover:bg-primary/20 transition-colors duration-300" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
