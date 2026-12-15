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
    { name: 'Combo Premium', time: '1 h 30 min', price: 'xx zł', featured: true, text: 'Włosy + broda w wersji premium: konsultacja, mycie i masaż skóry głowy, gorący ręcznik, brzytwa i stylizacja. Do tego drink w Arizona Bar.' },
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
  { name: 'Dawid', gen: 'Dawida', role: 'Barber', img: `${BASE}img/team/dawid.jpg`, where: ['Wieluń', 'Praszka'] },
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

// Klinika Urody Beauty Vision i reszta ekipy – role wg usług przypisanych na Booksy Wieluń.
// Awatary z Booksy (200 px) do podmiany na zdjęcia z sesji; bez zdjęcia = inicjały.
const B = (f) => `${BASE}img/team/b-${f}.jpg`
export const crewGroups = [
  { id: 'klinika', title: 'Lekarz i kosmetologia', text: 'Klinika Urody Beauty Vision – zabiegi na twarz i ciało, trychologia, lasery.', people: [
    { name: 'Dr Klaudia Kowalczyk', role: 'Lekarz', img: B('dr-klaudia') },
    { name: 'Paulina', role: 'Kosmetolog · trychologia', img: B('paulina') },
    { name: 'Magdalena', role: 'Zabiegi laserowe' },
  ] },
  { id: 'brwi', title: 'Brwi, rzęsy, makijaż', text: 'Stylizacja brwi i rzęs, makijaż, depilacja woskiem, opalanie natryskowe.', people: [
    { name: 'Małgorzata', role: 'Właścicielka · szkoleniowiec', img: B('malgorzata') },
    { name: 'Klaudia', role: 'Brwi · rzęsy · makijaż', img: B('klaudia') },
    { name: 'Martyna', role: 'Brwi · rzęsy · makijaż', img: B('martyna') },
    { name: 'Monika', role: 'Makijaż · brwi', img: B('monika') },
    { name: 'Paulina M', role: 'Rzęsy · brwi' },
  ] },
  { id: 'paznokcie', title: 'Stylizacja paznokci', text: 'Manicure, pedicure i stylizacja paznokci – także manicure męski.', people: [
    { name: 'Izabela', role: 'Stylistka paznokci', img: B('izabela') },
    { name: 'Natalia', role: 'Stylistka paznokci', img: B('natalia') },
    { name: 'Daria', role: 'Stylistka paznokci', img: B('daria') },
    { name: 'Daria K', role: 'Stylistka paznokci', img: B('daria-k') },
    { name: 'Dominika R', role: 'Stylistka paznokci', img: B('dominika-r') },
    { name: 'Marta', role: 'Stylistka paznokci', img: B('marta') },
    { name: 'Ania', role: 'Stylistka paznokci', img: B('ania') },
  ] },
  { id: 'fizjo', title: 'Fizjoterapia i masaż', text: 'Fizjoterapia, osteopatia, masaże i rytuały SPA.', people: [
    { name: 'Dariusz', role: 'Fizjoterapeuta', img: B('dariusz') },
    { name: 'Klaudia K', role: 'Fizjoterapeutka · masaż', img: B('klaudia-k') },
    { name: 'Dominika N', role: 'Masaż · rytuały SPA', img: B('dominika-n') },
  ] },
  { id: 'ekipa', title: 'Ekipa Arizony', text: 'Recepcja, bar i obsługa.', people: [
    { name: 'Klaudia M', role: 'Rola do potwierdzenia', img: T('klaudia-m') },
  ] },
]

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

// Arizona Bar – kalendarz wydarzeń (w WP: CPT „wydarzenie” / The Events Calendar).
// UWAGA: przykładowe wpisy do makiety – prawdziwy kalendarz 2027 od Alana.
export const BAR = {
  hours: 'Pt–Sob 18:00–23:00',
  address: 'ul. św. Barbary 46B, Wieluń (wejście od ul. Broniewskiego)',
  drinks: ['Cactus Jack', 'Arizona Sunset', 'Piwo z beczki', 'Kawa i lemoniady'],
}
export const events = [
  { date: '2027-01-16', title: 'Noc Route 66 – DJ set', cat: 'Impreza', text: 'Start sezonu 2027: DJ, drinki autorskie i smash burgery do późna.' },
  { date: '2027-02-13', title: 'Turniej FIFA', cat: 'Turniej', text: 'Zapisy drużyn 2v2 w barze. Nagrody dla najlepszych.' },
  { date: '2027-03-06', title: 'Wieczór whisky', cat: 'Degustacja', text: 'Degustacja kilku whisky z opowieścią o każdej butelce.' },
  { date: '2027-04-24', title: 'Urodziny nowej Arizony', cat: 'Impreza', text: 'Rok w nowym lokalu – świętujemy z klientami i ekipą.' },
  { date: '2027-05-22', title: 'Beer pong cup', cat: 'Turniej', text: 'Turniej beer ponga z nagrodami od Arizony.' },
  { date: '2027-06-12', title: 'Arizona Local – charytatywnie', cat: 'Społeczność', text: 'Strzyżenia i bar na rzecz lokalnej zbiórki.' },
]
