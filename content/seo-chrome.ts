import type { Locale } from '@/lib/i18n'
import { businessAddressLine } from '@/lib/local-seo'

const en = {
  home: 'Home',
  guides: 'Boxing guides',
  location: 'Belvedere, Bexley',
  askFirst: 'Ask about a first session',
  viewPrices: 'View private coaching prices',
  keyPoints: 'Key points',
  questions: 'Questions answered',
  beforeBook: 'Before you book',
  atThisBase: 'At this base',
  servicesHere: 'Services we offer here',
  nearby: 'Nearby',
  alsoServe: 'We also serve these areas',
  privateCoaching: 'Private coaching',
  trainWith: 'Train with Adam',
  aside: `1-to-1 coaching at ${businessAddressLine}. Beginners are welcome. Sessions are by appointment, in English and Polish.`,
  blockNote: 'Use a block of 5 within 6 weeks. Use a block of 10 within 12 weeks.',
  message: 'Message on WhatsApp',
  continue: 'Continue learning',
  related: 'Related boxing guides',
  readGuide: 'Read guide',
  servicesCrumb: 'Services and pricing',
  breadcrumb: 'Breadcrumb',
  serviceKind: 'Private coaching',
}

const pl: typeof en = {
  home: 'Strona główna',
  guides: 'Poradniki bokserskie',
  location: 'Belvedere, Bexley',
  askFirst: 'Umów pierwszy trening',
  viewPrices: 'Zobacz ceny',
  keyPoints: 'Najważniejsze',
  questions: 'Pytania',
  beforeBook: 'Zanim się umówisz',
  atThisBase: 'Tutaj',
  servicesHere: 'Co tu prowadzę',
  nearby: 'W pobliżu',
  alsoServe: 'Treningi prowadzę też tutaj',
  privateCoaching: 'Trening indywidualny',
  trainWith: 'Trenuj ze mną',
  aside: `Trening 1 na 1 w ${businessAddressLine}. Możesz zacząć od zera. Termin umawiamy indywidualnie, po angielsku i po polsku.`,
  blockNote: 'Pakiet 5 treningów wykorzystaj w ciągu 6 tygodni. Pakiet 10 treningów wykorzystaj w ciągu 12 tygodni.',
  message: 'Napisz do mnie',
  continue: 'Czytaj dalej',
  related: 'Powiązane poradniki',
  readGuide: 'Czytaj poradnik',
  servicesCrumb: 'Usługi i ceny',
  breadcrumb: 'Ścieżka nawigacji',
  serviceKind: 'Trening indywidualny',
}

export function getSeoChrome(locale: Locale) {
  return locale === 'pl' ? pl : en
}
