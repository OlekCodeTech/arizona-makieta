// Wszystkie treści w jednym miejscu – później 1:1 do pól ACF / Customizera w WordPress.
export const BASE = import.meta.env.BASE_URL
export const img = (n) => `${BASE}img/${n}.jpg`

export const BOOKSY = {
  wielun: 'https://booksy.com/pl-pl/113208_arizona-barber-shop-klinika-urody-beauty-vision_salon-kosmetyczny_25323_wielun',
  praszka: 'https://booksy.com/pl-pl/273544_arizona-barber-shop-praszka_barber-shop_13524_praszka',
}
// Oceny z Booksy (stan na 12.2026)
export const BOOKSY_RATING = { wielun: { score: '5.0', count: 3652 }, praszka: { score: '5.0', count: 369 } }

export const STATS = [
  { n: '15', l: 'barberów' },
  { n: '2', l: 'lokalizacje' },
  { n: '5.0', l: 'ocena na Booksy' },
  { n: '600', l: 'm² w Wieluniu' },
]

export const SITE = {
  name: 'Arizona Barber Shop',
  url: 'https://arizonabarbershop.pl',
  email: 'arizonabarberwielun@gmail.com',
  phone: '+48 784 788 044',
  company: 'Your Progress sp. z o.o.',
  instagram: 'https://www.instagram.com/arizonabarbershop/',
  facebook: 'https://www.facebook.com/ArizonaBarberShopWielun',
  tiktok: 'https://www.tiktok.com/@arizona.barber.bar',
  claim: 'Jeden z największych barbershopów w Polsce',
}

export const nav = [
  { label: 'O Arizonie', href: '/o-arizonie' },
  { label: 'Usługi', href: '/uslugi' },
  { label: 'Szkolenia', href: '/szkolenia-barberskie', hot: true },
  { label: 'Beauty Business', href: '/beauty-business' },
  { label: 'Bar', href: '/arizona-bar' },
  { label: 'Galeria', href: '/galeria' },
  { label: 'Sklep', href: '/sklep' },
  { label: 'Kontakt', href: '/kontakt' },
]

// Cennik z Booksy (Wieluń / Praszka, stan 12.2026). „od” = cena u barbera, wyższa u Alana.
export const services = [
  { group: 'Strzyżenie', items: [
    { name: 'Strzyżenie męskie', time: '30 min', price: '50–60 zł', text: 'Konsultacja, cięcie dopasowane do kształtu twarzy, mycie i stylizacja. Klasyka albo fade.' },
    { name: 'Strzyżenie męskie long trim', time: '1 h', price: '100 zł', text: 'Dla dłuższych włosów – kształt, lekkość i naturalny, zadbany look.' },
    { name: 'Strzyżenie niestandardowe', time: '45 min', price: '70 zł', text: 'Wzory, nietypowe formy i fryzury wymagające więcej czasu.' },
    { name: 'Strzyżenie Junior (6–10 lat)', time: '30 min', price: '50 zł', text: 'Dla młodych gentlemanów – spokojnie, przyjaźnie i bez stresu.' },
    { name: 'Broda', time: '30 min', price: '50–60 zł', text: 'Modelowanie konturu, trymer, brzytwa i pielęgnacja zarostu.' },
  ]},
  { group: 'Pakiety', items: [
    { name: 'Arizona Combo Premium', time: '90 min', price: '180 zł', featured: true, lead: 'Więcej niż strzyżenie. Kompleksowy rytuał męskiej pielęgnacji.',
      text: 'Precyzyjne strzyżenie włosów, stylizacja brody i profesjonalna pielęgnacja twarzy: oczyszczanie skóry, delikatny peeling, wapozon, gorący ręcznik i maska pielęgnacyjna – dla uczucia świeżości, nawilżenia i odprężenia. 90 minut poświęconych Twojemu wyglądowi, regeneracji i komfortowi. Do wizyty możesz dodatkowo zamówić drinka z naszego baru.' },
    { name: 'Combo (włosy + broda)', time: '1 h', price: '100–110 zł', text: 'Pełne odświeżenie w jednej wizycie.' },
    { name: 'Combo + farba (włosy / broda)', time: '1 h 15 min', price: '130–140 zł', text: 'Włosy, broda i cover siwizny.' },
    { name: 'Combo + usuwanie owłosienia z uszu i nosa', time: '1 h 30 min', price: '125 zł', text: 'Komplet z wykończeniem detali.' },
  ]},
  { group: 'Inne usługi', items: [
    { name: 'Modelowanie fryzury', time: '15–30 min', price: '30–40 zł', text: 'Stylizacja na wyjście, sesję lub ważne wydarzenie.' },
    { name: 'Farba / cover włosy', time: '30 min', price: '50 zł', text: 'Naturalne odsiwianie bez efektu „farbowanych” włosów.' },
    { name: 'Farba / cover broda', time: '30 min', price: '50 zł', text: 'Wyrównanie koloru i maskowanie siwych pasm.' },
    { name: 'Usuwanie owłosienia z uszu i nosa', time: '15–30 min', price: '20–25 zł', text: 'Szybko i higienicznie.' },
    { name: 'Regulacja brwi męska', time: '15 min', price: '50 zł', text: 'Wieluń.' },
    { name: 'Manicure męski', time: '45 min', price: '90 zł', text: 'Wieluń.' },
    { name: 'Strzyżenie / combo w niedzielę', time: '30 min / 1 h', price: '80 / 150 zł', text: 'Wieluń – wizyty niedzielne.' },
  ]},
  { group: 'Zabiegi na skórę głowy', items: [
    { name: 'Konsultacja trychologiczna', price: '250 zł', text: 'Wywiad, badanie skóry głowy i włosów, diagnoza przyczyny wypadania i plan terapii. Rezerwacja przez Booksy.' },
    { name: 'Derma Active Treatment', time: '1 h', price: '350 zł', text: 'Mezoterapia bezigłowa wzmacniająca skórę głowy i cebulki.' },
    { name: 'Mezoterapia mikroigłowa', time: '1 h', price: '320 zł', text: 'Pobudzenie wzrostu i wzmocnienie włosów.' },
    { name: 'Mezoterapia igłowa', time: '1 h', price: '600 zł', text: 'Terapia peptydowa przeciw wypadaniu włosów.' },
    { name: 'Laser tulowy skóry głowy', time: '45 min', price: '900 zł', text: 'Pobudzenie mieszków, poprawa mikrokrążenia, wsparcie terapii łysienia.' },
  ]},
]

export const heroSlides = [
  { src: img('DSC07310-2'), pos: '50% 35%' },
  { src: img('DSC03749'), pos: '50% 30%' },
  { src: img('DSC07275'), pos: '50% 25%' },
]

export const tiles = [
  { icon: 'calendar', title: 'Umów wizytę', text: 'Strzyżenie, broda, pielęgnacja.', img: img('DSC07663'), href: BOOKSY.wielun },
  { icon: 'cap', title: 'Arizona Academy', text: 'Szkolenia barberskie 1:1 i w duecie.', img: img('DSC03703'), href: '/szkolenia-barberskie' },
  { icon: 'team', title: 'Zostań barberem', text: 'Dołącz do naszego zespołu.', img: img('DSC03776'), href: '/zostan-barberem' },
  { icon: 'chart', title: 'Beauty Business', text: 'Audyt, mentoring, rozwój salonu.', img: img('DSC03591'), href: '/beauty-business' },
]

export const experience = [
  { icon: 'burger', title: 'Smash Burger', text: 'Smash burgery ze 100% wołowiny – tuż obok wejścia.', img: img('DSC09688') },
  { icon: 'glass', title: 'Arizona Bar', text: 'Autorskie drinki, piwo, kawa. Pt–Sob 18:00–23:00.', img: img('DSC09525') },
  { icon: 'game', title: 'Rozrywka', text: 'Dart, FIFA, beer pong i imprezy z DJ-ami.', img: img('DSC07138') },
  { icon: 'people', title: 'Społeczność', text: 'Eventy, akcje charytatywne i Arizona Local.', img: img('DSC07157') },
]

export const values = [
  { icon: 'scissors', text: 'Profesjonalny barbering' },
  { icon: 'burger', text: 'Smash Burger + Bar' },
  { icon: 'cap', text: 'Szkolenia i rozwój' },
  { icon: 'people', text: 'Silna społeczność' },
  { icon: 'shield', text: 'Jakość i doświadczenie' },
]

// UWAGA: imiona i role do uzupełnienia przez Alana
// Imiona i zdjęcia dopasowane do profili Booksy (Wieluń + Praszka).
// Zdjęcia z sesji „OSOBY BOOKSY” (12.2026). Kosta – nadal awatar z Booksy.
export const team = [
  { name: 'Alan', gen: 'Alana', role: 'Założyciel · Barber', img: `${BASE}img/team/alan.jpg`, where: ['Wieluń', 'Praszka'] },
  { name: 'Łukasz', gen: 'Łukasza', role: 'Barber', img: `${BASE}img/team/lukasz.jpg`, where: ['Wieluń'] },
  { name: 'Dawid', gen: 'Dawida', role: 'Barber', img: `${BASE}img/team/dawid.jpg`, where: ['Wieluń'] },
  { name: 'Dawid K', gen: 'Dawida K.', role: 'Barber', img: `${BASE}img/team/dawid-k.jpg`, where: ['Wieluń', 'Praszka'] },
  { name: 'Franek', gen: 'Franka', role: 'Barber', img: `${BASE}img/team/franek.jpg`, where: ['Wieluń'] },
  { name: 'Kosta', gen: 'Kosty', role: 'Barber', img: `${BASE}img/team/kosta.jpg`, where: ['Praszka'], ig: 'https://www.instagram.com/ellinascutzz/' },
]

// Zespół Arizony / Kliniki Urody Beauty Vision – zdjęcia z sesji (role do potwierdzenia z Alanem)
// Barberki – wg Booksy Wieluń wykonują pełen zakres usług barberskich (strzyżenie, broda, combo). Zdjęcia z sesji.
const T = (f) => `${BASE}img/team/${f}.jpg`
export const barberki = [
  ['Aleksandra', 'Aleksandry', 'aleksandra'], ['Ania P', 'Ani', 'ania'], ['Dominika O', 'Dominiki', 'dominika'], ['Gosia', 'Gosi', 'gosia'],
  ['Jola', 'Joli', 'jola'], ['Justyna', 'Justyny', 'justyna'], ['Klaudia Ś', 'Klaudii Ś.', 'klaudia-s'], ['Milena', 'Mileny', 'milena'], ['Oliwia', 'Oliwii', 'oliwia'],
].map(([name, gen, f]) => ({ name, gen, role: 'Barberka', img: T(f), where: ['Wieluń'] }))

// Partner – Klinika Urody Beauty Vision (ten sam budynek). Na stronie tylko odnośnik, bez zespołu (decyzja Alana 16.12).
export const BEAUTY_VISION = { name: 'Klinika Urody Beauty Vision', instagram: 'https://www.instagram.com/klinikabeautyvision/', facebook: 'https://www.facebook.com/BeautyVisionWielun/' }

// Z PDF „Szkolenia barberskie” od Alana
export const trainings = [
  { tag: '1 dzień · 1:1', title: 'Szkolenie indywidualne', price: '1 500 zł', text: 'Jedna technika lub zagadnienie, pełna uwaga trenera i korekta błędów na bieżąco.' },
  { tag: '1 dzień · maks. 2 os.', title: 'Szkolenie grupowe', price: '1 300 zł', unit: '/ os.', text: 'Kameralnie: broda, fade lub pigmentacja. Do wdrożenia od razu po szkoleniu.' },
  { tag: '2 dni · 1:1', title: 'Szkolenie indywidualne', price: '2 900 zł', text: 'Strzyżenia, nożyczki, broda, konsultacja, ergonomia i tempo pracy.', featured: true },
  { tag: '2 dni · maks. 2 os.', title: 'Szkolenie grupowe', price: '2 500 zł', unit: '/ os.', text: 'Szerszy zakres technik i czas na utrwalenie nawyków w praktyce.' },
]

export const business = [
  { title: 'Konsultacja online', price: '500 zł', img: img('DSC03600'), text: 'Sesja 1:1: zespół, wynagrodzenia, cennik, rentowność, marketing.' },
  { title: 'Audyt Twojego biznesu', price: '2 500 zł', img: img('DSC03634'), text: 'Gdzie tracisz czas, klientów lub marżę. Jasny obraz i plan zmian.' },
  { title: 'Audyt + szkolenie', price: '1 000 zł', old: '2 500 zł', img: img('DSC03687'), text: 'Audyt w preferencyjnej cenie przy szkoleniu stacjonarnym.' },
  { title: 'Szkolenie w Twoim salonie', price: '3 000 zł', unit: '/ dzień', img: img('DSC03582'), text: 'Praca z Tobą i zespołem, w Twoim barbershopie.' },
  { title: 'Szkolenie online dla zespołu', price: '1 500 zł', img: img('DSC03624'), text: 'Program budowany na podstawie ankiety diagnostycznej.' },
  { title: 'Fotel mentora', price: '500 zł', unit: '/ ok. 2 h', img: img('DSC03611'), text: 'Usługa barberska + konsultacja biznesowa przy jednym fotelu.' },
  { title: 'Mentoring 1:1 dla właściciela', price: '12 000 zł', unit: '/ mies.', img: img('DSC03591'), text: 'Stałe partnerstwo doradcze dla liderów, którzy skalują firmę.', wide: true },
]

// Kosmetyki – asortyment i ceny PRZYKŁADOWE (sklep rusza w styczniu). W WP: produkty WooCommerce.
// Przełącznik: kosmetyki w sklepie od stycznia (po Nowym Roku) – zmień na true.
export const COSMETICS_LIVE = false
export const products = [
  { id: 'reuzel-daily-shampoo-350', brand: 'Reuzel', name: 'Reuzel Daily Shampoo', meta: '350 ml', price: 79, cat: 'Kosmetyki', ship: true },
  { id: 'reuzel-clean-shampoo-350', brand: 'Reuzel', name: 'Reuzel szampon oczyszczający', meta: '350 ml', price: 79, cat: 'Kosmetyki', ship: true },
  { id: 'reuzel-grooming-tonic-350', brand: 'Reuzel', name: 'Reuzel Grooming Tonic', meta: '350 ml', price: 89, cat: 'Kosmetyki', ship: true },
  { id: 'reuzel-blue-pomade-113', brand: 'Reuzel', name: 'Reuzel Blue Pomade', meta: '113 g', price: 75, cat: 'Kosmetyki', ship: true },
  { id: 'reuzel-matte-clay-95', brand: 'Reuzel', name: 'Reuzel Fiber / Matte Clay', meta: '95 g', price: 79, cat: 'Kosmetyki', ship: true },
  { id: 'arizona-beard-oil-30', brand: 'Arizona', name: 'Olejek do brody Arizona', meta: '30 ml', price: 59, cat: 'Kosmetyki', ship: true },
]

export const SHIPPING = [
  { id: 'odbior-wielun', label: 'Odbiór osobisty – Wieluń', price: 0 },
  { id: 'odbior-praszka', label: 'Odbiór osobisty – Praszka', price: 0 },
  { id: 'inpost-paczkomat', label: 'InPost Paczkomat 24/7', price: 14.99 },
  { id: 'kurier', label: 'Kurier InPost', price: 17.99 },
]
export const FREE_SHIP = 200

// Vouchery – kwoty do potwierdzenia przez Alana (strzyżenie/combo wg cennika Booksy)
export const VOUCHERS = [
  { id: 'strzyzenie', name: 'Strzyżenie męskie', price: 60 },
  { id: 'combo', name: 'Combo włosy + broda', price: 110 },
  { id: 'kwota', name: 'Dowolna kwota', price: null, min: 50 },
]

export const social = [
  { img: img('DSC07157') },
  { img: img('DSC09688') },
  { img: img('DSC07556') },
  { img: img('DSC07282') },
]

export const posts = [
  { slug: 'jak-dobrac-fryzure-do-ksztaltu-twarzy', cat: 'Barbering', title: 'Jak dobrać fryzurę do kształtu twarzy?', text: 'Praktyczny poradnik barbera.', img: img('DSC03768') },
  { slug: 'pielegnacja-brody-krok-po-kroku', cat: 'Pielęgnacja', title: 'Codzienna pielęgnacja brody – krok po kroku', text: 'Sprawdzone nawyki i produkty.', img: img('DSC07023') },
  { slug: 'jak-prowadzic-dochodowy-salon-barberski', cat: 'Biznes', title: 'Jak prowadzić dochodowy salon barberski?', text: 'Wskaźniki, organizacja i rozwój firmy.', img: img('DSC03634') },
]

export const locations = [
  {
    city: 'Wieluń', slug: '/barber-wielun', address: 'ul. św. Barbary 46, 98-300 Wieluń', phone: '+48 784 788 044',
    hours: ['Pn–Pt 8:00–22:00', 'Sob 7:00–13:00'], img: img('DSC07275'), booksy: BOOKSY.wielun, rating: BOOKSY_RATING.wielun,
    street: 'ul. św. Barbary 46', zip: '98-300', note: 'Arizona Bar: ul. św. Barbary 46B, wejście od ul. Broniewskiego', region: 'powiat wieluński',
    near: ['Wieluń', 'Czarnożyły', 'Ostrówek', 'Konopnica', 'Mokrsko', 'Osjaków'],
    map: 'https://www.google.com/maps?q=Arizona+Barber+Shop+%C5%9Bw.+Barbary+46+Wielu%C5%84&output=embed',
    schemaHours: [
      { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '08:00', closes: '22:00' },
      { '@type': 'OpeningHoursSpecification', dayOfWeek: 'Saturday', opens: '07:00', closes: '13:00' },
    ],
  },
  {
    city: 'Praszka', slug: '/barber-praszka', address: 'Plac Grunwaldzki 27, 46-320 Praszka', phone: '+48 784 788 044',
    hours: ['Pn–Pt 8:00–22:00', 'Sob 7:00–13:00'], img: img('DSC03749'), booksy: BOOKSY.praszka, rating: BOOKSY_RATING.praszka,
    street: 'Plac Grunwaldzki 27', zip: '46-320', region: 'powiat oleski',
    near: ['Praszka', 'Gorzów Śląski', 'Rudniki', 'Pątnów', 'Wieruszów', 'Olesno'],
    map: 'https://www.google.com/maps?q=Arizona+Barber+Shop+Plac+Grunwaldzki+27+Praszka&output=embed',
    schemaHours: [
      { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '08:00', closes: '22:00' },
      { '@type': 'OpeningHoursSpecification', dayOfWeek: 'Saturday', opens: '07:00', closes: '13:00' },
    ],
  },
]

// Menu baru – w WP: osobna strona /arizona-bar/menu/ edytowana w panelu (ACF repeater) + kod QR do druku.
// MENU PRZYKŁADOWE – podmienimy na menu Arizony (zdjęcie od Alana).
export const barMenu = [
  { cat: 'Drinki autorskie', items: [
    { name: 'Cactus Jack', desc: 'Tequila, limonka, agawa, nuta jalapeño', price: 'xx zł' },
    { name: 'Arizona Sunset', desc: 'Rum, marakuja, pomarańcza, grenadyna', price: 'xx zł' },
    { name: 'Route 66 Old Fashioned', desc: 'Bourbon, syrop klonowy, angostura', price: 'xx zł' },
  ] },
  { cat: 'Piwo i whisky', items: [
    { name: 'Piwo z beczki', desc: '0,5 l', price: 'xx zł' },
    { name: 'Piwo rzemieślnicze', desc: 'Zapytaj o aktualną ofertę', price: 'xx zł' },
    { name: 'Whisky', desc: 'Wybór single malt i bourbonów – 40 ml', price: 'od xx zł' },
  ] },
  { cat: 'Smash burgery', items: [
    { name: 'Classic Smash', desc: '2× wołowina 100%, cheddar, cebula, pikle, sos Arizona', price: 'xx zł' },
    { name: 'Bacon Smash', desc: '2× wołowina 100%, bekon, cheddar, BBQ', price: 'xx zł' },
    { name: 'Frytki', desc: 'Z sosem do wyboru', price: 'xx zł' },
  ] },
  { cat: 'Bez alkoholu', items: [
    { name: 'Lemoniada domowa', desc: 'Cytryna · marakuja · arbuz', price: 'xx zł' },
    { name: 'Kawa', desc: 'Espresso · americano · cappuccino', price: 'od xx zł' },
    { name: 'Napoje', desc: 'Cola, woda, soki', price: 'xx zł' },
  ] },
]

export const BAR = {
  hours: 'Pt–Sob 18:00–23:00',
  address: 'ul. św. Barbary 46B, Wieluń (wejście od ul. Broniewskiego)',
  drinks: ['Cactus Jack', 'Arizona Sunset', 'Piwo z beczki', 'Kawa i lemoniady'],
}
// Kalendarz imprez 2027 – z briefu Alana „Arizona Events 2027” (sezon 24.04–27.11.2027).
// type: SE = Special Event (duża impreza), AS = Arizona Saturday, EX = Extra Opening (piątki / Dni Wielunia).
// publish: false – piątki EX czekają na decyzję właścicieli (w WP: szkic wpisu, włączany jednym kliknięciem).
// tba: termin do ogłoszenia (Dni Wielunia) – pokazujemy jako „termin wkrótce”.
export const EVENT_TYPES = {
  SE: { label: 'Duża impreza', hours: 'Godziny wkrótce' },
  AS: { label: 'Arizona Saturday', hours: 'Sobota 18:00–01:00' },
  EX: { label: 'Extra opening', hours: 'Piątek 17:00–00:00' },
}
export const EVENTS_SEASON = '24 kwietnia – 27 listopada 2027'
export const events = [
  { date: '2027-04-24', type: 'SE', title: 'Birthday Party', text: 'Pierwsze urodziny nowej Arizony. DJ, tort, specjalne menu, konkursy i lokalni partnerzy.' },
  { date: '2027-05-15', type: 'AS', title: 'Whisky & Blues Night', text: 'Tennessee, blues i amerykański rock. Drewno, bursztyn i winyle.' },
  { date: '2027-05-28', type: 'EX', title: 'Route 66 After Work', text: 'Piątek po Bożym Ciele – amerykański rock i luźne spotkania po pracy.', publish: false },
  { date: '2027-06-12', type: 'AS', title: 'All American Game Night', text: 'Wieczór w stylu amerykańskiego sports baru: dart, FIFA, planszówki i miniwyzwania – dla chętnych.' },
  { date: '2027-06', type: 'EX', title: 'Arizona City Weekend', text: 'Dni Wielunia: dodatkowa sobota i niedziela – bar, burgery, muzyka przed koncertami i po nich.', tba: true },
  { date: '2027-07-03', type: 'SE', title: 'American Dream – Route 66', text: 'Amerykański Dzień Niepodległości w klimacie Route 66: DJ, rock, burgery i klasyczna motoryzacja.' },
  { date: '2027-07-24', type: 'AS', title: 'Mexican Fiesta', text: 'Klimat południowego zachodu USA: latino, kolorowe dekoracje, nachosy i Tex-Mex.' },
  { date: '2027-08-07', type: 'AS', title: 'California Sunset', text: 'Luźny wieczór na zachodnim wybrzeżu: chillout, letnie menu, muzyka akustyczna.' },
  { date: '2027-08-13', type: 'EX', title: 'Friday the 13th', text: 'Piątek trzynastego w klimacie kultowych horrorów USA.', publish: false },
  { date: '2027-08-28', type: 'SE', title: 'Miami White Party', text: 'Zakończenie wakacji w klimacie Miami Beach: DJ, house i latino, fotostrefa. Białe stylizacje mile widziane.' },
  { date: '2027-09-25', type: 'AS', title: 'Back to the 90s & 00s', text: 'MTV i hity dwóch dekad – hip-hop, rock, pop i quiz muzyczny. Idealne wyjście ekipą przed Dniem Chłopaka.' },
  { date: '2027-10-02', type: 'AS', title: 'Wild West Night', text: 'Dziki Zachód i korzenie marki Arizona: country, rock, BBQ i specjalny burger.' },
  { date: '2027-10-23', type: 'SE', title: 'Arizona After Dark', text: 'Amerykańskie Halloween: DJ, mroczne dekoracje, tematyczne menu i konkurs na przebranie (dla chętnych).' },
  { date: '2027-11-06', type: 'AS', title: 'Hollywood Night', text: 'Amerykańskie kino i kultowe filmy: muzyka filmowa, quiz i fotostrefa.' },
  { date: '2027-11-12', type: 'EX', title: 'New York After Work', text: 'Miejski klimat Nowego Jorku: hip-hop, funk i luźny wieczór po pracy.', publish: false },
  { date: '2027-11-27', type: 'SE', title: 'Viva Las Vegas – The Final Party', text: 'Andrzejkowy finał sezonu: DJ, czerwony dywan, eleganckie stylizacje i fotostrefa.' },
]
