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
    question: 'Ile kosztuje sesja?',
    answer: priceSummaryPl,
  },
  {
    question: 'Czy potrzebujesz doświadczenia w boksie?',
    answer: 'Nie potrzebujesz doświadczenia w boksie i sparing nie jest wymagany. Pierwsza sesja zaczyna się od Twojego poziomu.',
  },
  {
    question: 'W jakich językach jest trening?',
    answer: 'Trening jest po angielsku i po polsku.',
  },
  {
    question: 'Jak się umówić?',
    answer: 'Umów się na WhatsAppie pod numerem 07946 497738. Terminy ustalamy indywidualnie. Napisz, jaki masz cel i kiedy możesz trenować.',
  },
  {
    question: 'Kto prowadzi treningi?',
    answer: `${coachCredentialsPl} Trening jest po angielsku i po polsku.`,
  },
  {
    question: 'Jakie sesje możesz umówić?',
    answer:
      `W Belvedere Boxing Club sesje to boks 1 na 1, boks dla początkujących, fitness bokserski i kondycja przez boks, sesje 2 na 1 i małe grupy. Sesje dla juniorów są tylko w Belvedere Boxing Club. Nie podajemy przedziału wieku ani ceny dla juniorów. Sesja 2 na 1 kosztuje £70 za godzinę. Małe grupy (3+): od £90 za sesję dla całej grupy. Terminy umawiasz na WhatsAppie, a sparing nie jest wymagany. Początkujący są mile widziani. ${gymTrainingVenueNotePl}`.trim(),
  },
  {
    question: 'Czy trenujesz juniorów?',
    answer: 'Tak. Sesje dla juniorów są dostępne. Nie podajemy przedziału wieku ani ceny dla juniorów, więc napisz na WhatsAppie i zapytaj.',
  },
  {
    question: 'Jakie kwalifikacje ma trener?',
    answer:
      'Twój trener jest trenerem personalnym z kwalifikacjami Level 3 i GB Boxing Tutor oraz jest w pełni ubezpieczony. Jest też 3-krotnym mistrzem Londynu i aktywnym zawodnikiem.',
  },
  {
    question: 'Czy jest parking?',
    answer: 'Przy Belvedere Boxing Club, 66 Gilbert Rd, Belvedere DA17 5DA jest darmowy parking.',
  },
] as const

export function getHomepageFaqs(locale: Locale) {
  return locale === 'pl' ? homepageFaqsPl : homepageFaqs
}
