import type { Locale } from '@/lib/i18n'

export type TermsNotice = {
  title: string
  crumb: string
  home: string
  updatedLabel: string
  updated: string
  intro: string
  aboutHeading: string
  about: string[]
  contactIntro: string
  contactPageLabel: string
  gymVenue: string
  pricesHeading: string
  prices: string[]
  pricesAfter: string
  cancelHeading: string
  cancel: string[]
  paymentHeading: string
  payment: string[]
  healthHeading: string
  health: string[]
  responsibilityHeading: string
  responsibility: string[]
  changesHeading: string
  changes: string
  questions: string
  questionsOr: string
  metaDescription: string
}

const en: TermsNotice = {
  title: 'Terms',
  crumb: 'Terms',
  home: 'Home',
  updatedLabel: 'Last updated',
  updated: '19 December 2026',
  intro:
    'These terms cover training with AS Boxing & Fitness. They explain where sessions take place, prices, cancellations, payment, health and safety, and responsibility.',
  aboutHeading: 'About AS Boxing & Fitness',
  about: [
    'AS Boxing & Fitness provides boxing coaching and personal training. Boxing sessions take place at Belvedere Boxing Club, 66 Gilbert Rd, Belvedere DA17 5DA. Gym personal training, including strength and fat-loss work, is at PureGym Erith. Boxing can be added to gym sessions in Erith. Juniors sessions are at Belvedere Boxing Club only.',
    'Sessions at PureGym Erith are with Adam, a licensed personal trainer. This is AS Boxing & Fitness’s own service and is not run by PureGym. To train at PureGym Erith you need a PureGym membership or a day pass.',
    'Phone/WhatsApp: 07946 497738.',
  ],
  contactIntro: 'You can email, call, or use the contact page:',
  contactPageLabel: 'Contact AS Boxing & Fitness',
  gymVenue: 'PureGym Erith',
  pricesHeading: 'Sessions & Prices',
  prices: [
    'Single 60-minute 1-to-1 session: £50.',
    'Block of 5 sessions: £200, valid for 6 weeks from the first session.',
    'Block of 10 sessions: £380, valid for 12 weeks from the first session.',
    '2-to-1 session: £70 per hour.',
    'Small groups of 3 or more: from £90 per session for the whole group.',
  ],
  pricesAfter:
    'The same prices apply to boxing sessions and to gym personal training. Sessions not used within the validity period expire and are non-refundable.',
  cancelHeading: 'Cancellations & Rescheduling',
  cancel: [
    'At least 24 hours’ notice is required to keep or reschedule your session, by messaging 07946 497738.',
    'Cancellations with less than 24 hours’ notice, or missed sessions, are charged in full or deducted from your block.',
    'Late arrivals still finish at the booked time.',
    'If AS Boxing & Fitness needs to cancel, a new time will be offered or you will not be charged for that session.',
  ],
  paymentHeading: 'Payment',
  payment: [
    'Single sessions are paid on the day, before or at the start of the session.',
    'Blocks are paid in full before the first session.',
    'Cash is accepted, with card or online payment available on request.',
    'Blocks are personal and cannot be shared or transferred.',
  ],
  healthHeading: 'Health & Safety',
  health: [
    'A short health questionnaire (PAR-Q) is completed before your first session.',
    'Inform your coach of any injury, medical condition, medication, or pregnancy, and update us if anything changes.',
    'Check with your GP first if you have any health concerns.',
    'Stop immediately if you feel pain, dizziness, or unwell.',
    'Sparring is never required.',
    'Train within your limits and follow safety instructions, including wearing wraps and gloves when asked.',
  ],
  responsibilityHeading: 'Responsibility',
  responsibility: [
    'AS Boxing & Fitness holds relevant coaching qualifications and insurance and takes reasonable care to keep training safe.',
    'Boxing and exercise carry inherent risk of injury, and you train at your own risk except where injury is caused by our negligence.',
    'Nothing in these terms limits your statutory rights.',
  ],
  changesHeading: 'Changes & Contact',
  changes:
    'Terms may be updated from time to time. The date at the top is the latest version.',
  questions: 'For questions, email',
  questionsOr: 'or message',
  metaDescription:
    'Terms for boxing coaching at Belvedere Boxing Club and personal training at PureGym Erith with AS Boxing & Fitness: sessions, prices, cancellations, payment, health and safety, and contact.',
}

const pl: TermsNotice = {
  title: 'Regulamin',
  crumb: 'Regulamin',
  home: 'Strona główna',
  updatedLabel: 'Ostatnia aktualizacja',
  updated: '19 grudnia 2026',
  intro:
    'Ten regulamin dotyczy treningów w AS Boxing & Fitness. Opisuje miejsce treningów, ceny, odwołania, płatność, zdrowie i bezpieczeństwo oraz odpowiedzialność.',
  aboutHeading: 'O AS Boxing & Fitness',
  about: [
    'AS Boxing & Fitness prowadzi trening boksu i trening personalny. Treningi bokserskie odbywają się w Belvedere Boxing Club, 66 Gilbert Rd, Belvedere DA17 5DA. Trening personalny na siłowni, w tym siła i spalanie tłuszczu, jest w PureGym Erith. Boks można dołożyć do treningu na siłowni w Erith. Treningi dla juniorów są tylko w Belvedere Boxing Club.',
    'Treningi w PureGym Erith prowadzi Adam, licencjonowany trener personalny. To własna usługa AS Boxing & Fitness, nie usługa PureGym. Żeby trenować w PureGym Erith, potrzebujesz karnetu PureGym albo wejściówki na dzień.',
    'Telefon/WhatsApp: 07946 497738.',
  ],
  contactIntro: 'Możesz napisać e-mail, zadzwonić albo skorzystać ze strony kontaktu:',
  contactPageLabel: 'Kontakt z AS Boxing & Fitness',
  gymVenue: 'PureGym Erith',
  pricesHeading: 'Treningi i ceny',
  prices: [
    'Pojedynczy trening 1 na 1 (60 minut): £50.',
    'Pakiet 5 treningów: £200, ważny przez 6 tygodni od pierwszego treningu.',
    'Pakiet 10 treningów: £380, ważny przez 12 tygodni od pierwszego treningu.',
    'Trening 2 na 1: £70 za godzinę.',
    'Małe grupy od 3 osób: od £90 za trening dla całej grupy.',
  ],
  pricesAfter:
    'Te same ceny obowiązują na treningach boksu i na treningu personalnym na siłowni. Treningi niewykorzystane w okresie ważności wygasają i nie podlegają zwrotowi.',
  cancelHeading: 'Odwołania i zmiana terminu',
  cancel: [
    'Żeby zachować albo przełożyć trening, potrzebne jest co najmniej 24 godziny wyprzedzenia. Wystarczy wiadomość na 07946 497738.',
    'Odwołanie z krótszym niż 24-godzinnym wyprzedzeniem albo nieobecność są płatne w całości albo odejmowane z pakietu.',
    'Przy spóźnieniu trening i tak kończy się o umówionej godzinie.',
    'Jeśli AS Boxing & Fitness musi odwołać trening, zaproponujemy nowy termin albo nie pobierzemy opłaty za ten trening.',
  ],
  paymentHeading: 'Płatność',
  payment: [
    'Pojedyncze treningi płaci się w dniu treningu, przed rozpoczęciem albo na początku.',
    'Pakiety płatne są w całości przed pierwszym treningiem.',
    'Przyjmujemy gotówkę. Płatność kartą lub online jest dostępna na życzenie.',
    'Pakiety są osobiste i nie można ich udostępniać ani przenosić.',
  ],
  healthHeading: 'Zdrowie i bezpieczeństwo',
  health: [
    'Przed pierwszym treningiem wypełnia się krótki kwestionariusz zdrowotny (PAR-Q).',
    'Poinformuj trenera o kontuzji, chorobie, przyjmowanych lekach lub ciąży i daj nam znać, jeśli coś się zmieni.',
    'W razie wątpliwości zdrowotnych najpierw skonsultuj się z lekarzem rodzinnym.',
    'Natychmiast przerwij trening, jeśli poczujesz ból, zawroty głowy albo złe samopoczucie.',
    'Sparing nigdy nie jest wymagany.',
    'Trenuj w granicach swoich możliwości i stosuj się do zasad bezpieczeństwa, w tym zakładaj owijki i rękawice, gdy o to poprosimy.',
  ],
  responsibilityHeading: 'Odpowiedzialność',
  responsibility: [
    'AS Boxing & Fitness ma odpowiednie kwalifikacje trenerskie i ubezpieczenie oraz dokłada rozsądnej staranności, żeby trening był bezpieczny.',
    'Boks i ćwiczenia niosą naturalne ryzyko kontuzji. Trenujesz na własną odpowiedzialność, z wyjątkiem kontuzji spowodowanej naszym zaniedbaniem.',
    'Nic w tym regulaminie nie ogranicza Twoich praw ustawowych.',
  ],
  changesHeading: 'Zmiany i kontakt',
  changes:
    'Regulamin może być od czasu do czasu aktualizowany. Data u góry to aktualna wersja.',
  questions: 'W razie pytań napisz na',
  questionsOr: 'albo zadzwoń pod',
  metaDescription:
    'Regulamin treningów boksu w Belvedere Boxing Club i treningu personalnego w PureGym Erith w AS Boxing & Fitness: treningi, ceny, odwołania, płatność, zdrowie i bezpieczeństwo oraz kontakt.',
}

export function getTermsNotice(locale: Locale): TermsNotice {
  return locale === 'pl' ? pl : en
}
