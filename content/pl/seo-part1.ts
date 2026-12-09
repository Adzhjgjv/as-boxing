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
      'Trener boksu dla Bexley. Trening 1 na 1 w Belvedere Boxing Club, z 3-krotnym mistrzem Londynu. Od zera. Od £50.',
    h1: 'Trener boksu Bexley',
    standfirst: `Prowadzę trening boksu dla osób z całego Bexley. ${coachCredentialsPl} Trenuję po angielsku i po polsku. ${whereSessionsSentencePl} Na treningu może być postawa, ciosy, tarcze, praca nóg i fitness bokserski. Zaczynamy od miejsca, w którym jesteś. Sparing nie jest wymagany. ${priceSummaryPl}`,
    sections: [
      { heading: 'Trening boksu dla Bexley', body: 'Szukasz trenera boksu w Bexley? Umawiasz prywatny termin. Godzina idzie za Twoim celem: pierwszy trening albo czystsza technika. Zobacz też: [trener personalny w Bexley](/). Jak będziesz gotowy, napisz przez [kontakt](/contact).' },
      { heading: 'Gdzie trenujemy', body: `${whereSessionsSentencePl} Trening personalny na siłowni prowadzę też w Erith. Zobacz: [trener personalny w Erith](/personal-trainer-erith). Boks obok: [trener boksu w Belvedere](/boxing-coach-belvedere).` },
      { heading: 'Boks jako trening', body: 'Pracujemy na boksie: tarcze, praca nóg, kondycja. Jeden cel na godzinę. Ćwiczenia techniczne, ruch i przerwy. Nie lista przypadkowych ćwiczeń. Powiedz mi, czy chodzi o formę, pewność siebie, naukę boksu, czy o coś, co już umiesz.' },
      { heading: 'Prywatna godzina', body: 'Jeden trener, jedna osoba. Nie ma grafiku zajęć, do którego trzeba dołączyć. Zwykle: rozgrzewka, jedna umiejętność, tarcze albo rundy, wyciszenie. Proporcje zależą od celu. Nie musisz brać pakietu przed pierwszą godziną. Przeczytaj [pierwszy trening boksu](/first-boxing-session) i [trening 1 na 1](/one-to-one-boxing-coaching).' },
      { heading: 'Co jest w treningu', body: '60 minut może objąć postawę, ciosy, tarcze, pracę nóg i fitness bokserski. Napisz przed przyjściem, czego chcesz. Praktyczne pytania są w [FAQ](/boxing-training-faq).' },
      { heading: 'Ceny', body: `${priceSummaryPl} Pełna lista: [ceny](/boxing-coaching-prices).` },
    ],
    takeaways: [
      'Trener boksu dla całego Bexley.',
      'Jeden trener, jedna osoba. Bez grafiku zajęć.',
      'Tarcze, praca nóg i kondycja pod jeden cel.',
      'Możesz zacząć od zera. Sparing nie jest wymagany.',
    ],
    faqs: [
      { question: 'Gdzie trenują osoby z Bexley?', answer: whereSessionsSentencePl },
      { question: 'Czy mogę zacząć od zera?', answer: 'Tak. Nie musisz mieć doświadczenia. Sparing nie jest wymagany.' },
      { question: 'Ile kosztuje trening?', answer: priceSummaryPl },
      { question: 'Czy potrzebuję karnetu?', answer: 'Nie. Trening umawiasz bezpośrednio ze mną, AS Boxing & Fitness.' },
      { question: 'Czy mogę trenować głównie pod formę?', answer: 'Tak. Fitness bokserski może być głównym celem. I tak uczymy się ruchu.' },
      { question: 'To trening personalny czy boks?', answer: 'W Belvedere Boxing Club to boks. Forma idzie przez boks. Strona główna opisuje trenera personalnego w Bexley.' },
    ],
  },
  'boxing-for-beginners-belvedere': {
    category: 'Dla początkujących',
    title: 'Boks dla początkujących Belvedere',
    description: 'Zacznij boks w Belvedere. Trening 1 na 1: postawa, ciosy, praca nóg i tarcze, w Twoim tempie.',
    h1: 'Boks dla początkujących Belvedere',
    standfirst: 'Prowadzę boks dla początkujących w Belvedere Boxing Club, 66 Gilbert Rd, Belvedere DA17 5DA. Jestem 3-krotnym mistrzem Londynu i aktywnym zawodnikiem. Zaczynamy od Twojej formy i pewności siebie. Trenuję po angielsku i po polsku. Nie musisz mieć doświadczenia. Sparing nie jest wymagany. Trening 1 na 1, 60 minut, £50. Pierwsza godzina: prosty ruch, podstawowa postawa, łatwe kombinacje. Tempo, które da się utrzymać. Weź wygodny strój, buty i wodę. Masz rękawice albo bandaże bokserskie? Zabierz je. Nie masz? Napisz przed treningiem, powiem, co jest potrzebne.',
    sections: [
      { heading: 'Pierwszy trening to nie sprawdzian', body: 'Chodzi o to, żeby poczuć, jak wygląda boks i co Ci pasuje. Zaczynam od Twojej formy i pewności. Potem prosty ruch, postawa i łatwe kombinacje. Ten sam format jest u [trenera boksu w Belvedere](/boxing-coach-belvedere) i u [trenera boksu w Bexley](/boxing-coach-bexley).' },
      { heading: 'Najpierw podstawy', body: 'Pracujemy nad równowagą, gardą, stopami i czystym ciosem. Szybkość i siła później. Tak jest bezpieczniej i łatwiej budować dalej.' },
      { heading: 'Co zabrać', body: 'Wygodny strój, buty, woda. Rękawice albo bandaże bokserskie, jeśli je masz. Jak nie masz, napisz przed treningiem.' },
    ],
    takeaways: ['Nie musisz mieć doświadczenia.', 'Sparing nie jest wymagany.', 'Trening 1 na 1 w Belvedere.', 'Pytania możesz wysłać na WhatsAppie przed rezerwacją.'],
    faqs: [
      { question: 'Czy muszę sparingować?', answer: 'Nie. Sparing nie jest wymagany ani na starcie, ani na treningu fitnessu bokserskiego.' },
      { question: 'Jak dobrą formę muszę mieć?', answer: 'Żadnej konkretnej. Zaczynamy od Twojego poziomu. Intensywność dopasowuję do Ciebie.' },
    ],
  },
  'boxing-fitness-belvedere': {
    category: 'Fitness bokserski',
    title: 'Fitness bokserski w Belvedere',
    description: 'Fitness bokserski 1 na 1 w Belvedere. Wymagający trening oparty na umiejętności. Od £50.',
    h1: 'Fitness bokserski Belvedere',
    standfirst: 'Prowadzę fitness bokserski w Belvedere Boxing Club, 66 Gilbert Rd, Belvedere DA17 5DA. Trening jest prywatny. Jestem 3-krotnym mistrzem Londynu i aktywnym zawodnikiem. Po angielsku i po polsku. 60 minut: £50. Pakiet 5 treningów: £200, do wykorzystania w ciągu 6 tygodni. W treningu może być praca nóg, rundy na tarczach, kondycja z ciężarem ciała i odpoczynek pod Twój poziom. To nie są ogólne zajęcia obwodowe. Pasuje, jeśli nie chcesz tłoku. Postęp bierze się z regularnych treningów, nie z jednej ciężkiej godziny.',
    sections: [
      { heading: 'Forma i umiejętność', body: 'Podnosimy tętno i uczymy konkretnej rzeczy. Praca nóg, worek albo tarcze, ćwiczenia z ciężarem ciała, przerwy pod Twój poziom.' },
      { heading: 'Intensywność bez zgadywania', body: 'Nie każda godzina ma być karą. Dobieram czas pracy, odpoczynek, ruch i szczegół techniczny. Ma być wymagająco, ale sensownie przy Twoim doświadczeniu.' },
      { heading: 'Prywatnie, po umówieniu', body: 'W Belvedere trenujemy po umówieniu. Bez tłoku. Pilnuję, żeby zostać przy zadaniu. Ta sama baza co [trening boksu w Belvedere](/boxing-coach-belvedere) i [trening boksu w Bexley](/boxing-coach-bexley).' },
    ],
    takeaways: ['Umiejętność i forma w jednym treningu.', '1 na 1, nie duża grupa.', 'Możesz zacząć od zera, jeśli celem jest forma.', 'Liczy się regularność, nie jedna ciężka godzina.'],
    faqs: [
      { question: 'Czy to tylko dla osób, które chcą startować?', answer: 'Nie. Wiele osób trenuje dla formy, ruchu i pewności siebie. Bez celu startowego.' },
      { question: 'Czy nauczę się techniki?', answer: 'Tak. Dobra technika sprawia, że tarcze i ćwiczenia mają sens.' },
    ],
  },
  'one-to-one-boxing-coaching': {
    category: 'Trening indywidualny',
    title: 'Trening boksu 1 na 1',
    description: 'Trening boksu 1 na 1 w Belvedere. Technika, forma i pewność siebie. 60 minut, od £50.',
    h1: 'Trening boksu 1 na 1 Belvedere',
    standfirst: 'Prowadzę trening boksu 1 na 1 w Belvedere Boxing Club, 66 Gilbert Rd, Belvedere DA17 5DA. Patrzę na postawę, równowagę i timing. Dopasowuję godzinę do Ciebie. Po angielsku i po polsku. 60 minut: £50. Jedni chcą podstaw. Inni wymagającej formy, lepszej pracy na tarczach albo więcej techniki. Sparing nie jest wymagany. Cel możesz wysłać na WhatsAppie przed rezerwacją. Ustalamy nacisk przed startem. Termin umawiamy bezpośrednio.',
    sections: [
      { heading: 'Uwaga od pierwszej rundy', body: 'Widzę postawę, równowagę i timing. Daję uwagę od razu i prostsze kroki. Nie kopiujesz układu z dużej grupy. Umów to jako [trening w Belvedere](/boxing-coach-belvedere) albo u [trenera boksu w Bexley](/boxing-coach-bexley).' },
      { heading: 'Wybierz cel', body: 'Podstawy, wymagająca forma, tarcze albo spokojniejsza technika. Mówimy o tym, zanim zaczniemy.' },
      { heading: 'Prowadzi aktywny zawodnik', body: 'Jestem aktywnym zawodnikiem, 3-krotnym mistrzem Londynu i nr 2 w Anglii (2023), z ponad 40 walkami. Wśród wygranych są King of the Ring, duży puchar bokserski w Szwecji, i Capital Cup. Mam kwalifikacje Level 3 Personal Trainer i GB Boxing Tutor. Jestem w pełni ubezpieczony. Trening jest praktyczny i dopasowany do osoby na sali.' },
    ],
    takeaways: ['60 minut.', 'Technika, tarcze, ruch i forma.', 'Od zera. Bez presji sparingu.', 'Termin po umówieniu.'],
    faqs: [
      { question: 'Czy trening 1 na 1 jest lepszy niż zajęcia?', answer: 'To dwie różne rzeczy. Tu dostajesz uwagę do siebie i elastyczny termin. Zajęcia pasują, jeśli chcesz grupowego rytmu.' },
      { question: 'Czy mogę napisać cel przed rezerwacją?', answer: 'Tak. Wyślij wiadomość na WhatsAppie: cel i kiedy możesz.' },
    ],
  },
  'boxing-technique-coaching': {
    category: 'Technika',
    title: 'Trening techniki boksu',
    description: 'Technika boksu 1 na 1 w Belvedere. Postawa, równowaga, ciosy, praca nóg i obrona.',
    h1: 'Trening techniki boksu Belvedere',
    standfirst: 'Prowadzę trening techniki w Belvedere Boxing Club, 66 Gilbert Rd, Belvedere DA17 5DA. Godzina idzie na postawę, równowagę, ciosy, pracę nóg i obronę. Po angielsku i po polsku. 60 minut: £50. Od zera pracujemy wolno i dokładnie. Jak już trenujesz, możemy iść mocniej. Chodzi o spokojny postęp. Cel startowy nie jest potrzebny. Dobry cios zaczyna się od stóp, bioder i gardy. Tarcze tłumaczę na bieżąco. Jeden trening nie naprawia wszystkiego.',
    sections: [
      { heading: 'Postawa i równowaga', body: 'Cios zaczyna się od stóp, bioder i gardy. Mamy czas na stabilną postawę. Ruch bez krzyżowania stóp i bez wyciągania się za daleko.' },
      { heading: 'Ćwiczenia, które mają powód', body: 'Tarcze i kombinacje mają sens, kiedy wiesz, czego uczą. Pokażę, jak prosty ustawia dystans, po co jest obrona i jak praca nóg spina resztę.' },
      { heading: 'Tempo pod Ciebie', body: 'Dla początkującego: spokojnie i dokładnie. Dla osoby z doświadczeniem: mocniej. Nie udajemy, że jedna godzina naprawia wszystko. Umów to u [trenera boksu w Belvedere](/boxing-coach-belvedere), także jeśli jedziesz na [trening w Bexley](/boxing-coach-bexley).' },
    ],
    takeaways: ['Postawa, garda, ciosy i praca nóg.', 'Uwaga 1 na 1 od razu.', 'Od zera i dla osób, które już trenują.', 'Cel startowy nie jest potrzebny.'],
    faqs: [
      { question: 'Czy mogę skupić się na jednej rzeczy, na przykład na pracy nóg?', answer: 'Tak. Napisz przed treningiem, nad czym chcesz pracować.' },
      { question: 'Czy muszę znać kombinacje?', answer: 'Nie. Podstawy idą krok po kroku.' },
    ],
  },
  'boxing-fitness-training': {
    category: 'Fitness bokserski',
    title: 'Trening fitnessu bokserskiego',
    description: 'Co jest w treningu fitnessu bokserskiego: technika, tarcze, praca nóg i kondycja. Prywatnie, w Belvedere.',
    h1: 'Co może być w treningu fitnessu bokserskiego',
    standfirst: 'Prowadzę fitness bokserski w Bexley, w Belvedere Boxing Club, 66 Gilbert Rd, Belvedere DA17 5DA. Łączymy ruch, umiejętność i kondycję. Po angielsku i po polsku. 60 minut: £50. W pracy mogą być rundy na tarczach na czas, proste kombinacje, praca nóg i kondycja z ciężarem ciała. Przerwy są po to, żeby ruch został użyteczny. Żaden pojedynczy trening nie jest przemianą. Technika nadaje kierunek. Wynik zależy też od snu, jedzenia i punktu startu. Liczy się regularność. Regeneracja zostaje w planie.',
    sections: [
      { heading: 'Umiejętność ma znaczenie', body: 'Fitness wciąga bardziej, kiedy uczysz się stać, ruszać i uderzać z kontrolą. Technika nie zwalnia treningu. Daje mu kierunek.' },
      { heading: 'Tarcze, rundy, regeneracja', body: 'Rundy na tarczach na czas, proste kombinacje, praca nóg, ciężar ciała. Przerwy trzymają jakość. Nie gonimy złego ruchu.' },
      { heading: 'Bez obietnic', body: 'Boks może wspierać formę jako część rytmu. Liczy się, jak często trenujesz, sen, jedzenie i punkt startu. Jednej godziny nie sprzedaję jako przemiany.' },
    ],
    takeaways: ['Umiejętność, nie przypadkowe ćwiczenia.', 'Tarcze i pracę nóg da się dopasować do startu od zera.', 'Regeneracja jest częścią treningu.', 'Regularność liczy się bardziej niż jedna ciężka godzina.'],
    faqs: [
      { question: 'Czy to mocno obciąża stawy?', answer: 'Da się ułożyć lżej i pod Twoje możliwości. Powiedz o kontuzjach albo obawach przed treningiem.' },
      { question: 'Czy potrzebuję własnego sprzętu?', answer: 'Zapytaj przed rezerwacją. Weź buty i wodę. Powiem, co jeszcze jest potrzebne.' },
    ],
  },
  'boxing-conditioning': {
    category: 'Fitness bokserski',
    title: 'Kondycja bokserska',
    description: 'Kondycja bokserska: ruch, rundy, regeneracja i regularność. Bez przesady.',
    h1: 'Kondycja bokserska: dość mocno i z regeneracją',
    standfirst: 'Prowadzę kondycję bokserską w Bexley, w Belvedere Boxing Club, 66 Gilbert Rd, Belvedere DA17 5DA. Po angielsku albo po polsku. 60 minut, 1 na 1: £50. Kondycja tutaj to powtarzanie dobrego ruchu przez rundy. Nie worek bez przerwy. Rundy mogą być na tarczach, w pracy nóg, z ciężarem ciała albo na worku. Odpoczynek dobieram do doświadczenia. Nowe osoby budują to stopniowo. Jak postawa się sypie, kiedy jesteś zmęczony, dokładanie intensywności nie zawsze jest następnym krokiem. Plan, który da się utrzymać, zostawia miejsce na regenerację. Najpierw jakość ruchu.',
    sections: [
      { heading: 'Najpierw jakość ruchu', body: 'Jak postawa się sypie ze zmęczenia, więcej intensywności nie jest odpowiedzią. Dobieram tempo, w którym trzymasz gardę, równowagę i oddech.' },
      { heading: 'Rundy dają układ', body: 'Rundy na czas robią trening czytelnym. Tarcze, praca nóg, ciężar ciała albo worek. Odpoczynek pod doświadczenie.' },
      { heading: 'Bez podejścia wszystko albo nic', body: 'Na starcie łatwo zrobić za dużo. Rośniemy stopniowo. Zostawiam miejsce na regenerację, żeby wrócić z energią.' },
    ],
    takeaways: ['Najpierw jakość ruchu, potem tempo.', 'Rundy na czas porządkują pracę.', 'Odpoczynek wspiera trening.', 'Postęp robimy stopniowo.'],
    faqs: [
      { question: 'Ile rund mam zrobić na start?', answer: 'Nie ma jednej liczby. Zaczynamy od ilości, którą da się utrzymać.' },
      { question: 'Czy kondycja może być częścią treningu boksu?', answer: 'Tak. Balans między techniką a kondycją dopasowuję do celu.' },
    ],
  },
  'boxing-padwork-training': {
    category: 'Technika',
    title: 'Trening na tarczach',
    description: 'Praca na tarczach 1 na 1 w Belvedere. Timing, ruch, kombinacje i forma.',
    h1: 'Tarcze bokserskie Belvedere',
    standfirst: 'Prowadzę pracę na tarczach w Belvedere Boxing Club, 66 Gilbert Rd, Belvedere DA17 5DA. Ustawiam cel, rytm i kombinacje. Po angielsku i po polsku. 60 minut: £50. Na start: czysty prosty, bezpieczna garda i proste raz-dwa. Tempo i liczba rund zależą od tego, jak się tego dnia ruszasz. Tarcze mogą być techniczne, pod formę albo i to, i to. Nie musisz mieć doświadczenia. Proste ćwiczenia wystarczą na pierwszy trening. I tak może być wymagająco, w Twoim tempie.',
    sections: [
      { heading: 'Tarcze to więcej niż trafianie', body: 'Dobra praca na tarczach uczy dystansu, timingu, równowagi i decyzji. Zmieniam cel, rytm i kombinację, żeby było widać, jak stopy i ręce pracują razem.' },
      { heading: 'Kombinacje z prostych ruchów', body: 'Nie potrzebujesz długiej listy. Czysty prosty, bezpieczna garda i proste raz-dwa dają lepszą bazę niż skomplikowane układy.' },
      { heading: 'Pod Twój cel', body: 'Technicznie, pod formę albo mieszane. Liczba rund i tempo mogą się zmienić w trakcie. Tarcze są częścią [treningu w Belvedere](/boxing-coach-belvedere) i treningu u [trenera boksu w Bexley](/boxing-coach-bexley).' },
    ],
    takeaways: ['Timing, dystans i kombinacje.', 'Od prostych ćwiczeń.', 'Pod formę albo pod technikę.', 'Uwaga 1 na 1 przez całą godzinę.'],
    faqs: [
      { question: 'Czy do tarcz potrzebuję doświadczenia?', answer: 'Nie. Wprowadzam je prostymi ćwiczeniami, nawet od zera.' },
      { question: 'Czy tarcze będą ciężkim treningiem?', answer: 'Mogą być wymagające. Tempo i liczba rund są dopasowane do Ciebie.' },
    ],
  },
  'boxing-for-confidence': {
    category: 'Dla początkujących',
    title: 'Boks a pewność siebie',
    description: 'Trening boksu we własnym tempie, 1 na 1, w Belvedere. Bez presji.',
    h1: 'Boks a pewność siebie: we własnym tempie',
    standfirst: 'Prowadzę trening boksu pod pewność siebie w Bexley, w Belvedere Boxing Club, 66 Gilbert Rd, Belvedere DA17 5DA. 1 na 1, po angielsku i po polsku. 60 minut: £50. Jest miejsce na pytania, przerwy i naukę bez grupy, która patrzy. Sparing nie jest wymagany. Trening boksu nie zastępuje pomocy medycznej ani wsparcia psychicznego. To uporządkowana godzina ruchu i umiejętności. Stabilna postawa albo czysty prosty to praktyczny znak postępu. Napisz, jeśli przed treningiem czujesz stres.',
    sections: [
      { heading: 'Mniej presji', body: 'Niektórzy omijają boks, bo nie chcą być obserwowani na zajęciach. 1 na 1 daje miejsce na pytania, przerwy i naukę bez porównywania się.' },
      { heading: 'Małe rzeczy się liczą', body: 'Stabilna postawa, czysty prosty albo runda z kontrolowanym oddechem. To są znaki postępu. Lepsze niż próba wyglądania na zaawansowanego pierwszego dnia.' },
      { heading: 'Uczciwy cel', body: 'To nie zastępuje pomocy medycznej ani wsparcia psychicznego. Może być sposobem, żeby się ruszać, nauczyć umiejętności i spędzić skupioną godzinę.' },
    ],
    takeaways: ['1 na 1, bez presji.', 'Uczysz się stopniowo. Sparing nie jest wymagany.', 'Powtarzalne umiejętności.', 'Powiedz przed treningiem, jak się z tym czujesz.'],
    faqs: [
      { question: 'Czy mogę zacząć, jeśli się stresuję?', answer: 'Tak. Napisz przed treningiem. Tempo i ćwiczenia wchodzą stopniowo.' },
      { question: 'Czy będę trenować z innymi?', answer: 'Nie. Standardowy trening jest 1 na 1.' },
    ],
  },
  'boxing-for-weight-loss': {
    category: 'Fitness bokserski',
    title: 'Boks a spalanie tłuszczu',
    description: 'Boks przy spalaniu tłuszczu. Regularny trening oparty na umiejętności może wspierać szerszy plan ruchu.',
    h1: 'Boks a spalanie tłuszczu',
    standfirst: `Boks przy spalaniu tłuszczu w Belvedere Boxing Club, 66 Gilbert Rd, Belvedere DA17 5DA to boks: tarcze, praca nóg i rundy.${gymTrainingVenueNotePl ? ` To nie jest trening siłowy na siłowni ani program spalania tłuszczu na siłowni. ${gymTrainingVenueNotePl}` : ''} Dopasowuję intensywność i uczę ruchu po angielsku albo po polsku. Jestem 3-krotnym mistrzem Londynu i aktywnym zawodnikiem. Trening 1 na 1, 60 minut: £50. Zmiana masy ciała zależy też od jedzenia, snu, zdrowia i aktywności poza treningiem. Żaden wynik spalania tłuszczu nie jest gwarantowany. Masz chorobę albo kontuzję? Skorzystaj z odpowiedniej porady specjalisty.`,
    sections: [
      { heading: 'Dlaczego forma przez boks', body: 'Tarcze, praca nóg i rundy dają różnorodność. Łatwiej utrzymać rytm niż trening, którego nie chcesz robić. Uczysz się umiejętności i się ruszasz.' },
      { heading: 'Co mogę zrobić', body: 'Dopasowuję intensywność, uczę bezpiecznego ruchu i układam trening wokół Twojej obecnej formy. Start ma być wymagający, ale realny.' },
      { heading: 'Szerzej niż jedna godzina', body: 'Masa ciała zależy od jedzenia, snu, zdrowia i ruchu poza treningiem. Choroba, kontuzja albo osobna porada żywieniowa: idź z tym do odpowiedniego specjalisty.' },
    ],
    takeaways: ['Umiejętność może sprawić, że forma jest ciekawsza.', 'Zaczynamy od intensywności, którą da się utrzymać.', 'Żaden wynik spalania tłuszczu nie jest gwarantowany.', 'Trening 1 na 1 może wspierać szerszy rytm.'],
    faqs: [
      { question: 'Czy boks może poprawić moją formę?', answer: 'Tak. To wymagający ruch. Dopasowuję go do Twojego poziomu.' },
      { question: 'Jak szybko schudnę?', answer: 'Nie ma pewnego terminu. Liczy się regularność i to, co dzieje się poza treningiem.' },
    ],
  },
  'first-boxing-session': {
    category: 'Dla początkujących',
    title: 'Twój pierwszy trening boksu',
    description: 'Co jest na pierwszym treningu boksu: rozgrzewka, postawa, ciosy, tarcze i co zabrać.',
    h1: 'Pierwszy trening boksu: czego się spodziewać',
    standfirst: 'Prowadzę pierwszy trening boksu w Belvedere Boxing Club, 66 Gilbert Rd, Belvedere DA17 5DA. Po angielsku albo po polsku. Standardowo 60 minut, £50. Powiedz cel i ewentualne kontuzje, zanim zaczniemy. Godzina na start może objąć postawę, gardę, kilka ciosów i prostą pracę nóg, potem tarcze albo kontrolowane rundy. Nie musisz najpierw brać pakietu. Weź wygodny strój, buty i wodę. O rękawice zapytaj, zanim przyjdziesz. Po treningu ma być wiadomo, do czego wrócić następnym razem.',
    sections: [
      { heading: 'Najpierw rozmowa', body: 'Powiedz, czego chcesz, i wspomnij o kontuzjach, obawach albo doświadczeniu. Ustawiam tempo pod to. Nie zakładam, że każdy potrzebuje tego samego.' },
      { heading: 'Mało podstaw, ale użytecznych', body: 'Postawa, garda, kilka ciosów, prosta praca nóg. Potem tarcze albo kontrolowane rundy, żeby włożyć to w ruch.' },
      { heading: 'Wiesz, co dalej', body: 'Po treningu ma być jasne, co robiliśmy, co wyszło i do czego wrócić. Nie musisz decydować o długim pakiecie przed pierwszym treningiem.' },
    ],
    takeaways: ['Najpierw powiedz, jaki masz cel.', 'Rozgrzewka, podstawy, kontrolowane ćwiczenia.', 'Wygodny strój i buty.', 'Woda. O rękawice zapytaj wcześniej.'],
    faqs: [
      { question: 'Ile trwa pierwszy trening?', answer: '60 minut. Tyle trwa standardowy trening 1 na 1.' },
      { question: 'Co włożyć?', answer: 'Wygodny strój treningowy i buty. Zabierz wodę.' },
    ],
  },
  'boxing-coaching-prices': {
    category: 'Poradnik praktyczny',
    title: 'Ceny treningu boksu',
    description:
      'Ceny w Bexley i Belvedere: £50 pojedynczy trening, 5 treningów £200, 10 treningów £380, 2 na 1 £70. Małe grupy (3+): od £90 za trening dla całej grupy.',
    h1: 'Ceny treningu personalnego z boksem w Bexley i Belvedere',
    standfirst: `Ceny podaję, zanim się umówisz. ${whereSessionsSentencePl} ${coachCredentialsPl} Trenuję po angielsku i po polsku. ${priceSummaryPl} Nie ma karnetu, do którego trzeba dołączyć. Umów trening na WhatsAppie.`,
    sections: [
      { heading: 'Pojedynczy trening: £50', body: 'Trening 1 na 1, 60 minut, £50. Poznajesz mnie i widzisz, czy format Ci pasuje. Szerszy opis: [trener personalny w Bexley](/).' },
      { heading: 'Pakiet 5 treningów: £200', body: '£200 (£40 za każdy), do wykorzystania w ciągu 6 tygodni. To £50 mniej niż pięć pojedynczych treningów po £50. Więcej: [pakiet pięciu treningów](/five-session-boxing-bundle).' },
      { heading: 'Pakiet 10 treningów: £380', body: '£380, do wykorzystania w ciągu 12 tygodni. To £120 mniej niż dziesięć pojedynczych treningów po £50.' },
      { heading: 'Trening 2 na 1: £70', body: '£70 za godzinę, dwie osoby razem. O uwadze 1 na 1: [trening boksu 1 na 1](/one-to-one-boxing-coaching).' },
      { heading: 'Małe grupy (3+): od £90 za trening dla całej grupy', body: 'Małe grupy (3+): od £90 za trening dla całej grupy. Prowadzę też treningi dla juniorów. Nie podaję przedziału wieku ani ceny. Napisz do mnie i zapytaj. Wybierasz między prywatną godziną a treningiem z innymi? Przeczytaj [trening prywatny a zajęcia](/private-boxing-vs-group-classes).' },
      { heading: 'Co jest w cenie', body: 'Trening 1 na 1 to 60 minut ze mną. Możesz zacząć od zera. Sparing nie jest wymagany. Po angielsku i po polsku. Termin na WhatsAppie. Czego się spodziewać: [pierwszy trening](/first-boxing-session).' },
      { heading: 'Jak umówić się na WhatsAppie', body: 'Napisz, który pakiet chcesz i kiedy możesz trenować. [Kontakt](/contact). Te same ceny u [trenera boksu w Bexley](/boxing-coach-bexley), u [trenera boksu w Belvedere](/boxing-coach-belvedere) i u [trenera personalnego w Erith](/personal-trainer-erith).' },
    ],
    takeaways: [
      '£50: trening 1 na 1, 60 minut.',
      '£200: pakiet 5 treningów, do wykorzystania w 6 tygodni.',
      '£380: pakiet 10 treningów, do wykorzystania w 12 tygodni.',
      '£70 za godzinę: 2 na 1. Małe grupy (3+): od £90 za trening dla całej grupy.',
    ],
    faqs: [
      { question: 'Czy jest opłata wpisowa?', answer: 'Nie. Opłata wpisowa nie jest podana. Trening umawiasz bezpośrednio.' },
      { question: 'Czy mogę zacząć od jednego treningu?', answer: 'Tak. Pojedynczy trening 1 na 1, 60 minut, kosztuje £50.' },
      { question: 'Ile kosztuje pakiet?', answer: '5 treningów: £200 (£40 za każdy), do wykorzystania w ciągu 6 tygodni. 10 treningów: £380, do wykorzystania w ciągu 12 tygodni.' },
      { question: 'Ile kosztuje trening 2 na 1?', answer: '£70 za godzinę.' },
      { question: 'Czy są małe grupy albo juniorzy?', answer: 'Tak. Małe grupy (3+): od £90 za trening dla całej grupy. Treningi dla juniorów też. Nie podaję przedziału wieku ani ceny. Napisz do mnie i zapytaj.' },
    ],
  },
}
