import {
  SHOW_PUREGYM,
  businessAddressLine,
  businessName,
} from '@/lib/local-seo'

export const coachCredentialsPl =
  'Twój trener to 3-krotny mistrz Londynu i aktywny zawodnik, nr 2 w Anglii (2023), z ponad 40 walkami. Wśród wygranych są King of the Ring, duży puchar bokserski w Szwecji, i Capital Cup. Trener jest trenerem personalnym z kwalifikacjami Level 3 i GB Boxing Tutor oraz jest w pełni ubezpieczony.'

export const whereSessionsSentencePl = `Sesje bokserskie są w ${businessAddressLine}, po umówieniu terminu.`

export const smallGroupPriceLinePl = 'Małe grupy (3+): od £90 za sesję dla całej grupy'

export const priceSummaryPl = `Pojedyncza sesja 1 na 1 trwa 60 minut i kosztuje £50. Pakiet 5 sesji to £200 (£40 za każdą), do wykorzystania w ciągu 6 tygodni. Pakiet 10 sesji to £380, do wykorzystania w ciągu 12 tygodni. Sesja 2 na 1 kosztuje £70 za godzinę. ${smallGroupPriceLinePl}.`

export const heroIntroPl = `${businessName} to trener personalny dla Bexley, Erith i Belvedere. Treningi na siłowni pod siłę, redukcję tkanki tłuszczowej albo pierwsze kroki są w Erith, a boks możesz dołożyć, jeśli chcesz. Sesje bokserskie są też w ${businessAddressLine}. Twój trener ma kwalifikacje Level 3 Personal Trainer i GB Boxing Tutor, jest 3-krotnym mistrzem Londynu i aktywnym zawodnikiem, i prowadzi trening po angielsku i po polsku. Sesje zaczynają się od £50. Umów się na WhatsAppie.`

const pureGymName = 'PureGym Erith'
const pureGymAddress = 'Riverside Shopping Centre, Unit 13, Erith DA8 1RG'

export const pureGymTrainsClientsLinePl = SHOW_PUREGYM
  ? `Sesje bokserskie w Belvedere Boxing Club; boks i trening personalny na siłowni w ${pureGymName}, ${pureGymAddress}.`
  : ''

export const homepageLocationAnswerPl = SHOW_PUREGYM
  ? `Trening personalny na siłowni jest w ${pureGymName}, ${pureGymAddress}. Sesje bokserskie są w Belvedere Boxing Club, 66 Gilbert Rd, Belvedere DA17 5DA, a boks możesz dołożyć do treningu na siłowni w Erith. Sesje dla juniorów są tylko w Belvedere Boxing Club.`
  : 'Trening personalny na siłowni jest w siłowni w Erith. Sesje bokserskie są w Belvedere Boxing Club, 66 Gilbert Rd, Belvedere DA17 5DA. Sesje dla juniorów są tylko w Belvedere Boxing Club.'

export const erithLocationLinePl = SHOW_PUREGYM
  ? 'Treningi odbywają się w PureGym Erith, gdzie jestem licencjonowanym trenerem personalnym. To moja własna usługa, niezwiązana z PureGym.'
  : 'Treningi odbywają się na siłowni w Erith. Napisz na WhatsAppie, jeśli chcesz dokładny adres i informację, co jest potrzebne, żeby tam trenować.'

export const erithMembershipQuestionPl = SHOW_PUREGYM
  ? 'Czy potrzebujesz karnetu PureGym?'
  : 'Co jest potrzebne, żeby tam trenować?'

export const erithMembershipAnswerPl = SHOW_PUREGYM
  ? 'Tak. Żeby trenować w PureGym Erith, potrzebujesz karnetu PureGym albo wejściówki na dzień.'
  : 'Napisz na WhatsAppie, co jest potrzebne, żeby tam trenować.'

export const gymTrainingVenueNotePl = SHOW_PUREGYM
  ? 'Trening personalny na siłowni, w tym siła i redukcja tkanki tłuszczowej, jest w PureGym Erith.'
  : ''

export const areaPageLinksPl = [
  { href: '/boxing-coach-bexley', label: 'trener boksu w Bexley' },
  { href: '/boxing-coach-belvedere', label: 'trener boksu w Belvedere' },
  { href: '/personal-trainer-erith', label: 'trener personalny w Erith' },
] as const

export const footerAreaLinksPl = [
  { href: '/boxing-coach-bexley', label: 'Trener boksu Bexley' },
  { href: '/boxing-coach-belvedere', label: 'Trener boksu Belvedere' },
  { href: '/personal-trainer-erith', label: 'Trener personalny Erith' },
] as const

export const footerPageLinksPl = [
  { href: '/', label: 'Strona główna' },
  { href: '/boxing-coaching-prices', label: 'Usługi i ceny' },
  { href: '/about', label: 'O trenerze' },
  { href: '/boxing-guides', label: 'Poradniki bokserskie' },
  { href: '/contact', label: 'Kontakt' },
] as const

export const servicesInAreaPl = [
  { href: '/one-to-one-boxing-coaching', label: 'trening boksu 1 na 1' },
  { href: '/boxing-for-beginners-belvedere', label: 'boks dla początkujących w Belvedere' },
  { href: '/boxing-fitness-belvedere', label: 'fitness bokserski w Belvedere' },
  { href: '/boxing-coaching-prices', label: 'ceny treningu personalnego z boksem' },
] as const

export const categoryOrderPl = [
  'Trening indywidualny',
  'Dla początkujących',
  'Fitness bokserski',
  'Technika',
  'Poradnik praktyczny',
] as const

export function guideCountLabel(count: number, locale: 'en' | 'pl') {
  if (locale === 'en') return `${count} ${count === 1 ? 'guide' : 'guides'}`
  if (count === 1) return '1 poradnik'
  const mod10 = count % 10
  const mod100 = count % 100
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return `${count} poradniki`
  return `${count} poradników`
}
