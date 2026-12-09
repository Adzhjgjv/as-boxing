const WHATSAPP_NUMBER = "447946497738"

export function createWhatsAppLink(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}

export const bookingMessages = {
  general: "Hi Adam, I’d like to book a session. Please let me know your availability.",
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
    "Hi Adam, I’d like to ask about small groups (3+): from £90 per session for the whole group. Please let me know your availability.",
} as const

export const bookingMessagesPl = {
  general: "Cześć Adam, chcę umówić trening. Daj znać, kiedy masz wolny termin.",
  firstSession:
    "Cześć Adam, chcę umówić pierwszy trening 1 na 1. Daj znać, kiedy masz wolny termin.",
  belvedereCoaching:
    "Cześć Adam, chcę umówić trening w Belvedere. Daj znać, kiedy masz wolny termin.",
  singleSession:
    "Cześć Adam, chcę umówić pojedynczy trening 1 na 1 (60 minut, £50). Daj znać, kiedy masz wolny termin.",
  fiveSessionBundle:
    "Cześć Adam, chcę wziąć pakiet 5 treningów (£200, do wykorzystania w 6 tygodni). Daj znać, jak zacząć.",
  tenSessionBundle:
    "Cześć Adam, chcę wziąć pakiet 10 treningów (£380, do wykorzystania w 12 tygodni). Daj znać, jak zacząć.",
  twoToOne:
    "Cześć Adam, chcę umówić trening 2 na 1 (£70 za godzinę). Daj znać, kiedy masz wolny termin.",
  smallGroup:
    "Cześć Adam, chcę zapytać o małe grupy (3+): od £90 za trening dla całej grupy. Daj znać, kiedy masz wolny termin.",
} as const

export function getBookingMessages(locale: "en" | "pl" = "en") {
  return locale === "pl" ? bookingMessagesPl : bookingMessages
}
