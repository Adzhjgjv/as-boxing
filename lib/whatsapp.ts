import { whatsAppVenueClause } from "@/lib/local-seo"

const WHATSAPP_NUMBER = "447946497738"

export function createWhatsAppLink(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}

export const bookingMessages = {
  general: `Hi Adam, I’d like to book a session ${whatsAppVenueClause}. Please let me know your availability.`,
  firstSession:
    "Hi Adam, I’d like to book my first 1-to-1 session. Please let me know your availability.",
  belvedereCoaching:
    "Hi Adam, I’d like to book a session in Belvedere. Please let me know your availability.",
  singleSession:
    "Hi Adam, I’d like to book a single 60-minute 1-to-1 session (£50). Please let me know your availability.",
  fiveSessionBundle:
    "Hi Adam, I’d like to book the block of 5 (£200, use within 6 weeks). Please let me know how to get started.",
  tenSessionBundle:
    "Hi Adam, I’d like to book the block of 10 (£380, use within 12 weeks). Please let me know how to get started.",
  twoToOne:
    "Hi Adam, I’d like to book a 2-to-1 session (£70 per hour). Please let me know your availability.",
  smallGroup:
    "Hi Adam, I’d like to ask about a small group (3+) from £90. Please let me know your availability.",
} as const
