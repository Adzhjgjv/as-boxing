import { MessageCircle } from "lucide-react"
import { getSiteCopy } from "@/content/site-copy"
import type { Locale } from "@/lib/i18n"
import { createWhatsAppLink, getBookingMessages } from "@/lib/whatsapp"

export function MobileBooking({ locale = "en" }: { locale?: Locale }) {
  const copy = getSiteCopy(locale).mobile
  return (
    <a
      href={createWhatsAppLink(getBookingMessages(locale).general)}
      target="_blank"
      rel="noopener noreferrer"
      data-wa-location="sticky bar"
      className="fixed inset-x-0 bottom-0 z-[60] flex min-h-16 items-center justify-center gap-2 bg-primary px-4 py-4 text-sm font-semibold uppercase tracking-wider text-primary-foreground shadow-[0_-8px_24px_rgba(0,0,0,0.35)] lg:hidden"
    >
      <MessageCircle className="h-5 w-5" aria-hidden="true" />
      {copy.book}
    </a>
  )
}
