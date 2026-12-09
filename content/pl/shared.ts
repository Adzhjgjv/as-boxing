import {
  SHOW_PUREGYM,
  businessAddressLine,
  businessName,
} from '@/lib/local-seo'

export const coachCredentialsPl =
  'Jestem 3-krotnym mistrzem Londynu i aktywnym zawodnikiem, nr 2 w Anglii (2023), z ponad 40 walkami. Wśród wygranych są King of the Ring, duży puchar bokserski w Szwecji, i Capital Cup. Mam kwalifikacje Level 3 Personal Trainer i GB Boxing Tutor. Jestem w pełni ubezpieczony.'

export const whereSessionsSentencePl = `Treningi bokserskie prowadzę w ${businessAddressLine}. Termin umawiamy indywidualnie.`

export const smallGroupPriceLinePl = 'Małe grupy (3+): od £90 za trening dla całej grupy'

export const priceSummaryPl = `Pojedynczy trening 1 na 1 trwa 60 minut i kosztuje £50. Pakiet 5 treningów to £200 (£40 za każdy), do wykorzystania w ciągu 6 tygodni. Pakiet 10 treningów to £380, do wykorzystania w ciągu 12 tygodni. Trening 2 na 1 kosztuje £70 za godzinę. ${smallGroupPriceLinePl}.`

export const heroIntroPl = `${businessName} oferuje treningi personalne w Bexley, Erith i Belvedere. Na siłowni w Erith pracujemy nad siłą i spalaniem tłuszczu albo zaczynamy od zera, a jeśli chcesz, dokładam do tego boks. Treningi bokserskie prowadzę też w ${businessAddressLine}. Mam kwalifikacje Level 3 Personal Trainer i GB Boxing Tutor, jestem 3-krotnym mistrzem Londynu i aktywnym zawodnikiem. Trenuję po angielsku i po polsku. Treningi od £50. Umów trening na WhatsAppie.`

const pureGymName = 'PureGym Erith'

export const pureGymTrainsClientsLinePl = SHOW_PUREGYM
  ? `Treningi bokserskie prowadzę w Belvedere Boxing Club. Boks i trening personalny na siłowni prowadzę w ${pureGymName}.`
  : ''

export const homepageLocationAnswerPl = SHOW_PUREGYM
  ? `Trening personalny na siłowni prowadzę w ${pureGymName}. Treningi bokserskie prowadzę w Belvedere Boxing Club, 66 Gilbert Rd, Belvedere DA17 5DA. Boks mogę dołożyć też do treningu na siłowni w Erith. Treningi dla juniorów są tylko w Belvedere Boxing Club.`
  : 'Trening personalny na siłowni prowadzę w siłowni w Erith. Treningi bokserskie prowadzę w Belvedere Boxing Club, 66 Gilbert Rd, Belvedere DA17 5DA. Treningi dla juniorów są tylko w Belvedere Boxing Club.'

export const erithLocationLinePl = SHOW_PUREGYM
  ? 'Treningi odbywają się w PureGym Erith, gdzie jestem licencjonowanym trenerem personalnym. To moja własna usługa, nie usługa PureGym.'
  : 'Treningi prowadzę na siłowni w Erith. Napisz do mnie, jeśli chcesz dokładny adres i informację, co jest potrzebne, żeby tam trenować.'

export const erithMembershipQuestionPl = SHOW_PUREGYM
  ? 'Czy potrzebuję karnetu PureGym?'
  : 'Co jest potrzebne, żeby tam trenować?'

export const erithMembershipAnswerPl = SHOW_PUREGYM
  ? 'Tak. Żeby trenować w PureGym Erith, potrzebujesz karnetu PureGym albo wejściówki na dzień.'
  : 'Napisz na WhatsAppie, co jest potrzebne, żeby tam trenować.'

export const gymTrainingVenueNotePl = SHOW_PUREGYM
  ? 'Trening personalny na siłowni, w tym siła i spalanie tłuszczu, prowadzę w PureGym Erith.'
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
