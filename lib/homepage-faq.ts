import { coachCredentials, locationAnswer, priceSummary } from '@/lib/local-seo'

export const homepageFaqs = [
  {
    question: 'Where do sessions take place?',
    answer: locationAnswer,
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
      'Book on WhatsApp on 07946 497738. Sessions are by appointment only. Tell your coach your goal and when you can train.',
  },
  {
    question: 'Who coaches the sessions?',
    answer: `${coachCredentials} Coaching is in English and Polish.`,
  },
  {
    question: 'Is there parking?',
    answer: 'Free parking is available at Belvedere Boxing Club, 66 Gilbert Rd, Belvedere DA17 5DA.',
  },
] as const
