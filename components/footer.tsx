"use client"

import Link from "next/link"
import { Instagram, MessageCircle, Phone, Mail } from "lucide-react"
import { PictureImage } from "@/components/picture-image"
import { getSiteCopy } from "@/content/site-copy"
import {
  footerAreaLinksPl,
  footerPageLinksPl,
} from "@/content/pl/shared"
import { localizedPath, type Locale } from "@/lib/i18n"
import {
  businessAddressLine,
  businessEmail,
  businessName,
  businessPhoneDisplay,
  businessPhoneTel,
  footerAreaLinks,
  footerPageLinks,
  googleMapsEmbedUrl,
  googleMapsUrl,
  instagramUrl,
} from "@/lib/local-seo"
import { OPEN_CONSENT_EVENT, googleTagId } from "@/lib/google-public"
import { createWhatsAppLink, getBookingMessages } from "@/lib/whatsapp"

export function Footer({ locale = "en" }: { locale?: Locale }) {
  const copy = getSiteCopy(locale)
  const pageLinks = locale === "pl" ? footerPageLinksPl : footerPageLinks
  const areaLinks = locale === "pl" ? footerAreaLinksPl : footerAreaLinks
  const bookingLink = createWhatsAppLink(getBookingMessages(locale).general)
  const socialLinks = [
    { href: instagramUrl, icon: Instagram, label: "Instagram" },
    { href: bookingLink, icon: MessageCircle, label: "WhatsApp" },
    { href: `tel:${businessPhoneTel}`, icon: Phone, label: locale === "pl" ? "Telefon" : "Phone" },
    { href: `mailto:${businessEmail}`, icon: Mail, label: locale === "pl" ? "E-mail" : "Email" },
  ]
  return (
    <footer className="bg-card border-t border-border">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link href={localizedPath(locale, "/")} className="inline-block">
              <PictureImage
                webpSrc="/logo.webp"
                avifSrc="/logo.avif"
                alt="AS Boxing & Fitness"
                width={768}
                height={512}
                className="h-20 w-auto"
              />
            </Link>
            <p className="text-muted-foreground text-sm mt-2">
              {copy.footer.tagline}
            </p>
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-foreground">{copy.footer.pages}</p>
            <ul className="mt-4 space-y-3">
              {pageLinks.map((link) => (
                <li key={link.href}>
                  <Link href={localizedPath(locale, link.href)} className="text-sm text-muted-foreground hover:text-primary transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-foreground">{copy.footer.areas}</p>
            <ul className="mt-4 space-y-3">
              {areaLinks.map((link) => (
                <li key={link.href}>
                  <Link href={localizedPath(locale, link.href)} className="text-sm text-muted-foreground hover:text-primary transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <address className="not-italic">
            <p className="text-sm font-semibold uppercase tracking-wider text-foreground">{copy.footer.contact}</p>
            <p className="mt-4 text-sm text-muted-foreground">
              <span className="font-semibold text-foreground">{businessName}</span>
              <br />
              {businessAddressLine}
            </p>
            <p className="mt-3 text-sm">
              <a href={`tel:${businessPhoneTel}`} className="text-muted-foreground hover:text-primary">
                {businessPhoneDisplay}
              </a>
            </p>
            <p className="mt-2 text-sm">
              <a
                href={bookingLink}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary"
              >
                {copy.footer.book}
              </a>
            </p>
            <p className="mt-2 text-sm">
              <a href={`mailto:${businessEmail}`} className="text-muted-foreground hover:text-primary break-all">
                {businessEmail}
              </a>
            </p>
            <p className="mt-2 text-sm">
              <a href={instagramUrl} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary">
                Instagram
              </a>
            </p>
            <p className="mt-2 text-sm">
              <a href={googleMapsUrl} target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary">
                Google Maps
              </a>
            </p>
          </address>
        </div>

        <div className="mt-8 flex flex-wrap gap-4">
          {socialLinks.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 bg-secondary flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-all duration-300"
              aria-label={social.label}
            >
              <social.icon className="w-5 h-5" />
            </a>
          ))}
        </div>

        <div className="relative mt-10 aspect-video overflow-hidden border border-border bg-background">
          <iframe
            src={googleMapsEmbedUrl}
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title={
              locale === "pl"
                ? "Mapa: Belvedere Boxing Club, 66 Gilbert Rd, Belvedere DA17 5DA"
                : "Map of Belvedere Boxing Club, 66 Gilbert Rd, Belvedere DA17 5DA"
            }
          />
        </div>

        <div className="border-t border-border mt-8 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} AS Boxing & Fitness. {copy.footer.rights}
          </p>
          <p className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-sm text-muted-foreground">
            <Link href={localizedPath(locale, "/privacy")} className="hover:text-primary">
              {locale === "pl" ? "Prywatność" : "Privacy"}
            </Link>
            <Link href={localizedPath(locale, "/terms")} className="hover:text-primary">
              {locale === "pl" ? "Regulamin" : "Terms"}
            </Link>
            {googleTagId ? (
              <button
                type="button"
                className="hover:text-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                onClick={() => window.dispatchEvent(new Event(OPEN_CONSENT_EVENT))}
              >
                {locale === "pl" ? "Ustawienia ciasteczek" : "Cookie settings"}
              </button>
            ) : null}
          </p>
          <p className="text-sm text-muted-foreground">
            {copy.footer.coachingBefore} <span className="text-primary">{copy.footer.coachingEn}</span> {copy.footer.coachingMid} <span className="text-primary">{copy.footer.coachingPl}</span>
          </p>
        </div>
      </div>
    </footer>
  )
}
