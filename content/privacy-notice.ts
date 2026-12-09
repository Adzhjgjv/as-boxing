import type { Locale } from '@/lib/i18n'

export type PrivacyNotice = {
  title: string
  crumb: string
  home: string
  updatedLabel: string
  updated: string
  intro: string
  controllerHeading: string
  controllerBody: string
  contactIntro: string
  collectHeading: string
  collect: string[]
  whyHeading: string
  why: string[]
  keepHeading: string
  keep: string[]
  processorsHeading: string
  processorsIntro: string
  processors: string[]
  processorsAfter: string
  cookiesHeading: string
  cookies: string[]
  rightsHeading: string
  rights: string[]
  complaintHeading: string
  complaintBody: string
  changesHeading: string
  changes: string
  metaDescription: string
}

const en: PrivacyNotice = {
  title: 'Privacy notice',
  crumb: 'Privacy',
  home: 'Home',
  updatedLabel: 'Last updated',
  updated: '9 December 2026',
  intro:
    'This notice explains how AS Boxing & Fitness uses personal information on www.asboxingfitness.com. It is written for UK GDPR and the Privacy and Electronic Communications Regulations (PECR).',
  controllerHeading: 'Who is responsible',
  controllerBody:
    'AS Boxing & Fitness is the controller. It is a sole trader personal training business. I decide why this information is used and how it is looked after.',
  contactIntro: 'You can email or call:',
  collectHeading: 'What the forms collect',
  collect: [
    'The short enquiry form collects your name, phone number and message.',
    'The form on the contact page also collects an email address. The phone number on that form is optional.',
    'If you message on WhatsApp or call, I receive what you send. WhatsApp and your phone network handle the transmission under their own terms.',
  ],
  whyHeading: 'Why I use it',
  why: [
    'I reply because you asked me to, and I use the details to arrange training. That is a step toward booking a session.',
    'I check for spam so the inbox, and you, stay protected.',
    'When cookieless analytics is switched on, Umami counts page views and WhatsApp button taps. It does not set a cookie.',
    'Google Ads tags run only if you accept them, and only when advertising measurement is switched on. They measure ads and, where those conversions are switched on, calls and form submissions.',
  ],
  keepHeading: 'How long I keep it',
  keep: [
    'I keep enquiry messages for up to 12 months, then delete them.',
    'I may keep a message for longer if I need it for a complaint or because the law says so.',
  ],
  processorsHeading: 'Who else processes it',
  processorsIntro: 'These providers handle information for me:',
  processors: [
    'Vercel hosts the website and may process technical data such as an IP address and the page requested.',
    'Resend sends the enquiry email to me.',
    'Umami provides cookieless analytics when it is switched on.',
    'Google Ads and gtag run only after you accept. Google may then store or read information on your device to measure ads.',
    'Cloudflare Turnstile checks the form only when it is switched on. It may process technical data, including an IP address, to tell a person from an automated sender.',
  ],
  processorsAfter:
    'These providers may process data outside the UK. I rely on the transfer protections UK law expects. I do not sell your information.',
  cookiesHeading: 'Cookies and similar storage',
  cookies: [
    'The site does not use advertising cookies unless you accept them.',
    'When the Google tag is switched on, a banner lets you accept or reject. The choice is stored in a first-party cookie named asb_consent and in local storage on this device. That storage is strictly necessary: it only remembers your choice. You can change it with Cookie settings in the footer.',
    'If you accept, Google tags may use cookies and similar storage to measure advertising. PECR requires consent for that. If you reject, those tags stay denied and are not used to build an advertising profile.',
    'Umami, when it is on, does not use a cookie.',
  ],
  rightsHeading: 'Your rights',
  rights: [
    'You can ask for a copy of your information, a correction, deletion, or a restriction on how it is used.',
    'You can object to use based on legitimate interests, and you can ask for portability where it applies.',
    'You can withdraw consent for Google tags at any time, with Cookie settings or by email. Withdrawal does not undo the period before you withdrew.',
    'To use these rights, email the address above. I may need to confirm it is you.',
  ],
  complaintHeading: 'Complaints',
  complaintBody:
    'You can complain to the Information Commissioner’s Office (ICO), the UK regulator.',
  changesHeading: 'Changes',
  changes: 'I will update this page if the way I use information changes. The date at the top is the latest version.',
  metaDescription: 'How AS Boxing & Fitness handles enquiries, cookies and advertising tags under UK GDPR and PECR.',
}

const pl: PrivacyNotice = {
  title: 'Informacja o prywatności',
  crumb: 'Prywatność',
  home: 'Strona główna',
  updatedLabel: 'Ostatnia aktualizacja',
  updated: '9 grudnia 2026',
  intro:
    'Ta strona opisuje, jak AS Boxing & Fitness używa danych osobowych na www.asboxingfitness.com. Chodzi o brytyjskie UK GDPR i przepisy PECR o prywatności i łączności elektronicznej.',
  controllerHeading: 'Kto odpowiada za dane',
  controllerBody:
    'Administratorem jest AS Boxing & Fitness. To jednoosobowa działalność: trening personalny. Ja decyduję, po co te dane są używane i jak o nie dbam.',
  contactIntro: 'Możesz napisać albo zadzwonić:',
  collectHeading: 'Co zbiera formularz',
  collect: [
    'Krótki formularz zbiera imię, telefon i wiadomość.',
    'Formularz na stronie kontaktu zbiera też adres e-mail. Telefon jest tam dodatkiem, nie obowiązkiem.',
    'Jeśli napiszesz na WhatsAppie albo zadzwonisz, dostaję to, co wyślesz. WhatsApp i sieć telefoniczna mają własne zasady.',
  ],
  whyHeading: 'Po co',
  why: [
    'Odpisuję, bo prosisz o kontakt, i umawiam trening. To krok w stronę rezerwacji.',
    'Sprawdzam spam, żeby chronić skrzynkę i Ciebie.',
    'Gdy analityka bez ciasteczek jest włączona, Umami liczy odsłony stron i kliknięcia w WhatsApp. Nie ustawia ciasteczka.',
    'Tagi Google Ads działają tylko wtedy, gdy je zaakceptujesz i gdy pomiar reklam jest włączony. Mierzą reklamy, a przy włączonych konwersjach także połączenia i wysłane formularze.',
  ],
  keepHeading: 'Jak długo',
  keep: [
    'Wiadomości z formularza trzymam do 12 miesięcy, a potem je usuwam.',
    'Mogę trzymać wiadomość dłużej, gdy jest skarga albo taki obowiązek wynika z prawa.',
  ],
  processorsHeading: 'Kto jeszcze przetwarza dane',
  processorsIntro: 'Z tych usług korzystam:',
  processors: [
    'Vercel hostuje stronę i może widzieć dane techniczne, takie jak adres IP i to, którą stronę otwierasz.',
    'Resend wysyła do mnie e-mail z zapytaniem.',
    'Umami prowadzi analitykę bez ciasteczek, gdy jest włączona.',
    'Google Ads i gtag działają tylko po Twojej zgodzie. Google może wtedy zapisać albo odczytać informacje na urządzeniu, żeby zmierzyć reklamy.',
    'Cloudflare Turnstile sprawdza formularz tylko wtedy, gdy jest włączony. Może przetwarzać dane techniczne, w tym adres IP, żeby odróżnić człowieka od automatu.',
  ],
  processorsAfter:
    'Ci dostawcy mogą przetwarzać dane poza Wielką Brytanią. Polegam na zabezpieczeniach transferu, których wymaga brytyjskie prawo. Nie sprzedaję Twoich danych.',
  cookiesHeading: 'Ciasteczka i podobne zapisy',
  cookies: [
    'Strona nie używa ciasteczek reklamowych, dopóki ich nie zaakceptujesz.',
    'Gdy tag Google jest włączony, baner daje wybór: akceptujesz albo odrzucasz. Wybór zostaje w ciasteczku pierwszej strony o nazwie asb_consent i w pamięci lokalnej tej przeglądarki. Ten zapis jest niezbędny: pamięta tylko Twoją decyzję. Zmienisz ją linkiem Ustawienia ciasteczek w stopce.',
    'Po akceptacji tagi Google mogą używać ciasteczek i podobnych zapisów do mierzenia reklam. Tego wymaga zgoda według PECR. Po odrzuceniu tagi zostają w stanie odmowy i nie budują profilu reklamowego.',
    'Umami, gdy jest włączone, nie używa ciasteczka.',
  ],
  rightsHeading: 'Twoje prawa',
  rights: [
    'Możesz prosić o kopię danych, poprawienie, usunięcie albo ograniczenie przetwarzania.',
    'Możesz się sprzeciwić wobec przetwarzania opartego na uzasadnionym interesie i prosić o przeniesienie danych, gdy to dotyczy.',
    'Zgodę na tagi Google wycofasz w każdej chwili: linkiem w stopce albo e-mailem. Wycofanie nie cofa tego, co stało się wcześniej.',
    'Żeby skorzystać z tych praw, napisz na adres e-mail podany wyżej. Mogę poprosić o potwierdzenie, że to Ty.',
  ],
  complaintHeading: 'Skarga',
  complaintBody: 'Skargę możesz złożyć do Information Commissioner’s Office (ICO), brytyjskiego organu nadzorczego.',
  changesHeading: 'Zmiany',
  changes: 'Zaktualizuję tę stronę, gdy zmieni się sposób używania danych. Data u góry to aktualna wersja.',
  metaDescription: 'Jak AS Boxing & Fitness przetwarza zapytania, ciasteczka i tagi reklamowe według UK GDPR i PECR.',
}

export function getPrivacyNotice(locale: Locale): PrivacyNotice {
  return locale === 'pl' ? pl : en
}
