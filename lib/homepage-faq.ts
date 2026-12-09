import { coachCredentials, gymTrainingVenueNote, homepageLocationAnswer, priceSummary } from '@/lib/local-seo'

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
