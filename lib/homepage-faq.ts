import {
  coachCredentialsPl,
  gymTrainingVenueNotePl,
  homepageLocationAnswerPl,
  priceSummaryPl,
} from '@/content/pl/shared'
import { coachCredentials, gymTrainingVenueNote, homepageLocationAnswer, priceSummary } from '@/lib/local-seo'
import type { Locale } from '@/lib/i18n'

export const homepageFaqs = [
  {
    question: 'Where do sessions take place?',
    answer: homepageLocationAnswer,
  },
  {
    question: 'How much does a session cost?',
    answer: priceSummary,
  },
  {
    question: 'Do I need boxing experience?',
    answer:
      'No boxing experience is needed, and sparring is not required. A first session starts at your level.',
  },
  {
    question: 'Which languages is coaching available in?',
    answer: 'Coaching is in English and Polish.',
  },
  {
    question: 'How do I book?',
    answer:
      'Book on WhatsApp on 07946 497738. Sessions are by appointment. Tell your coach your goal and when you can train.',
  },
  {
    question: 'Who coaches the sessions?',
    answer: `${coachCredentials} Coaching is in English and Polish.`,
  },
  {
    question: 'What sessions can I book?',
    answer:
      `At Belvedere Boxing Club the sessions are 1-to-1 boxing, boxing for beginners, boxing fitness and conditioning through boxing, 2-to-1 and small groups. Juniors sessions are at Belvedere Boxing Club only. No age range or junior price is listed. A 2-to-1 session is £70 per hour. Small groups (3+): from £90 per session for the whole group. Sessions are booked by appointment on WhatsApp, and sparring is not required. Beginners are welcome. ${gymTrainingVenueNote}`.trim(),
  },
  {
    question: 'Do you coach juniors?',
    answer:
      'Yes. Sessions for juniors are available. No age range or junior price is listed, so message on WhatsApp to ask.',
  },
  {
    question: 'What qualifications does the coach have?',
    answer:
      'Your coach is a Level 3 Personal Trainer and a GB Boxing Tutor, and is fully insured. Your coach is also a 3x London Champion and an active competitive boxer.',
  },
  {
    question: 'Is there parking?',
    answer: 'Free parking is available at Belvedere Boxing Club, 66 Gilbert Rd, Belvedere DA17 5DA.',
  },
] as const

export const homepageFaqsPl = [
  {
    question: 'Gdzie odbywają się treningi?',
    answer: homepageLocationAnswerPl,
  },
  {
    question: 'Ile kosztuje trening?',
    answer: priceSummaryPl,
  },
  {
    question: 'Czy mogę zacząć bez doświadczenia w boksie?',
    answer: 'Tak. Nie musisz mieć doświadczenia, a sparing nie jest wymagany. Zaczynamy od Twojego poziomu.',
  },
  {
    question: 'W jakim języku trenujemy?',
    answer: 'Po angielsku i po polsku. Cena się nie zmienia.',
  },
  {
    question: 'Jak się umówić?',
    answer: 'Napisz do mnie na WhatsAppie, 07946 497738. Podaj cel i kiedy możesz trenować. Termin umawiamy indywidualnie.',
  },
  {
    question: 'Kto prowadzi treningi?',
    answer: `${coachCredentialsPl} Trenuję po angielsku i po polsku.`,
  },
  {
    question: 'Jakie treningi mogę umówić?',
    answer:
      `W Belvedere Boxing Club prowadzę boks 1 na 1, boks dla początkujących, fitness bokserski i kondycję przez boks, trening 2 na 1 i małe grupy. Treningi dla juniorów są tylko w Belvedere Boxing Club. Nie podaję przedziału wieku ani ceny dla juniorów. Trening 2 na 1 kosztuje £70 za godzinę. Małe grupy (3+): od £90 za trening dla całej grupy. Sparing nie jest wymagany. Możesz zacząć od zera. ${gymTrainingVenueNotePl}`.trim(),
  },
  {
    question: 'Czy prowadzisz treningi dla juniorów?',
    answer: 'Tak. Nie podaję przedziału wieku ani ceny dla juniorów. Napisz do mnie i zapytaj.',
  },
  {
    question: 'Jakie masz kwalifikacje?',
    answer:
      'Mam kwalifikacje Level 3 Personal Trainer i GB Boxing Tutor. Jestem w pełni ubezpieczony. Jestem też 3-krotnym mistrzem Londynu i aktywnym zawodnikiem.',
  },
  {
    question: 'Czy jest parking?',
    answer: 'Tak. Darmowy parking jest przy Belvedere Boxing Club, 66 Gilbert Rd, Belvedere DA17 5DA.',
  },
] as const

export function getHomepageFaqs(locale: Locale) {
  return locale === 'pl' ? homepageFaqsPl : homepageFaqs
}
