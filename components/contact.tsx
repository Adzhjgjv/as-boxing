"use client"

import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef, useState } from "react"
import Link from "next/link"
import { MapPin, Phone, Mail, MessageCircle, Instagram, Send } from "lucide-react"
import { useEnquirySubmit } from "@/components/enquiry-submit"
import { HoneypotField, TurnstileField } from "@/components/form-protection"
import { getSiteCopy } from "@/content/site-copy"
import { pureGymTrainsClientsLinePl } from "@/content/pl/shared"
import { localizedPath, type Locale } from "@/lib/i18n"
import {
  businessAddressLine,
  businessEmail,
  businessName,
  businessPhoneDisplay,
  businessPhoneTel,
  googleMapsEmbedUrl,
  instagramUrl,
  pureGymTrainsClientsLine,
} from "@/lib/local-seo"
import { createWhatsAppLink, getBookingMessages } from "@/lib/whatsapp"

export function Contact({ showIntro = true, locale = "en", turnstile = false }: { showIntro?: boolean; locale?: Locale; turnstile?: boolean }) {
  const copy = getSiteCopy(locale).contact
  const venueLine = locale === "pl" ? pureGymTrainsClientsLinePl : pureGymTrainsClientsLine
  const bookingLink = createWhatsAppLink(getBookingMessages(locale).general)
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: "-100px" })
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  })
  const [company, setCompany] = useState("")
  const [turnstileToken, setTurnstileToken] = useState("")
  const { status, message: statusMessage, showWhatsApp, submit } = useEnquirySubmit(locale)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    void submit({
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      message: formData.message,
      company,
      turnstileToken,
    })
  }

  return (
    <section id="contact" className="py-24 lg:py-32 bg-secondary/30">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {showIntro ? <motion.div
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
            {copy.leadBefore}{" "}
            <Link href={localizedPath(locale, "/contact")} className="underline decoration-primary/60 underline-offset-4 hover:text-primary">
              {copy.leadLink}
            </Link>
          </p>
        </motion.div> : null}

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h2
              className="text-3xl font-bold uppercase tracking-tight mb-6"
              style={{ fontFamily: 'var(--font-oswald), sans-serif' }}
            >
              {copy.formTitle}
            </h2>
            <form onSubmit={handleSubmit} className="space-y-6">
              <HoneypotField value={company} onChange={setCompany} />
              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
                    {copy.name}
                  </label>
                  <input
                    type="text"
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-card border border-border px-4 py-3 text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none transition-colors"
                    placeholder={copy.namePlaceholder}
                    required
                    minLength={2}
                    maxLength={80}
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                    {copy.email}
                  </label>
                  <input
                    type="email"
                    id="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-card border border-border px-4 py-3 text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none transition-colors"
                    placeholder={copy.emailPlaceholder}
                    required
                  />
                </div>
              </div>

              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-foreground mb-2">
                  {copy.phone}
                </label>
                <input
                  type="tel"
                  id="phone"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full bg-card border border-border px-4 py-3 text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none transition-colors"
                  placeholder={copy.phonePlaceholder}
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">
                  {copy.message}
                </label>
                <textarea
                  id="message"
                  rows={5}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full bg-card border border-border px-4 py-3 text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none transition-colors resize-none"
                  placeholder={copy.messagePlaceholder}
                  required
                  minLength={1}
                  maxLength={2000}
                />
              </div>

              <TurnstileField enabled={turnstile} onToken={setTurnstileToken} />

              <button
                type="submit"
                disabled={status === "sending"}
                className="w-full bg-primary text-primary-foreground px-8 py-4 text-lg font-semibold uppercase tracking-wider hover:bg-primary/90 transition-all duration-300 flex items-center justify-center gap-2 group disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {status === "sending" ? copy.sending : copy.send}
                <Send className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>

              {statusMessage && (
                <p role="status" aria-live="polite" className="text-sm text-destructive">
                  {statusMessage}{" "}
                  {showWhatsApp ? (
                    <a href={bookingLink} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">
                      WhatsApp
                    </a>
                  ) : null}
                </p>
              )}
            </form>
          </motion.div>

          {/* Contact Info & Map */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="space-y-8"
          >
            {/* Contact Details */}
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h2 className="font-semibold text-foreground mb-1 text-xl uppercase tracking-tight" style={{ fontFamily: 'var(--font-oswald), sans-serif' }}>{copy.findUs}</h2>
                  <p className="text-muted-foreground">
                    <span className="font-semibold text-foreground">{businessName}</span>
                    <br />
                    {businessAddressLine}
                    <br />
                    <a href={`tel:${businessPhoneTel}`} className="hover:text-primary transition-colors">
                      {businessPhoneDisplay}
                    </a>
                  </p>
                  <p className="text-muted-foreground">{copy.parkingBefore} {businessAddressLine}.</p>
                  {venueLine ? <p className="text-muted-foreground mt-2">{venueLine}</p> : null}
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Phone className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1">{copy.phoneLabel}</h3>
                  <a href={`tel:${businessPhoneTel}`} className="text-muted-foreground hover:text-primary transition-colors">
                    {businessPhoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Mail className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-1">{copy.emailLabel}</h3>
                  <a href={`mailto:${businessEmail}`} className="text-muted-foreground hover:text-primary transition-colors break-all">
                    {businessEmail}
                  </a>
                </div>
              </div>
            </div>

            {/* Quick Contact Buttons */}
            <div className="flex flex-wrap gap-4">
              <a
                href={bookingLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 bg-[#25D366] text-white px-6 py-3 font-semibold uppercase tracking-wider text-sm hover:bg-[#25D366]/90 transition-colors"
              >
                <MessageCircle className="w-5 h-5" />
                WhatsApp
              </a>
              <a
                href={instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 bg-gradient-to-r from-[#833AB4] via-[#FD1D1D] to-[#F77737] text-white px-6 py-3 font-semibold uppercase tracking-wider text-sm hover:opacity-90 transition-opacity"
              >
                <Instagram className="w-5 h-5" />
                Instagram
              </a>
            </div>

            {/* Map */}
            <div className="relative aspect-video bg-card border border-border overflow-hidden">
              <iframe
                src={googleMapsEmbedUrl}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title={copy.mapTitle}
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
