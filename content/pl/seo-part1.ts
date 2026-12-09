import { gymTrainingVenueNotePl, priceSummaryPl, whereSessionsSentencePl, coachCredentialsPl } from '@/content/pl/shared'

export type PlSeoFields = {
  category: string
  title: string
  description: string
  h1: string
  standfirst: string
  sections: Array<{ heading: string; body: string }>
  takeaways: string[]
  faqs: Array<{ question: string; answer: string }>
}

export const plSeoPart1: Record<string, PlSeoFields> = {
  'boxing-coach-bexley': {
    category: 'Trening indywidualny',
    title: 'Trener boksu w Bexley',
    description:
      'Trener boksu dla osób z Bexley: prywatne sesje 1 na 1 w Belvedere Boxing Club w Belvedere, z 3-krotnym mistrzem Londynu. Początkujący mile widziani, od £50.',
    h1: 'Trener boksu Bexley',
    standfirst: `AS Boxing & Fitness to trener boksu dla osób z całego Bexley. ${coachCredentialsPl} Trening jest po angielsku i po polsku. ${whereSessionsSentencePl} Sesja może objąć postawę, ciosy, tarcze, pracę nóg i fitness bokserski, od miejsca, w którym jesteś teraz. Początkujący są mile widziani, a sparing nie jest wymagany. ${priceSummaryPl}`,
    sections: [
      { heading: 'Prywatny trening boksu dla osób z Bexley', body: 'Ta strona jest dla osób z Bexley, które szukają trenera boksu. Umawiasz prywatny termin, a godzina idzie za Twoim celem: pierwsza lekcja albo czystsza technika. Główna strona [trenera personalnego w Bexley](/) to strona główna. Napisz przez [kontakt i rezerwację](/contact), kiedy zechcesz.' },
      { heading: 'Gdzie odbywają się sesje', body: `${whereSessionsSentencePl} Trening personalny na siłowni jest też w Erith. Zobacz [trenera personalnego w Erith](/personal-trainer-erith). Boks w pobliżu: [trener boksu w Belvedere](/boxing-coach-belvedere).` },
      { heading: 'Boks jako sposób treningu', body: 'Trening opiera się na boksie: tarcze, praca nóg, kondycja i sesja pod jeden cel. Ćwiczenia techniczne, ruch i zaplanowane przerwy dają godzinie sens, a nie tylko listę ćwiczeń. Powiedz trenerowi, czy chodzi o formę, pewność siebie, naukę boksu, czy o coś, co już umiesz.' },
      { heading: 'Prywatna godzina', body: 'Prywatna sesja to jeden trener i jedna osoba. Nie ma grafiku zajęć, do którego trzeba dołączyć. Większość godzin ma rozgrzewkę, pracę nad konkretną umiejętnością, tarcze albo rundy i wyciszenie. Proporcje zależą od Twojego celu. Nie musisz kupować pakietu przed pierwszą godziną. Przeczytaj [pierwszą sesję boksu](/first-boxing-session) i [trening boksu 1 na 1](/one-to-one-boxing-coaching).' },
      { heading: 'Co obejmuje sesja', body: 'Sesja 60 minut może objąć postawę, ciosy, tarcze, pracę nóg i fitness bokserski. Powiedz trenerowi, czego chcesz, zanim przyjdziesz. [FAQ treningu boksu](/boxing-training-faq) odpowiada na praktyczne pytania.' },
      { heading: 'Ceny', body: `${priceSummaryPl} Pełna lista jest na stronie [cen treningu personalnego z boksem](/boxing-coaching-prices).` },
    ],
    takeaways: [
      'Trener boksu dla osób z całego Bexley.',
      'Jeden trener i jedna osoba. Bez grafiku zajęć.',
      'Tarcze, praca nóg i kondycja pod jeden cel.',
      'Początkujący mile widziani. Sparing nie jest wymagany.',
    ],
    faqs: [
      { question: 'Gdzie trenują osoby z Bexley?', answer: whereSessionsSentencePl },
      { question: 'Czy może się umówić ktoś, kto nigdy nie boksował?', answer: 'Tak. Nie potrzebujesz doświadczenia w boksie, a sparing nie jest wymagany.' },
      { question: 'Ile kosztuje sesja?', answer: priceSummaryPl },
      { question: 'Czy potrzebujesz karnetu?', answer: 'Nie. Sesję umawiasz bezpośrednio z AS Boxing & Fitness.' },
      { question: 'Czy prywatna sesja może być pod formę?', answer: 'Tak. Fitness bokserski może być głównym celem, a i tak uczysz się ruchu.' },
      { question: 'To trening personalny czy trening boksu?', answer: 'W Belvedere Boxing Club to trening boksu. Forma na tej sesji idzie przez boks. Strona główna opisuje trenera personalnego w Bexley.' },
    ],
  },
  'boxing-for-beginners-belvedere': {
    category: 'Dla początkujących',
    title: 'Boks dla początkujących Belvedere',
    description: 'Zacznij boks w Belvedere na prywatnym, spokojnym treningu 1 na 1. Postawa, ciosy, praca nóg i tarcze we własnym tempie.',
    h1: 'Boks dla początkujących Belvedere',
    standfirst: 'AS Boxing & Fitness prowadzi boks dla początkujących w Belvedere, w Belvedere Boxing Club, 66 Gilbert Rd, Belvedere DA17 5DA. Trener, 3-krotny mistrz Londynu i aktywny zawodnik, zaczyna od Twojej obecnej formy i pewności siebie. Trening jest po angielsku i po polsku. Nie potrzebujesz doświadczenia, a sparing nie jest wymagany. Prywatna sesja 60 minut kosztuje £50. Pierwsza godzina to prosty ruch, podstawowa postawa i łatwe kombinacje w tempie, które da się utrzymać. Weź wygodny strój treningowy, buty i wodę. Jeśli masz rękawice albo bandaże, zabierz je. Jeśli nie, zapytaj przed sesją, a trener powie, co jest potrzebne.',
    sections: [
      { heading: 'Pierwsza sesja to nie sprawdzian', body: 'Pierwsza sesja jest po to, żeby poczuć, jak wygląda boks i co w nim pasuje. Trener zaczyna od Twojej formy i pewności siebie, a potem wprowadza prosty ruch, podstawową postawę i łatwe kombinacje w spokojnym tempie. Ta sama godzina jest u [trenera boksu w Belvedere](/boxing-coach-belvedere) i dla osób, które szukają [trenera boksu w Bexley](/boxing-coach-bexley).' },
      { heading: 'Najpierw podstawy, potem tempo', body: 'Dobry trening dla początkujących skupia się na równowadze, gardzie, ustawieniu stóp i czystym ciosie, zanim dojdzie szybkość albo siła. Te podstawy sprawiają, że trening jest bezpieczniejszy, przyjemniejszy i łatwiej na nim budować.' },
      { heading: 'Co zabrać', body: 'Weź wygodny strój treningowy, buty i wodę. Jeśli masz rękawice albo bandaże, zabierz je. Jeśli nie, napisz przed sesją, a trener powie, co jest potrzebne.' },
    ],
    takeaways: ['Nie potrzebujesz doświadczenia w boksie.', 'Nikt nie wymaga sparingu ani startów.', 'Prywatny trening w bazie w Belvedere.', 'Pytania możesz wysłać na WhatsAppie przed rezerwacją.'],
    faqs: [
      { question: 'Czy muszę sparingować?', answer: 'Nie. Sparing nie jest wymagany ani na sesji dla początkujących, ani na treningu fitnessu bokserskiego.' },
      { question: 'Jak dobrą formę trzeba mieć na start?', answer: 'Możesz zacząć od swojego poziomu. Intensywność sesji dopasowujemy do Ciebie.' },
    ],
  },
  'boxing-fitness-belvedere': {
    category: 'Fitness bokserski',
    title: 'Fitness bokserski w Belvedere',
    description: 'Prywatny fitness bokserski w Belvedere dla dorosłych, którzy chcą wymagającego treningu opartego na umiejętności. Sesje 1 na 1 od £50 w AS Boxing & Fitness.',
    h1: 'Fitness bokserski Belvedere',
    standfirst: 'AS Boxing & Fitness prowadzi fitness bokserski w Belvedere, w Belvedere Boxing Club, 66 Gilbert Rd, Belvedere DA17 5DA. Sesje są prywatne, prowadzi je 3-krotny mistrz Londynu i aktywny zawodnik. Trening jest po angielsku i po polsku. Sesja 60 minut kosztuje £50, a pakiet 5 sesji £200, do wykorzystania w ciągu 6 tygodni. W treningu mogą być praca nóg, rundy na tarczach, kondycja z ciężarem ciała i odpoczynek dopasowany do Twojego poziomu. Chodzi o wymagający trening oparty na umiejętności, a nie o ogólne zajęcia obwodowe. Pasuje osobom, które chcą fitnessu bokserskiego bez tłoku na sali. Postęp bierze się z regularnych sesji, nie z jednej ciężkiej godziny.',
    sections: [
      { heading: 'Forma i umiejętność naraz', body: 'Sesja fitnessu bokserskiego może podnieść tętno i dać konkretną umiejętność, na której się skupiasz. W treningu mogą być praca nóg, rundy na worku albo tarczach, ćwiczenia z ciężarem ciała i przerwy dopasowane do Twojego poziomu.' },
      { heading: 'Intensywność bez zgadywania', body: 'Nie chodzi o to, żeby każda sesja była karą. Trener dopasowuje czas pracy, odpoczynek, ruch i szczegół techniczny, żeby sesja była wymagająca, ale nadal sensowna przy Twoim doświadczeniu.' },
      { heading: 'Prywatna opcja na miejscu', body: 'Sesje w Belvedere są po umówieniu. Prywatny format pasuje, jeśli wolisz trenować bez tłoku albo chcesz, żeby trener trzymał Cię przy zadaniu. To ta sama baza co [trening boksu w Belvedere](/boxing-coach-belvedere) i sesje dla osób, które jadą na [trening boksu w Bexley](/boxing-coach-bexley).' },
    ],
    takeaways: ['Umiejętność bokserska i forma w jednej sesji.', 'Trening prywatny, nie duża grupa.', 'Pasuje początkującym, którym chodzi o formę.', 'Postęp buduje regularność, nie obietnice.'],
    faqs: [
      { question: 'Czy fitness bokserski jest tylko dla osób, które chcą startować?', answer: 'Nie. Wiele osób trenuje dla formy, ruchu i pewności siebie, bez celu startowego.' },
      { question: 'Czy przy okazji nauczę się techniki?', answer: 'Tak. Dobra technika sprawia, że tarcze i ćwiczenia bokserskie są użyteczne i da się je lubić.' },
    ],
  },
  'one-to-one-boxing-coaching': {
    category: 'Trening indywidualny',
    title: 'Trening boksu 1 na 1',
    description: 'Trening boksu 1 na 1 w AS Boxing & Fitness w Belvedere. Prywatne sesje 60 minut pod technikę, formę i pewność siebie, od £50.',
    h1: 'Trening boksu 1 na 1 Belvedere',
    standfirst: 'AS Boxing & Fitness prowadzi trening boksu 1 na 1 w Belvedere, w Belvedere Boxing Club, 66 Gilbert Rd, Belvedere DA17 5DA. Trener, 3-krotny mistrz Londynu i aktywny zawodnik, patrzy na postawę, równowagę i timing i dopasowuje sesję do Ciebie. Trening jest po angielsku i po polsku. Sesja 60 minut kosztuje £50. Jedni chcą podstaw, inni wymagającej sesji na formę, lepszej pracy na tarczach albo więcej techniki. Nikt nie wymaga sparingu, a cel możesz wysłać na WhatsAppie przed rezerwacją. Ustalacie nacisk przed startem, a sesja idzie za Twoim poziomem. Terminy umawiamy bezpośrednio.',
    sections: [
      { heading: 'Uwaga trenera od pierwszej rundy', body: 'Na sesji 1 na 1 trener może spokojnie patrzeć na postawę, równowagę i timing. Jest miejsce na natychmiastową uwagę i prostsze kroki, zamiast kopiowania układu z dużej grupy. Umów to jako [prywatny trening w Belvedere](/boxing-coach-belvedere) albo jako [trenera boksu w Bexley](/boxing-coach-bexley).' },
      { heading: 'Wybierz sensowny cel', body: 'Jedni chcą nauczyć się podstaw. Inni chcą wymagającej sesji na formę, lepszych tarcz albo spokojniejszej pracy technicznej. Prywatny format pozwala ustalić nacisk, zanim zaczniecie.' },
      { heading: 'Prowadzi aktywny zawodnik', body: 'Trener jest aktywnym zawodnikiem, 3-krotnym mistrzem Londynu i nr 2 w Anglii (2023), z ponad 40 walkami. Wśród wygranych są King of the Ring, duży puchar bokserski w Szwecji, i Capital Cup. Trener jest trenerem personalnym z kwalifikacjami Level 3 i GB Boxing Tutor oraz jest w pełni ubezpieczony. Trening jest praktyczny, konkretny i dopasowany do osoby na sesji.' },
    ],
    takeaways: ['Sesje 60 minut.', 'Technika, tarcze, ruch i forma.', 'Dla początkujących, bez presji sparingu.', 'Terminy po umówieniu.'],
    faqs: [
      { question: 'Czy sesja 1 na 1 jest lepsza niż zajęcia?', answer: 'To dwie różne rzeczy. Prywatny trening daje uwagę do Ciebie i elastyczne terminy. Zajęcia mogą pasować osobom, które chcą grupowego rytmu.' },
      { question: 'Czy mogę napisać trenerowi cel przed rezerwacją?', answer: 'Tak. Wyślij wiadomość na WhatsAppie z celem i tym, kiedy możesz, jeszcze przed sesją.' },
    ],
  },
  'boxing-technique-coaching': {
    category: 'Technika',
    title: 'Trening techniki boksu',
    description: 'Prywatny trening techniki boksu w Belvedere. Postawa, równowaga, ciosy, praca nóg i obrona na sesji 1 na 1 w AS Boxing & Fitness.',
    h1: 'Trening techniki boksu Belvedere',
    standfirst: 'AS Boxing & Fitness prowadzi trening techniki boksu w Belvedere, w Belvedere Boxing Club, 66 Gilbert Rd, Belvedere DA17 5DA. Trener, 3-krotny mistrz Londynu i aktywny zawodnik, używa prywatnej godziny na postawę, równowagę, ciosy, pracę nóg i obronę. Trening jest po angielsku i po polsku. Sesja 60 minut kosztuje £50. Początkujący mogą pracować wolno i dokładnie. Osoby, które już trenują, mogą poprosić o bardziej wymagającą sesję. Chodzi o spokojny postęp, a cel startowy nie jest potrzebny. Dobry cios zaczyna się od stóp, bioder i gardy, a tarcze są tłumaczone na bieżąco. Jedna sesja nie naprawia wszystkiego.',
    sections: [
      { heading: 'Zacznij od postawy i równowagi', body: 'Dobry cios zaczyna się od tego, gdzie są stopy, biodra i garda. Prywatna sesja daje czas, żeby zrozumieć stabilną postawę i ruch bez krzyżowania stóp i bez wyciągania się za daleko.' },
      { heading: 'Ćwiczenia, które mają powód', body: 'Tarcze i kontrolowane kombinacje są bardziej użyteczne, kiedy wiesz, czego uczą. Trener może pokazać, jak prosty ustawia dystans, po co jest obrona i jak praca nóg spina resztę.' },
      { heading: 'Tempo dopasowane do Ciebie', body: 'Praca techniczna może być spokojna i dokładna dla początkującego albo bardziej wymagająca dla osoby z doświadczeniem. Chodzi o spokojny postęp, a nie o udawanie, że jedna sesja wszystko naprawia. Możesz to umówić u [trenera boksu w Belvedere](/boxing-coach-belvedere), także jeśli jedziesz na [trening boksu w Bexley](/boxing-coach-bexley).' },
    ],
    takeaways: ['Postawa, garda, ciosy i praca nóg.', 'Natychmiastowa uwaga 1 na 1.', 'Dla początkujących i dla osób, które już trenują.', 'Cel startowy nie jest potrzebny.'],
    faqs: [
      { question: 'Czy mogę skupić się na jednej rzeczy, na przykład na pracy nóg?', answer: 'Tak. Powiedz trenerowi przed sesją, nad czym chcesz pracować.' },
      { question: 'Czy najpierw muszę znać kombinacje?', answer: 'Nie. Podstawy są tłumaczone krok po kroku.' },
    ],
  },
  'boxing-fitness-training': {
    category: 'Fitness bokserski',
    title: 'Trening fitnessu bokserskiego',
    description: 'Co może zawierać trening fitnessu bokserskiego: technika, tarcze, praca nóg i kondycja. Prywatne sesje AS Boxing & Fitness w Belvedere.',
    h1: 'Co może zawierać trening fitnessu bokserskiego',
    standfirst: 'AS Boxing & Fitness prowadzi trening fitnessu bokserskiego w Bexley, w Belvedere Boxing Club, 66 Gilbert Rd, Belvedere DA17 5DA. Prywatne sesje z 3-krotnym mistrzem Londynu i aktywnym zawodnikiem łączą ruch, umiejętność i kondycję. Trening jest po angielsku i po polsku. Sesja 60 minut kosztuje £50. W pracy mogą być rundy na tarczach na czas, proste kombinacje, praca nóg i kondycja z ciężarem ciała, z przerwami, żeby ruch zostawał użyteczny. Żadna pojedyncza sesja nie jest sprzedawana jako przemiana. Technika nadaje treningowi kierunek. Wynik zależy też od snu, jedzenia i punktu startu. Regularność liczy się bardziej niż jeden ciężki trening, a regeneracja zostaje w planie.',
    sections: [
      { heading: 'Umiejętność ma znaczenie', body: 'Fitness bokserski wciąga bardziej, kiedy uczysz się stać, ruszać i uderzać z kontrolą. Technika nie musi zwalniać treningu. Daje mu kierunek.' },
      { heading: 'Tarcze, rundy i regeneracja', body: 'Sesja może używać rund na tarczach na czas, prostych kombinacji, pracy nóg i kondycji z ciężarem ciała. Przerwy są częścią układu: pomagają utrzymać jakość, zamiast gnać przez zły ruch.' },
      { heading: 'Trzymaj oczekiwania na ziemi', body: 'Boks może wspierać ogólną formę jako część regularnego rytmu. Wynik zależy od wielu rzeczy, w tym od tego, jak często trenujesz, od snu, jedzenia i punktu startu. Żadnej pojedynczej sesji nie należy sprzedawać jako przemiany.' },
    ],
    takeaways: ['Trening oparty na umiejętności, nie na przypadkowych ćwiczeniach.', 'Tarcze i pracę nóg da się dopasować do początkujących.', 'Regeneracja jest częścią dobrze ułożonej sesji.', 'Regularność liczy się bardziej niż jeden ciężki trening.'],
    faqs: [
      { question: 'Czy fitness bokserski mocno obciąża stawy?', answer: 'Da się go ułożyć tak, żeby zmniejszyć obciążenie i dopasować go do Twoich możliwości. Powiedz o kontuzjach albo obawach przed treningiem.' },
      { question: 'Czy potrzebuję własnego sprzętu?', answer: 'Zapytaj przed rezerwacją. Weź odpowiednie buty i wodę. Trener powie, co jeszcze jest potrzebne.' },
    ],
  },
  'boxing-conditioning': {
    category: 'Fitness bokserski',
    title: 'Kondycja bokserska',
    description: 'Praktyczny poradnik o kondycji bokserskiej: jak ruch, rundy, regeneracja i regularność wspierają formę, bez przesady.',
    h1: 'Kondycja bokserska: trenuj wystarczająco mocno i regeneruj się',
    standfirst: 'AS Boxing & Fitness prowadzi kondycję bokserską w Bexley, w Belvedere Boxing Club, 66 Gilbert Rd, Belvedere DA17 5DA. Trener, 3-krotny mistrz Londynu i aktywny zawodnik, prowadzi sesję po angielsku albo po polsku. Prywatna sesja 60 minut kosztuje £50. Kondycja tutaj to powtarzanie dobrego ruchu i kontrolowanego wysiłku przez rundy, a nie koniec worka bez przerwy. Rundy na czas mogą być na tarczach, w pracy nóg, w ćwiczeniach z ciężarem ciała albo na worku, a odpoczynek jest dobrany do doświadczenia. Nowe osoby budują to stopniowo. Jeśli postawa się sypie, kiedy jesteś zmęczony, większa intensywność nie zawsze jest następnym krokiem. Plan, który da się utrzymać, zostawia miejsce na regenerację. Najpierw jakość ruchu.',
    sections: [
      { heading: 'Kondycja zaczyna się od jakości ruchu', body: 'Jeśli postawa się sypie, kiedy jesteś zmęczony, dokładanie intensywności nie zawsze jest odpowiedzią. Trener może pomóc dobrać tempo, w którym trzymasz gardę, równowagę i oddech.' },
      { heading: 'Rundy dają układ', body: 'Rundy na czas robią trening czytelnym i mierzalnym. Praca może obejmować tarcze, pracę nóg, ćwiczenia z ciężarem ciała albo worek, a odpoczynek jest dobrany do doświadczenia.' },
      { heading: 'Bez podejścia wszystko albo nic', body: 'Nowe osoby często robią za dużo za wcześnie. Plan, który da się utrzymać, rośnie stopniowo, zostawia miejsce na regenerację i sprawia, że na następną sesję wracasz z użyteczną energią.' },
    ],
    takeaways: ['Najpierw jakość ruchu, potem maksymalne tempo.', 'Rundy na czas porządkują pracę.', 'Odpoczynek wspiera lepszy trening.', 'Postęp rób stopniowo.'],
    faqs: [
      { question: 'Ile rund powinien zrobić początkujący?', answer: 'Nie ma jednej liczby. Zacznij od takiej ilości skupionej pracy, którą da się utrzymać, i buduj od tego.' },
      { question: 'Czy kondycja może być częścią prywatnej sesji boksu?', answer: 'Tak. Balans między techniką a kondycją da się dopasować do Twojego celu.' },
    ],
  },
  'boxing-padwork-training': {
    category: 'Technika',
    title: 'Trening na tarczach',
    description: 'Prywatny trening na tarczach w Belvedere. Timing, ruch, kombinacje i forma na skupionym treningu 1 na 1 w AS Boxing & Fitness.',
    h1: 'Tarcze bokserskie Belvedere',
    standfirst: 'AS Boxing & Fitness prowadzi pracę na tarczach w Belvedere, w Belvedere Boxing Club, 66 Gilbert Rd, Belvedere DA17 5DA. Trener, 3-krotny mistrz Londynu i aktywny zawodnik, ustawia cel, rytm i kombinacje na prywatnej sesji. Trening jest po angielsku i po polsku. Sesja 60 minut kosztuje £50. Początkujący zaczynają od czystego prostego, bezpiecznej gardy i prostego raz-dwa. Tempo i liczba rund zmieniają się razem z tym, jak się tego dnia ruszasz. Tarcze mogą być techniczne, pod formę albo i to, i to. Nie potrzebujesz doświadczenia, żeby zacząć. Proste ćwiczenia wystarczą na pierwszą sesję, a trening i tak może być wymagający w Twoim tempie.',
    sections: [
      { heading: 'Tarcze to coś więcej niż trafianie w cel', body: 'Dobra praca na tarczach uczy dystansu, timingu, równowagi i decyzji. Trener może zmienić cel, rytm i kombinację, żeby pokazać, jak stopy i ręce pracują razem.' },
      { heading: 'Kombinacje z prostych ruchów', body: 'Początkujący nie potrzebuje długiej listy kombinacji. Czysty prosty, bezpieczna garda i proste raz-dwa dają lepszą bazę niż wbieganie w skomplikowane układy.' },
      { heading: 'Sesja pod Twój cel', body: 'Tarcze mogą być techniczne, pod formę albo mieszane. Na prywatnym treningu liczba rund i tempo mogą się zmienić w zależności od tego, jak się tego dnia ruszasz. Tarcze są częścią [treningu w Belvedere](/boxing-coach-belvedere) i sesji dla osób, które chcą [trenera boksu w Bexley](/boxing-coach-bexley).' },
    ],
    takeaways: ['Uczysz się timingu, dystansu i kombinacji.', 'Budujesz od prostych ćwiczeń.', 'Da się ułożyć pod formę albo pod technikę.', 'Prywatna uwaga przez całą sesję.'],
    faqs: [
      { question: 'Czy do tarcz potrzebuję doświadczenia?', answer: 'Nie. Tarcze da się wprowadzić bezpiecznie prostymi ćwiczeniami, nawet od zera.' },
      { question: 'Czy tarcze będą ciężkim treningiem?', answer: 'Mogą być wymagające, ale tempo i liczba rund są dopasowane do Ciebie.' },
    ],
  },
  'boxing-for-confidence': {
    category: 'Dla początkujących',
    title: 'Boks a pewność siebie',
    description: 'Prywatny trening boksu pozwala uczyć się nowej umiejętności we własnym tempie. Sesje w Belvedere dla początkujących, bez presji.',
    h1: 'Boks a pewność siebie: zacznij we własnym tempie',
    standfirst: 'AS Boxing & Fitness prowadzi trening boksu pod pewność siebie w Bexley, w Belvedere Boxing Club, 66 Gilbert Rd, Belvedere DA17 5DA. Trener, 3-krotny mistrz Londynu i aktywny zawodnik, prowadzi sesję 1 na 1 po angielsku i po polsku. Sesja 60 minut kosztuje £50. Prywatny format daje miejsce na podstawowe pytania, przerwy i naukę bez grupy, która patrzy. Sparing nie jest wymagany. Trening boksu nie zastępuje pomocy medycznej ani wsparcia psychicznego. To ułożona godzina ruchu i umiejętności. Stabilna postawa albo czysty prosty to praktyczny znak postępu. Powiedz trenerowi, jeśli przed sesją czujesz stres.',
    sections: [
      { heading: 'Prywatna sesja zdejmuje presję', body: 'Niektórzy omijają boks, bo nie chcą czuć się obserwowani na zajęciach. Trening 1 na 1 daje miejsce na podstawowe pytania, przerwy i naukę bez porównywania się z innymi.' },
      { heading: 'Małe rzeczy warto zauważyć', body: 'Stabilna postawa, czysty prosty albo runda z kontrolowanym oddechem to praktyczne znaki postępu. Takie umiejętności zwykle budują pewność siebie lepiej niż próba wyglądania na zaawansowanego pierwszego dnia.' },
      { heading: 'Trzymaj cel uczciwie', body: 'Trening boksu nie zastępuje pomocy medycznej ani wsparcia psychicznego. Może za to być ułożonym sposobem, żeby się ruszać, nauczyć umiejętności i spędzić skupioną godzinę na treningu.' },
    ],
    takeaways: ['Prywatne miejsce, przyjazne dla początkujących.', 'Uczysz się stopniowo, bez presji sparingu.', 'Skupiasz się na tym, co da się powtórzyć.', 'Powiedz przed treningiem, jak się z tym czujesz.'],
    faqs: [
      { question: 'Czy mogę zacząć, jeśli się stresuję?', answer: 'Tak. Powiedz trenerowi przed sesją, żeby tempo i ćwiczenia wchodziły stopniowo.' },
      { question: 'Czy będę trenować z innymi osobami?', answer: 'Nie. Standardowa sesja jest 1 na 1.' },
    ],
  },
  'boxing-for-weight-loss': {
    category: 'Fitness bokserski',
    title: 'Boks a spalanie tłuszczu',
    description: 'Myślisz o boksie przy spalaniu tłuszczu? Regularny trening oparty na umiejętności może wspierać szerszy plan ruchu i zdrowia.',
    h1: 'Boks a spalanie tłuszczu: realistyczne podejście',
    standfirst: `Boks przy spalaniu tłuszczu w Belvedere Boxing Club, 66 Gilbert Rd, Belvedere DA17 5DA to boks: tarcze, praca nóg i rundy.${gymTrainingVenueNotePl ? ` To nie jest trening siłowy na siłowni ani program spalania tłuszczu na siłowni. ${gymTrainingVenueNotePl}` : ''} Trener, 3-krotny mistrz Londynu i aktywny zawodnik, dopasowuje intensywność i uczy ruchu po angielsku albo po polsku. Prywatna sesja 60 minut kosztuje £50. Zmiana masy ciała zależy też od jedzenia, snu, zdrowia i aktywności poza sesją, więc żaden wynik spalania tłuszczu nie jest gwarantowany. Jeśli masz chorobę albo kontuzję, skorzystaj z odpowiedniej porady specjalisty.`,
    sections: [
      { heading: 'Dlaczego ludziom pasuje forma przez boks', body: 'Tarcze, praca nóg i rundy dają różnorodność, więc regularny rytm łatwiej utrzymać niż trening, którego nie chcesz robić. Uczysz się umiejętności i przy okazji się ruszasz, zamiast tylko odbębniać czas.' },
      { heading: 'W czym może pomóc trener', body: 'Trener może dopasować intensywność, nauczyć bezpiecznego ruchu i ułożyć sesję wokół Twojej obecnej formy. Łatwiej wtedy znaleźć start, który jest wymagający, ale realny.' },
      { heading: 'Patrz szerzej niż na jedną sesję', body: 'Zmiana masy ciała zależy od wielu rzeczy, w tym od jedzenia, snu, zdrowia i aktywności poza sesją. Jeśli masz chorobę, kontuzję albo potrzebujesz osobnej porady żywieniowej, idź z tym do odpowiedniego specjalisty.' },
    ],
    takeaways: ['Umiejętność może sprawić, że forma jest ciekawsza.', 'Zacznij od intensywności, którą da się utrzymać.', 'Żaden wynik spalania tłuszczu nie jest gwarantowany.', 'Prywatny trening może wspierać szerszy rytm.'],
    faqs: [
      { question: 'Czy boks może poprawić moją formę?', answer: 'Trening boksu może być wymagającą formą ruchu i da się go dopasować do Twojego poziomu.' },
      { question: 'Jak szybko schudnę?', answer: 'Nie ma pewnego, stałego terminu. Liczy się regularność i to, co dzieje się poza sesją.' },
    ],
  },
  'first-boxing-session': {
    category: 'Dla początkujących',
    title: 'Twoja pierwsza sesja boksu',
    description: 'Co dzieje się na pierwszej prywatnej sesji boksu? Rozgrzewka, postawa, ciosy, tarcze, co zabrać i jak się przygotować.',
    h1: 'Twoja pierwsza sesja boksu: czego się spodziewać',
    standfirst: 'AS Boxing & Fitness prowadzi pierwszą sesję boksu w Belvedere, w Belvedere Boxing Club, 66 Gilbert Rd, Belvedere DA17 5DA. Trener, 3-krotny mistrz Londynu i aktywny zawodnik, prowadzi godzinę po angielsku albo po polsku. Standardowa prywatna sesja trwa 60 minut i kosztuje £50. Powiedz trenerowi cel i ewentualne kontuzje, zanim zaczniecie. Godzina dla początkującego może objąć postawę, gardę, kilka ciosów i prostą pracę nóg, a potem tarcze albo kontrolowane rundy. Nie musisz najpierw kupować pakietu. Weź wygodny strój, buty i wodę. O rękawice zapytaj, zanim przyjdziesz. Po sesji ma być wiadomo, do czego wrócić następnym razem.',
    sections: [
      { heading: 'Zacznij od rozmowy', body: 'Przed treningiem powiedz, czego chcesz od sesji, i wspomnij o kontuzjach, obawach albo doświadczeniu, które ma znaczenie. Dobry trener użyje tego, żeby ustawić tempo, zamiast zakładać, że każdy potrzebuje tego samego treningu.' },
      { heading: 'Mało podstaw, ale użytecznych', body: 'Sesja dla początkującego może objąć postawę, gardę, kilka ciosów i prostą pracę nóg. Potem tarcze albo kontrolowane rundy, żeby te podstawy włożyć w ruch.' },
      { heading: 'Na koniec wiesz, co dalej', body: 'Po sesji ma być jasne, co było na treningu, co wyszło i do czego wrócić następnym razem. Nie musisz decydować o długim pakiecie, zanim przejdziesz pierwszą sesję.' },
    ],
    takeaways: ['Najpierw powiedz, jaki masz cel.', 'Spodziewaj się rozgrzewki, podstaw i kontrolowanych ćwiczeń.', 'Weź wygodny strój i buty.', 'Zabierz wodę i zapytaj o rękawice wcześniej.'],
    faqs: [
      { question: 'Ile trwa pierwsza sesja?', answer: 'Standardowa prywatna sesja trwa 60 minut.' },
      { question: 'Co włożyć?', answer: 'Wystarczy wygodny strój treningowy i buty. Zabierz wodę.' },
    ],
  },
  'boxing-coaching-prices': {
    category: 'Poradnik praktyczny',
    title: 'Ceny treningu boksu',
    description:
      'Ceny treningu personalnego z boksem w Bexley i Belvedere: £50 pojedyncza, 5 sesji £200, 10 sesji £380, 2 na 1 £70. Małe grupy (3+): od £90 za sesję dla całej grupy.',
    h1: 'Ceny treningu personalnego z boksem w Bexley i Belvedere',
    standfirst: `AS Boxing & Fitness podaje ceny treningu personalnego, zanim się umówisz. ${whereSessionsSentencePl} ${coachCredentialsPl} Trening jest po angielsku i po polsku. ${priceSummaryPl} Nie ma karnetu, do którego trzeba dołączyć. Umów się na WhatsAppie.`,
    sections: [
      { heading: 'Pojedyncza sesja: £50', body: 'Pojedyncza sesja 1 na 1, 60 minut, kosztuje £50. To prosty sposób, żeby poznać trenera i zobaczyć, czy format Ci pasuje. Szersza usługa to [trener personalny w Bexley](/).' },
      { heading: 'Pakiet 5 sesji: £200', body: 'Pakiet 5 sesji kosztuje £200 (£40 za każdą), do wykorzystania w ciągu 6 tygodni. To £50 mniej niż pięć pojedynczych sesji po £50. Przeczytaj o [pakiecie pięciu sesji boksu](/five-session-boxing-bundle).' },
      { heading: 'Pakiet 10 sesji: £380', body: 'Pakiet 10 sesji kosztuje £380, do wykorzystania w ciągu 12 tygodni. To £120 mniej niż dziesięć pojedynczych sesji po £50.' },
      { heading: 'Sesja 2 na 1: £70', body: 'Sesja 2 na 1 kosztuje £70 za godzinę, dla dwóch osób, które trenują razem. O uwadze indywidualnej jest strona [treningu boksu 1 na 1](/one-to-one-boxing-coaching).' },
      { heading: 'Małe grupy (3+): od £90 za sesję dla całej grupy', body: 'Małe grupy (3+): od £90 za sesję dla całej grupy. Są też sesje dla juniorów. Nie podajemy przedziału wieku ani ceny dla juniorów, więc napisz na WhatsAppie i zapytaj. Jeśli wybierasz między prywatną godziną a treningiem z innymi, przeczytaj [prywatny trening a zajęcia grupowe](/private-boxing-vs-group-classes).' },
      { heading: 'Co jest w sesji', body: 'Sesja 1 na 1 to 60 minut z trenerem. Początkujący są mile widziani, sparing nie jest wymagany, a trening jest po angielsku i po polsku. Termin umawiasz na WhatsAppie. Czego się spodziewać, jest na stronie [pierwszej sesji boksu](/first-boxing-session).' },
      { heading: 'Jak umówić się na WhatsAppie', body: 'Wyślij wiadomość na WhatsAppie z pakietem, który chcesz, i z tym, kiedy możesz trenować. Użyj [kontaktu i rezerwacji](/contact). Te same ceny obowiązują u [trenera boksu w Bexley](/boxing-coach-bexley), u [trenera boksu w Belvedere](/boxing-coach-belvedere) i u [trenera personalnego w Erith](/personal-trainer-erith).' },
    ],
    takeaways: [
      '£50: sesja 1 na 1, 60 minut.',
      '£200: pakiet 5 sesji, do wykorzystania w 6 tygodni.',
      '£380: pakiet 10 sesji, do wykorzystania w 12 tygodni.',
      '£70 za godzinę: 2 na 1. Małe grupy (3+): od £90 za sesję dla całej grupy.',
    ],
    faqs: [
      { question: 'Czy jest opłata wpisowa?', answer: 'Opłata wpisowa nie jest podana. Sesje umawiasz bezpośrednio.' },
      { question: 'Czy mogę zacząć od jednej sesji?', answer: 'Tak. Pojedyncza sesja 1 na 1, 60 minut, kosztuje £50.' },
      { question: 'Ile kosztuje pakiet sesji?', answer: 'Pakiet 5 sesji kosztuje £200 (£40 za każdą), do wykorzystania w ciągu 6 tygodni. Pakiet 10 sesji kosztuje £380, do wykorzystania w ciągu 12 tygodni.' },
      { question: 'Ile kosztuje sesja 2 na 1?', answer: 'Sesja 2 na 1 kosztuje £70 za godzinę.' },
      { question: 'Czy są małe grupy albo juniorzy?', answer: 'Małe grupy (3+): od £90 za sesję dla całej grupy. Są też sesje dla juniorów. Nie podajemy przedziału wieku ani ceny dla juniorów, więc napisz na WhatsAppie i zapytaj.' },
    ],
  },
}
