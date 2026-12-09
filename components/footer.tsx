"use client"

import Link from "next/link"
import { Instagram, MessageCircle, Phone, Mail } from "lucide-react"
import { PictureImage } from "@/components/picture-image"
import {
  businessAddressLine,
  businessEmail,
  businessName,
  businessPhoneDisplay,
  businessPhoneTel,
  footerAreaLinks,
  footerPageLinks,
  googleMapsUrl,
  instagramUrl,
  pureGymAlsoLine,
} from "@/lib/local-seo"
import { bookingMessages, createWhatsAppLink } from "@/lib/whatsapp"

const socialLinks = [
  { href: instagramUrl, icon: Instagram, label: "Instagram" },
  { href: createWhatsAppLink(bookingMessages.general), icon: MessageCircle, label: "WhatsApp" },
  { href: `tel:${businessPhoneTel}`, icon: Phone, label: "Phone" },
  { href: `mailto:${businessEmail}`, icon: Mail, label: "Email" },
]

export function Footer() {
  return (
    <footer className="bg-card border-t border-border">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link href="/" className="inline-block">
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
              Personal trainer for boxing in Bexley, Belvedere and Erith.
            </p>
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-foreground">Pages</p>
            <ul className="mt-4 space-y-3">
              {footerPageLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-muted-foreground hover:text-primary transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-foreground">Areas</p>
            <ul className="mt-4 space-y-3">
              {footerAreaLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-sm text-muted-foreground hover:text-primary transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <address className="not-italic">
            <p className="text-sm font-semibold uppercase tracking-wider text-foreground">Contact</p>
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
                href={createWhatsAppLink(bookingMessages.general)}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-primary"
              >
                Book on WhatsApp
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
            {pureGymAlsoLine ? <p className="mt-4 text-sm text-muted-foreground">{pureGymAlsoLine}</p> : null}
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

        <div className="border-t border-border mt-8 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} AS Boxing & Fitness. All rights reserved.
          </p>
          <p className="text-sm text-muted-foreground">
            Coaching available in <span className="text-primary">English</span> & <span className="text-primary">Polish</span>
          </p>
        </div>
      </div>
    </footer>
  )
}
