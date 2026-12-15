import { useEffect, useRef, useState } from 'react'
import { Link, useParams, Navigate, useSearchParams } from 'react-router-dom'
import Seo, { breadcrumbSchema, barberSchema, faqSchema, courseSchema, orgSchema } from '../components/Seo'
import { PageHero, SectionHead, Btn, Faq, CtaBand, LocationCards, Overline } from '../components/ui'
import { History, Team, Experience, TrainingCards, BusinessCards, ProductCards, VoucherCard, PostCard, ShopBanner, BookingBand, BooksyRating, TrainingProducts, shopTrainings, AcademyBand, TrichoBand, Crew } from '../components/blocks'
import Icon from '../Icon'
import { useCart, pln } from '../cart'
import { img, services, locations, trainings, posts, BOOKSY, SITE, BAR, events, VOUCHERS, COSMETICS_LIVE } from '../data'

const crumbs = (name, href) => [{ name, href }]

function VoucherPicker() {
  const { add } = useCart()
  const [sel, setSel] = useState('combo')
  const [amount, setAmount] = useState(150)
  const [to, setTo] = useState('')
  const v = VOUCHERS.find((x) => x.id === sel)
  const price = v.price ?? Math.max(v.min, Number(amount) || 0)
  const buy = () => add({
    id: `voucher-${sel}-${price}-${to.trim().toLowerCase()}`, cat: 'Voucher', img: img('voucher-card'),
    name: `Voucher: ${v.name}${v.price ? '' : ' ' + pln(price)}`, meta: to.trim() ? `Dla: ${to.trim()}` : 'E-voucher PDF', price,
  })
  return (
    <>
      <div className="vopts">
        {VOUCHERS.map((x) => (
          <label key={x.id} className={'vopt' + (sel === x.id ? ' is-on' : '')}>
            <input type="radio" name="v" checked={sel === x.id} onChange={() => setSel(x.id)} />
            <span>{x.name}</span>
            {x.price ? <strong>{pln(x.price)}</strong> : <strong>od {pln(x.min)}</strong>}
          </label>
        ))}
      </div>
      {!v.price && (
        <label className="vfield">Kwota vouchera (zł)
          <input type="number" min={v.min} step="10" value={amount} onChange={(e) => setAmount(e.target.value)} />
        </label>
      )}
      <label className="vfield">Dla kogo? <small>(opcjonalnie – imię na voucherze)</small>
        <input type="text" value={to} maxLength={40} onChange={(e) => setTo(e.target.value)} placeholder="np. Tomek" />
      </label>
      <ul className="checks">
        <li><Icon name="check" size={18} />Wersja elektroniczna PDF od razu na maila</li>
        <li><Icon name="check" size={18} />Ważny 6 miesięcy w Wieluniu i Praszce</li>
      </ul>
      <div className="btn-row">
        <button type="button" className="btn btn--gold" onClick={buy}>Dodaj do koszyka – {pln(price)}<Icon name="cart" size={18} /></button>
      </div>
    </>
  )
}

/* ---------------- O ARIZONIE ---------------- */
export function About() {
  const c = crumbs('O Arizonie', '/o-arizonie')
  return (
    <>
      <Seo title="O nas – Arizona Barber Shop Wieluń i Praszka"
        description="Poznaj Arizonę: barber shop, bar i smash burger w jednym miejscu. Zespół barberów z pasją, akademia szkoleń i społeczność ludzi stylu."
        schema={[orgSchema(), breadcrumbSchema(c)]} />
      <PageHero over="O Arizonie" title="Więcej niż barbershop." crumbs={c} img={img('DSC07282')}
        text="Barbering, bar, burger i społeczność. Arizona powstała z potrzeby stworzenia miejsca, do którego wraca się nie tylko po fryzurę." />
      <main id="main">
        <History more={false} />
        <section className="section">
          <div className="container split">
            <div className="split__img"><img src={img('DSC03576')} alt="Założyciel Arizona Barber Shop podczas pracy nad rozwojem marki" loading="lazy" /></div>
            <div>
              <Overline>Założyciel</Overline>
              <h2 className="h2">Alan – pomysłodawca Arizony.</h2>
              <p>„Na początku nie chodziło o biznes. Zaczęło się od tego, że po prostu podobał mi się klimat barber shopów.” Arizona od początku była czymś więcej niż nazwą – drogą i procesem. Pierwsze wieczory, kiedy chłopaki wpadali po pracy pograć w FIFĘ i pogadać, wyznaczyły kierunek: miejsce, do którego nie wpada się tylko po usługę.</p>
              <p>Dziś to jeden z największych barbershopów w Polsce: dwa salony, 15 barberów, 600 m² w Wieluniu, Arizona Bar, smash burgery i nowy lokal otwarty 24 kwietnia 2026 – razem z odświeżonym logo, „prostym, konkretnym, bez zbędnych dodatków”.</p>
              <div className="btn-row"><Btn to="/beauty-business">Beauty Business</Btn><Btn to="/szkolenia-barberskie" variant="outline">Szkolenia</Btn></div>
            </div>
          </div>
        </section>
        <div id="zespol"><Team title="Poznaj ekspertów." /></div>
        <Crew />
        <Experience />
        <LocationCards />
      </main>
    </>
  )
}

/* ---------------- USŁUGI / CENNIK ---------------- */
const serviceFaq = [
  { q: 'Jak umówić wizytę u barbera w Arizonie?', a: 'Najszybciej online przez Booksy – wybierasz salon (Wieluń lub Praszka), barbera, usługę i godzinę. Możesz też zadzwonić do salonu.' },
  { q: 'Ile trwa strzyżenie męskie?', a: 'Strzyżenie męskie trwa około 30 minut, combo włosy + broda około godziny.' },
  { q: 'Czy strzyżecie dzieci?', a: 'Tak – w ofercie mamy strzyżenie juniora dla chłopców.' },
  { q: 'Czy mogę kupić wizytę w prezencie?', a: 'Tak, w Arizonie kupisz voucher podarunkowy na dowolną kwotę lub konkretną usługę – online lub w salonie.' },
]
export function Services() {
  const c = crumbs('Usługi i cennik', '/uslugi')
  return (
    <>
      <Seo title="Cennik barbera – strzyżenie męskie i broda | Arizona Wieluń"
        description="Cennik usług Arizona Barber Shop: strzyżenie męskie, strzyżenie brody, combo, farba/cover, zabiegi na skórę głowy. Barber Wieluń i Praszka – rezerwacja Booksy."
        schema={[breadcrumbSchema(c), faqSchema(serviceFaq), {
          '@type': 'OfferCatalog', name: 'Usługi barberskie Arizona',
          itemListElement: services.flatMap((g) => g.items.map((s) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: s.name, description: s.text } }))),
        }]} />
      <PageHero over="Usługi i cennik" title="Strzyżenie, broda, pielęgnacja." crumbs={c} img={img('DSC07023')} pos="50% 30%"
        text="Klasyczny barbering i nowoczesne techniki. Każda wizyta zaczyna się od konsultacji – dobieramy fryzurę i brodę do Ciebie, nie do trendu.">
        <Btn href={BOOKSY.wielun} icon="calendar">Rezerwuj – Wieluń</Btn>
        <Btn href={BOOKSY.praszka} variant="outline" icon="calendar">Rezerwuj – Praszka</Btn>
      </PageHero>
      <main id="main">
        <section className="section">
          {(() => { const f = services.flatMap((g) => g.items).find((s) => s.featured); return f && (
            <div className="container"><div className="featsvc">
              <span className="featsvc__badge">Wyróżniona usługa</span>
              <div><h2 className="h2">{f.name}</h2><p className="lead">{f.text}</p></div>
              <div className="featsvc__side"><strong>{f.price}</strong><span><Icon name="clock" size={16} /> {f.time}</span><Btn href={BOOKSY.wielun} icon="calendar">Zarezerwuj</Btn></div>
            </div></div>) })()}
          <div className="container pricelist">
            {services.map((g) => (
              <div className="pricelist__group" key={g.group}>
                <h2 className="h3 gold">{g.group}</h2>
                <ul>
                  {g.items.map((s) => (
                    <li key={s.name} className={s.featured ? 'is-featured' : undefined}>
                      <div className="pricelist__row"><h3>{s.name}{s.featured && <span className="tag">Premium</span>}</h3><span className="pricelist__dots" /><strong>{s.price}</strong></div>
                      <p className="muted">{s.text} {s.time && <span className="pricelist__time"><Icon name="clock" size={14} /> {s.time}</span>}</p>
                    </li>
                  ))}
                </ul>
                {g.group === 'Zabiegi na skórę głowy' && <Link className="link" to="/odzyskaj-wlosy">Więcej o zabiegach na skórę głowy →</Link>}
              </div>
            ))}
          </div>
        </section>
        <TrichoBand />
        <CtaBand title="Podaruj wizytę w Arizonie." text="Voucher na strzyżenie, brodę albo pełne combo – idealny prezent." img={img('DSC09641')}>
          <Btn to="/vouchery">Kup voucher</Btn>
        </CtaBand>
        <BookingBand />
        <Faq items={serviceFaq} />
        <LocationCards />
      </main>
    </>
  )
}

/* ---------------- LOKALIZACJA (landing lokalny) ---------------- */
export function Location({ city }) {
  const l = locations.find((x) => x.city === city)
  const c = crumbs(`Barber ${l.city}`, l.slug)
  const faq = [
    { q: `Gdzie znajduje się barber Arizona w ${l.city === 'Wieluń' ? 'Wieluniu' : 'Praszce'}?`, a: `Salon mieści się pod adresem ${l.address}.` },
    { q: 'Jak zarezerwować wizytę?', a: 'Online przez Booksy 24/7 albo telefonicznie w godzinach otwarcia salonu.' },
    { q: 'Jakie usługi wykonujecie?', a: 'Strzyżenie męskie, strzyżenie brody i juniora, pakiety combo, farba/cover włosów i brody oraz modelowanie fryzury.' },
    { q: 'Skąd przyjeżdżają do Was klienci?', a: `Odwiedzają nas klienci z miejscowości: ${l.near.join(', ')} i całego regionu (${l.region}).` },
  ]
  const loc = l.city === 'Wieluń' ? 'Wieluniu' : 'Praszce'
  return (
    <>
      <Seo title={`Barber ${l.city} – Arizona Barber Shop | Strzyżenie męskie i broda`}
        description={`Barber ${l.city} – Arizona Barber Shop, ${l.street}. Strzyżenie męskie, broda i combo. Godziny otwarcia i rezerwacja online przez Booksy.`}
        image={l.img} schema={[barberSchema(l), breadcrumbSchema(c), faqSchema(faq)]} />
      <PageHero over={`Barber shop · ${l.city}`} title={`Barber ${l.city}.`} crumbs={c} img={l.img}
        text={`Arizona Barber Shop w ${loc} – profesjonalne strzyżenie męskie, broda i barberski klimat z barem i smash burgerem.`}>
        <Btn href={l.booksy} icon="calendar">Umów wizytę</Btn>
        {l.phone.startsWith('+') && <Btn href={`tel:${l.phone.replace(/\s/g, '')}`} variant="outline" icon="phone">{l.phone}</Btn>}
      </PageHero>
      <main id="main">
        <section className="section">
          <div className="container napgrid">
            <div className="nap">
              <h2 className="h3">Dane kontaktowe</h2>
              <p><Icon name="pin" size={20} /> {l.address}</p>
              <p><Icon name="phone" size={20} /> {l.phone}</p>
              {l.hours.map((h) => <p key={h}><Icon name="clock" size={20} /> {h}</p>)}
              <BooksyRating r={l.rating} />
              <Btn href={l.booksy} icon="calendar">Rezerwacja Booksy</Btn>
            </div>
            <iframe className="map" title={`Mapa – Arizona Barber Shop ${l.city}`} src={l.map} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
          </div>
        </section>
        <section className="section section--alt">
          <div className="container split">
            <div>
              <Overline>Twój barber w {loc}</Overline>
              <h2 className="h2">Strzyżenie męskie i broda w&nbsp;{loc}.</h2>
              <p>Szukasz dobrego barbera w {loc}? W Arizonie każda wizyta zaczyna się od konsultacji. Dobieramy fryzurę do kształtu twarzy, typu włosów i stylu życia, a brodę modelujemy brzytwą i wykańczamy gorącym ręcznikiem.</p>
              <p>Pracujemy na profesjonalnych kosmetykach, które możesz kupić w naszym sklepie. Po strzyżeniu zostań na kawę, drinka albo smash burgera – Arizona to miejsce, w którym zostajesz dłużej.</p>
              <ul className="checks">
                <li><Icon name="check" size={18} />Fade, klasyczne cięcia nożyczkami, crop, pompadour</li>
                <li><Icon name="check" size={18} />Strzyżenie i modelowanie brody brzytwą</li>
                <li><Icon name="check" size={18} />Cover siwizny włosów i brody</li>
                <li><Icon name="check" size={18} />Rezerwacja online 24/7</li>
              </ul>
              <Btn to="/uslugi">Zobacz pełny cennik</Btn>
            </div>
            <div className="split__img"><img src={img(l.city === 'Wieluń' ? 'DSC07663' : 'DSC03784')} alt={`Barber podczas strzyżenia męskiego – Arizona ${l.city}`} loading="lazy" /></div>
          </div>
        </section>
        <Team title={`Barberzy w ${loc}.`} city={l.city} />
        <BookingBand first={l.city} />
        <Faq items={faq} title={`Barber ${l.city} – FAQ`} />
        <LocationCards />
      </main>
    </>
  )
}

/* ---------------- SZKOLENIA ---------------- */
const trainFaq = [
  { q: 'Dla kogo są szkolenia barberskie w Arizonie?', a: 'Dla barberów na każdym poziomie, którzy chcą podnieść jakość konkretnych usług – fade, broda, pigmentacja, praca nożyczkami – oraz tempo i standard obsługi.' },
  { q: 'Ile osób jest na szkoleniu?', a: 'Szkolenia prowadzimy indywidualnie (1:1) lub w maksymalnie dwuosobowych grupach, żeby trener miał czas na korektę każdego ruchu.' },
  { q: 'Czy szkolenie jest dopasowane do mojego poziomu?', a: 'Tak. Program ustalamy przed szkoleniem, zgodnie z Twoim doświadczeniem i celami.' },
  { q: 'Gdzie odbywają się szkolenia?', a: 'Stacjonarnie w Arizona Barber Shop. Szkolenia dla zespołów realizujemy też w Twoim salonie lub online.' },
]
export function Trainings() {
  const c = crumbs('Szkolenia barberskie', '/szkolenia-barberskie')
  return (
    <>
      <Seo title="Szkolenia barberskie – fade, broda, nożyczki | Arizona Academy"
        description="Szkolenia barberskie 1:1 i w duecie: fade, broda, pigmentacja, praca nożyczkami. 1 lub 2 dni praktyki z trenerem. Arizona Academy – Wieluń. Zapisz się."
        schema={[breadcrumbSchema(c), faqSchema(trainFaq), ...trainings.map(courseSchema)]} />
      <PageHero over="Arizona Academy" title="Szkolenia barberskie." crumbs={c} img={img('DSC03703')} pos="50% 60%"
        text="Kameralne szkolenia praktyczne: 1:1 lub maksymalnie 2 osoby. Pracujesz na modelach, a trener koryguje każdy ruch.">
        <Btn to="/kontakt?temat=Szkolenie barberskie">Zapisz się na szkolenie</Btn>
      </PageHero>
      <main id="main">
        <section className="section">
          <div className="container">
            <SectionHead over="Oferta" title="Wybierz format szkolenia." text="Jeden dzień na konkretną technikę albo dwa dni na szerszy zakres i utrwalenie nawyków." />
            <TrainingCards />
          </div>
        </section>
        <section className="section section--alt">
          <div className="container split">
            <div className="split__img"><img src={img('DSC03768')} alt="Trening techniki strzyżenia nożyczkami podczas szkolenia barberskiego" loading="lazy" /></div>
            <div>
              <Overline>Czego się nauczysz</Overline>
              <h2 className="h2">Powtarzalna jakość za fotelem.</h2>
              <ul className="checks">
                <li><Icon name="check" size={18} />Fade i przejścia – czysto, szybko, powtarzalnie</li>
                <li><Icon name="check" size={18} />Strzyżenie i modelowanie brody, praca brzytwą</li>
                <li><Icon name="check" size={18} />Pigmentacja i cover</li>
                <li><Icon name="check" size={18} />Praca nożyczkami i techniki klasyczne</li>
                <li><Icon name="check" size={18} />Konsultacja z klientem i sprzedaż usług</li>
                <li><Icon name="check" size={18} />Organizacja stanowiska, ergonomia i tempo pracy</li>
              </ul>
            </div>
          </div>
        </section>
        <AcademyBand />
        <CtaBand title="Prowadzisz salon?" text="Audyt, szkolenia dla zespołu i mentoring dla właścicieli." img={img('DSC03591')}>
          <Btn to="/beauty-business">Beauty Business</Btn>
        </CtaBand>
        <Faq items={trainFaq} title="Szkolenia barberskie – FAQ" />
      </main>
    </>
  )
}

/* ---------------- ZOSTAŃ BARBEREM ---------------- */
export function Join() {
  const c = crumbs('Zostań barberem', '/zostan-barberem')
  return (
    <>
      <Seo title="Praca barber Wieluń i Praszka – Zostań barberem w Arizonie"
        description="Szukamy barberów i osób, które chcą się przebranżowić. Praca w Arizona Barber Shop w Wieluniu i Praszce, szkolenia, rozwój i świetna ekipa. Aplikuj."
        schema={[breadcrumbSchema(c), {
          '@type': 'JobPosting', title: 'Barber / Barberka', datePosted: '2026-12-08', employmentType: ['FULL_TIME', 'CONTRACTOR'],
          hiringOrganization: { '@type': 'Organization', name: SITE.name, sameAs: SITE.url },
          jobLocation: locations.map((l) => ({ '@type': 'Place', address: { '@type': 'PostalAddress', streetAddress: l.street, addressLocality: l.city, postalCode: l.zip, addressCountry: 'PL' } })),
          description: 'Praca barbera w Arizona Barber Shop. Szkolenia, rozwój i stała baza klientów.',
        }]} />
      <PageHero over="Kariera" title="Zostań barberem." crumbs={c} img={img('DSC03776')} pos="50% 30%"
        text="Szukamy ludzi z pasją – doświadczonych barberów i tych, którzy dopiero chcą wejść do zawodu.">
        <Btn href="#aplikuj">Aplikuj teraz</Btn>
      </PageHero>
      <main id="main">
        <section className="section">
          <div className="container">
            <SectionHead over="Dlaczego Arizona" title="Co u nas zyskujesz." center />
            <div className="feat">
              {[
                ['people', 'Ekipa', 'Zespół, który się wspiera i razem tworzy klimat Arizony.'],
                ['cap', 'Rozwój', 'Dostęp do szkoleń Arizona Academy i mentoringu.'],
                ['calendar', 'Pełny grafik', 'Stała baza klientów i rezerwacje online.'],
                ['burger', 'Klimat', 'Bar, smash burger, wydarzenia – to nie jest zwykła praca.'],
              ].map(([i, t, d]) => <div className="feat__item" key={t}><Icon name={i} size={38} stroke={1.2} /><h3>{t}</h3><p>{d}</p></div>)}
            </div>
          </div>
        </section>
        <section className="section section--alt" id="aplikuj">
          <div className="container split">
            <div>
              <Overline>Aplikuj</Overline>
              <h2 className="h2">Opowiedz nam o sobie.</h2>
              <p>Wyślij zgłoszenie i link do portfolio (Instagram). Odezwiemy się w ciągu kilku dni.</p>
              <Team title="Dołączysz do nich." />
            </div>
            <ContactForm topics={['Praca – barber', 'Praca – początkujący / przebranżowienie', 'Praca – recepcja / bar']} withFile />
          </div>
        </section>
      </main>
    </>
  )
}

/* ---------------- BEAUTY BUSINESS ---------------- */
const bizFaq = [
  { q: 'Dla kogo jest oferta Beauty Business?', a: 'Dla właścicieli barbershopów i salonów beauty, którzy chcą uporządkować zespół, ceny, rentowność, marketing i sprzedaż.' },
  { q: 'Jak wygląda audyt biznesu?', a: 'Analizujemy ofertę, ceny, koszty, rentowność usług, organizację pracy, zespół i obsługę klienta. Dostajesz jasny obraz kondycji firmy i listę działań.' },
  { q: 'Czy mentoring jest dla każdego?', a: 'Przed rozpoczęciem mentoringu przeprowadzamy krótką kwalifikację, aby współpraca dawała realną wartość przy skali Twojego biznesu.' },
]
export function Business() {
  const c = crumbs('Beauty Business', '/beauty-business')
  return (
    <>
      <Seo title="Doradztwo dla barbershopów i salonów beauty – audyt, mentoring"
        description="Audyt barbershopu, szkolenia dla zespołu, konsultacje online i mentoring 1:1 dla właścicieli salonów beauty. Rentowność, zespół, cennik, marketing."
        schema={[breadcrumbSchema(c), faqSchema(bizFaq)]} />
      <PageHero over="Beauty Business" title="Rozwijaj salon, nie tylko fryzury." crumbs={c} img={img('DSC03582')} pos="50% 45%"
        text="Wiedza z prowadzenia dwóch barbershopów, akademii i marki Arizona – przełożona na Twój biznes.">
        <Btn to="/kontakt?temat=Beauty Business / mentoring">Umów konsultację</Btn>
      </PageHero>
      <main id="main">
        <section className="section">
          <div className="container">
            <SectionHead over="Oferta biznesowa i mentoring" title="Od diagnozy do wdrożenia." text="Zaczynamy od konkretnego problemu albo od pełnego audytu. Ty wybierasz tempo." />
            <BusinessCards />
          </div>
        </section>
        <section className="section section--alt">
          <div className="container split">
            <div className="split__img"><img src={img('DSC03687')} alt="Konsultacja biznesowa dla właściciela salonu beauty" loading="lazy" /></div>
            <div>
              <Overline>Z czym pracujemy</Overline>
              <h2 className="h2">Konkrety zamiast teorii.</h2>
              <ul className="checks">
                {['Zespół i system wynagrodzeń', 'Cennik i rentowność usług', 'Organizacja pracy i grafik', 'Marketing, marka i social media', 'Sprzedaż produktów i retencja klientów', 'Strategia rozwoju i kolejne lokalizacje'].map((x) => <li key={x}><Icon name="check" size={18} />{x}</li>)}
              </ul>
              <Btn to="/kontakt?temat=Beauty Business / mentoring">Porozmawiajmy</Btn>
            </div>
          </div>
        </section>
        <Faq items={bizFaq} title="Beauty Business – FAQ" />
      </main>
    </>
  )
}

/* ---------------- ODZYSKAJ WŁOSY ---------------- */
export function Hair() {
  const c = crumbs('Odzyskaj włosy', '/odzyskaj-wlosy')
  const faq = [
    { q: 'Na czym polega mezoterapia skóry głowy?', a: 'To seria zabiegów, w których substancje odżywcze trafiają bezpośrednio w skórę głowy, stymulując cebulki włosów.' },
    { q: 'Ile zabiegów potrzeba?', a: 'Zwykle zaleca się serię kilku zabiegów w odstępach kilku tygodni. Dokładny plan ustalamy podczas konsultacji.' },
  ]
  return (
    <>
      <Seo title="Trycholog Wieluń – konsultacja trychologiczna i mezoterapia"
        description="Konsultacja trychologiczna, badanie skóry głowy, mezoterapia i laser tulowy w Wieluniu. Skuteczne zabiegi na wypadanie i przerzedzanie włosów u mężczyzn."
        schema={[breadcrumbSchema(c), faqSchema(faq)]} />
      <PageHero over="Trychologia · zabiegi na skórę głowy" title="Odzyskaj włosy." crumbs={c} img={img('DSC07035')} pos="50% 40%"
        text="Konsultacja trychologiczna, badanie skóry głowy i terapia dobrana do Ciebie – dla mężczyzn, którzy chcą zatrzymać wypadanie i przerzedzanie włosów.">
        <Btn href={BOOKSY.wielun} icon="calendar">Umów konsultację</Btn>
      </PageHero>
      <main id="main">
        <section className="section">
          <div className="container split">
            <div>
              <Overline>Krok 1</Overline>
              <h2 className="h2">Konsultacja trychologiczna.</h2>
              <p>Każdą terapię zaczynamy od konsultacji: wywiad, badanie skóry głowy i włosów (trichoskopia), ocena przyczyny wypadania. Na tej podstawie dostajesz plan zabiegów i pielęgnacji domowej.</p>
              <ul className="checks">
                {['Badanie skóry głowy i cebulek', 'Diagnoza przyczyny wypadania włosów', 'Plan terapii i pielęgnacji domowej', 'Kontrola efektów w trakcie serii'].map((x) => <li key={x}><Icon name="check" size={18} />{x}</li>)}
              </ul>
              <Btn href={BOOKSY.wielun} icon="calendar">Umów konsultację – 250 zł (Booksy)</Btn>
            </div>
            <div className="split__img"><img src={img('DSC07035')} alt="Konsultacja trychologiczna – badanie skóry głowy" loading="lazy" /></div>
          </div>
        </section>
        <section className="section section--alt">
          <div className="container">
            <SectionHead over="Krok 2" title="Zabiegi na skórę głowy." />
            <div className="feat">
              {services.find((g) => g.group === 'Zabiegi na skórę głowy').items.map((s) => (
                <div className="feat__item" key={s.name}><Icon name="shield" size={38} stroke={1.2} /><h2 className="h3">{s.name}</h2><p>{s.text}</p><strong className="gold">{s.price}</strong></div>
              ))}
            </div>
            <p className="note">Zabiegi trychologiczne wykonuje Klinika Urody Beauty Vision (ten sam budynek, ul. św. Barbary 46) – rezerwacja przez Booksy Wieluń.</p>
          </div>
        </section>
        <Faq items={faq} />
      </main>
    </>
  )
}

/* ---------------- ARIZONA BAR ---------------- */
const MONTHS = ['Styczeń', 'Luty', 'Marzec', 'Kwiecień', 'Maj', 'Czerwiec', 'Lipiec', 'Sierpień', 'Wrzesień', 'Październik', 'Listopad', 'Grudzień']
export function Bar() {
  const c = crumbs('Arizona Bar', '/arizona-bar')
  const faq = [
    { q: 'Kiedy jest otwarty Arizona Bar?', a: `${BAR.hours}. W tygodniu kawa i napoje dla klientów barbershopu.` },
    { q: 'Gdzie jest wejście do baru?', a: BAR.address + '.' },
    { q: 'Czy można zarezerwować bar na imprezę?', a: 'Tak – napisz do nas przez formularz kontaktowy (temat: Arizona Bar / wydarzenie).' },
  ]
  const years = [...new Set(events.map((e) => e.date.slice(0, 4)))]
  return (
    <>
      <Seo title="Arizona Bar Wieluń – drinki, smash burger i wydarzenia"
        description="Arizona Bar w Wieluniu: autorskie drinki, smash burgery, turnieje FIFA, beer pong, DJ-e i wieczory whisky. Kalendarz wydarzeń 2027. Pt–Sob 18–23."
        schema={[breadcrumbSchema(c), faqSchema(faq), { '@type': 'BarOrPub', name: 'Arizona Bar', servesCuisine: 'Burgery', address: { '@type': 'PostalAddress', streetAddress: 'ul. św. Barbary 46B', addressLocality: 'Wieluń', postalCode: '98-300', addressCountry: 'PL' },
          openingHoursSpecification: [{ '@type': 'OpeningHoursSpecification', dayOfWeek: ['Friday', 'Saturday'], opens: '18:00', closes: '23:00' }] }]} />
      <PageHero over="Arizona Bar · Wieluń" title="Bar, burger, wydarzenia." crumbs={c} img={img('DSC09525')} pos="50% 50%"
        text="Po strzyżeniu zostań dłużej. Autorskie drinki, smash burgery ze 100% wołowiny, turnieje i imprezy z DJ-ami.">
        <Btn href="#kalendarz" icon="calendar">Kalendarz wydarzeń</Btn>
        <Btn to="/kontakt?temat=Arizona Bar / wydarzenie" variant="outline">Zarezerwuj bar</Btn>
      </PageHero>
      <main id="main">
        <section className="section">
          <div className="container split">
            <div>
              <Overline>Arizona Bar</Overline>
              <h2 className="h2">Miejsce, w którym zostajesz dłużej.</h2>
              <p>Bar powstał z wieczorów, kiedy chłopaki wpadali po pracy pograć w FIFĘ i pogadać. Dziś to osobna strefa z barem, smash burgerami i wydarzeniami dla całej społeczności Arizony.</p>
              <ul className="checks">
                <li><Icon name="clock" size={18} />{BAR.hours}</li>
                <li><Icon name="pin" size={18} />{BAR.address}</li>
                <li><Icon name="glass" size={18} />{BAR.drinks.join(' · ')}</li>
                <li><Icon name="burger" size={18} />Smash burgery ze 100% wołowiny</li>
              </ul>
            </div>
            <div className="split__img"><img src={img('DSC09688')} alt="Smash burger i drink w Arizona Bar Wieluń" loading="lazy" /></div>
          </div>
        </section>
        <section className="section section--alt" id="kalendarz" aria-labelledby="cal-h">
          <div className="container">
            <SectionHead over="Kalendarz wydarzeń" title={`Wydarzenia ${years.join(' / ')}.`} text="Turnieje, imprezy, degustacje i akcje Arizona Local. Kalendarz uzupełniamy na bieżąco – wpadaj albo obserwuj nas na Instagramie." />
            <h2 id="cal-h" className="sr-only">Kalendarz wydarzeń Arizona Bar</h2>
            <ol className="events">
              {events.map((e) => {
                const d = new Date(e.date)
                return (
                  <li className="event" key={e.date + e.title}>
                    <time dateTime={e.date} className="event__date"><b>{d.getDate()}</b><span>{MONTHS[d.getMonth()].slice(0, 3)} {d.getFullYear()}</span></time>
                    <div className="event__body"><span className="event__cat">{e.cat}</span><h3>{e.title}</h3><p className="muted">{e.text}</p></div>
                    <Btn to="/kontakt?temat=Arizona Bar / wydarzenie" variant="outline-gold">Zapytaj</Btn>
                  </li>
                )
              })}
            </ol>
            <p className="note">Makieta – przykładowe wydarzenia. W WordPress kalendarz z wtyczki (The Events Calendar), Alan dodaje wydarzenia 2027+ sam z panelu.</p>
          </div>
        </section>
        <Faq items={faq} title="Arizona Bar – FAQ" />
        <LocationCards />
      </main>
    </>
  )
}

/* ---------------- GALERIA ---------------- */
const gallery = ['DSC07310-2', 'DSC07663', 'DSC09525', 'DSC07282', 'DSC07555', 'DSC09688', 'DSC03749', 'DSC07021', 'DSC07556', 'DSC08715', 'DSC03784', 'DSC07138', 'DSC09641', 'DSC07541', 'DSC09607-2', 'DSC03721', 'DSC07581', 'DSC08736',
  'DSC03808', 'voucher-1', 'DSC07275', 'DSC03768', 'DSC09461', 'DSC03711', 'DSC07157', 'DSC03822', 'DSC07023', 'DSC03703', 'DSC01506', 'DSC03811']
export function Gallery() {
  const c = crumbs('Galeria', '/galeria')
  return (
    <>
      <Seo title="Galeria – wnętrze, fryzury i klimat | Arizona Barber Shop"
        description="Zobacz wnętrze Arizona Barber Shop, nasze strzyżenia, brody, bar, drinki i smash burgery. Galeria barbershopu w Wieluniu i Praszce."
        schema={[breadcrumbSchema(c)]} />
      <PageHero over="Galeria" title="Klimat Arizony." crumbs={c} img={img('DSC03749')} pos="50% 30%" />
      <main id="main" className="section">
        <div className="container masonry">
          {gallery.map((g) => <img key={g} src={img(g)} alt="Arizona Barber Shop – zdjęcie z galerii" loading="lazy" />)}
        </div>
      </main>
    </>
  )
}

/* ---------------- SKLEP ---------------- */
export function Shop() {
  const c = crumbs('Sklep', '/sklep')
  return (
    <>
      <Seo title="Sklep barberski – kosmetyki do włosów i brody | Arizona"
        description="Kosmetyki do włosów i brody, szampony, pomady oraz szkolenia barberskie i vouchery. Sklep internetowy Arizona Barber Shop."
        schema={[breadcrumbSchema(c), ...shopTrainings.map((t) => ({ '@type': 'Product', name: t.name, description: t.text, image: SITE.url + t.img, brand: { '@type': 'Brand', name: 'Arizona Academy' },
          offers: { '@type': 'Offer', priceCurrency: 'PLN', price: String(t.price), availability: 'https://schema.org/InStock', url: SITE.url + '/sklep/' } }))]} />
      <PageHero over="Sklep Arizona" title="Kosmetyki, szkolenia, vouchery." crumbs={c} img={img('DSC03721')} pos="50% 50%" text="Szkolenia barberskie, kosmetyki, których używamy na fotelu, i vouchery." />
      <main id="main" className="section">
        <div className="container shop">
          <aside className="shop__side">
            <h2 className="h3">Kategorie</h2>
            <ul>{[['Szkolenia', '#szkolenia'], [COSMETICS_LIVE ? 'Kosmetyki' : 'Kosmetyki (styczeń)', '#kosmetyki'], ['Vouchery', '#vouchery']].map(([x, h]) => <li key={x}>{h.startsWith('/') ? <Link to={h}>{x}</Link> : <a href={h}>{x}</a>}</li>)}</ul>
          </aside>
          <div>
            <div id="szkolenia" className="shop__group">
              <h2 className="h3">Szkolenia</h2>
              <p className="muted">Szkolenia barberskie 1:1 i w duecie oraz doradztwo dla właścicieli salonów. Po zakupie ustalamy termin. <Link to="/szkolenia-barberskie" className="gold">Program szkoleń →</Link></p>
            </div>
            <TrainingProducts />
            <div id="kosmetyki" className="shop__group">
              <h2 className="h3">Kosmetyki</h2>
            </div>
            {COSMETICS_LIVE ? (
              <>
                <p className="muted shop__lead">Szampony, pomady, olejki – te same, których używamy na fotelu. Wysyłka InPost albo odbiór w salonie.</p>
                <ProductCards />
              </>
            ) : (
              <div className="soon">
                <span className="soon__badge">Już w styczniu</span>
                <p className="h3">Kosmetyki Arizony wjeżdżają do sklepu po Nowym Roku.</p>
                <p className="muted">Szampony, pomady, olejki i akcesoria – te same, których używamy na fotelu. Do tego czasu kupisz je na miejscu w salonie.</p>
              </div>
            )}
            <div id="vouchery" className="shop__group">
              <h2 className="h3">Vouchery</h2>
              <p className="muted">Voucher na strzyżenie, combo albo dowolną kwotę – PDF na maila od razu po opłaceniu. <Link to="/vouchery" className="gold">Wybierz voucher →</Link></p>
            </div>
          </div>
        </div>
      </main>
    </>
  )
}

/* ---------------- VOUCHERY ---------------- */
export function Vouchers() {
  const c = crumbs('Vouchery', '/vouchery')
  return (
    <>
      <Seo title="Voucher do barbera – prezent dla mężczyzny | Arizona Barber Shop"
        description="Voucher podarunkowy do Arizona Barber Shop – strzyżenie, broda, combo lub dowolna kwota. Idealny prezent dla faceta. Wieluń i Praszka."
        schema={[breadcrumbSchema(c), { '@type': 'Product', name: 'Voucher podarunkowy Arizona Barber Shop', brand: SITE.name }]} />
      <PageHero over="Vouchery" title="Prezent, który trafia." crumbs={c} img={img('voucher-1')} pos="50% 55%" />
      <main id="main" className="section">
        <div className="container split">
          <VoucherCard />
          <div>
            <h2 className="h2">Wybierz voucher.</h2>
            <VoucherPicker />
            <p className="note">Kwoty i ważność – do potwierdzenia przez Arizonę.</p>
          </div>
        </div>
      </main>
    </>
  )
}

/* ---------------- STREFA WIEDZY ---------------- */
export function Blog() {
  const c = crumbs('Strefa wiedzy', '/strefa-wiedzy')
  return (
    <>
      <Seo title="Strefa wiedzy – porady barbera, pielęgnacja i biznes beauty"
        description="Blog Arizona Barber Shop: jak dobrać fryzurę, pielęgnacja brody, trendy w męskich fryzurach i prowadzenie salonu barberskiego."
        schema={[breadcrumbSchema(c), { '@type': 'Blog', name: 'Strefa wiedzy Arizona' }]} />
      <PageHero over="Strefa wiedzy" title="Wiedza, która rozwija." crumbs={c} img={img('DSC03634')} pos="50% 50%" />
      <main id="main" className="section">
        <div className="container">
          <div className="chips">{['Wszystko', 'Barbering', 'Pielęgnacja', 'Biznes', 'Trendy'].map((x, k) => <button key={x} className={'chip' + (k ? '' : ' is-on')}>{x}</button>)}</div>
          <div className="posts">{posts.map((p) => <PostCard p={p} key={p.slug} />)}</div>
        </div>
      </main>
    </>
  )
}

export function Post() {
  const { slug } = useParams()
  const p = posts.find((x) => x.slug === slug)
  if (!p) return <Navigate to="/strefa-wiedzy" replace />
  const c = [{ name: 'Strefa wiedzy', href: '/strefa-wiedzy' }, { name: p.title, href: `/strefa-wiedzy/${p.slug}` }]
  return (
    <>
      <Seo title={`${p.title} | Arizona Barber Shop`} description={`${p.text} Poradnik od barberów Arizona Barber Shop z Wielunia i Praszki.`} image={p.img}
        schema={[breadcrumbSchema(c), { '@type': 'BlogPosting', headline: p.title, image: SITE.url + p.img, datePublished: '2026-12-08', author: { '@type': 'Organization', name: SITE.name }, publisher: { '@id': SITE.url + '/#org' } }]} />
      <PageHero over={p.cat} title={p.title} crumbs={c} img={p.img} pos="50% 35%" />
      <main id="main" className="section">
        <article className="container container--narrow prose">
          <p className="lead">{p.text} Wpis przykładowy – w makiecie pokazuje szablon artykułu: spis treści, nagłówki H2/H3, zdjęcia, CTA i powiązane wpisy.</p>
          <nav className="toc"><strong>Spis treści</strong><ol><li><a href="#s1">Krok 1</a></li><li><a href="#s2">Krok 2</a></li><li><a href="#s3">Podsumowanie</a></li></ol></nav>
          <h2 id="s1">Krok 1 – konsultacja</h2>
          <p>Treść artykułu… Każdy wpis linkuje do odpowiedniej usługi lub szkolenia (linkowanie wewnętrzne) – np. <Link to="/uslugi">cennik usług</Link> lub <Link to="/barber-wielun">barber Wieluń</Link>.</p>
          <img src={p.img} alt={p.title} loading="lazy" />
          <h2 id="s2">Krok 2 – dobór techniki</h2>
          <p>Treść artykułu…</p>
          <h2 id="s3">Podsumowanie</h2>
          <p>Treść artykułu…</p>
          <div className="inline-cta"><p className="h3">Chcesz to zrobić u nas?</p><Btn href={BOOKSY.wielun} icon="calendar">Umów wizytę</Btn></div>
        </article>
        <div className="container"><h2 className="h3">Przeczytaj też</h2><div className="posts">{posts.filter((x) => x !== p).map((x) => <PostCard p={x} key={x.slug} />)}</div></div>
      </main>
    </>
  )
}

/* ---------------- KONTAKT ---------------- */
export function ContactForm({ topics, withFile }) {
  const [params] = useSearchParams()
  const pre = params.get('temat')
  const ref = useRef(null)
  const [sent, setSent] = useState(false)
  useEffect(() => { if (pre && ref.current) setTimeout(() => ref.current.scrollIntoView({ behavior: 'smooth', block: 'center' }), 150) }, [pre])
  if (sent) return <div className="form form--sent" ref={ref}><Icon name="check" size={40} /><p className="h3">Dzięki, wiadomość wysłana!</p><p className="muted">Odezwiemy się najszybciej jak to możliwe. (Makieta – w WordPress formularz wysyła maila.)</p></div>
  return (
    <form className="form" id="formularz" ref={ref} onSubmit={(e) => { e.preventDefault(); setSent(true) }}>
      <label>Imię i nazwisko<input required autoComplete="name" /></label>
      <div className="form__row">
        <label>Telefon<input type="tel" autoComplete="tel" /></label>
        <label>E-mail<input type="email" required autoComplete="email" /></label>
      </div>
      <label>Temat<select defaultValue={topics.includes(pre) ? pre : undefined}>{topics.map((t) => <option key={t}>{t}</option>)}</select></label>
      <label>Wiadomość<textarea rows={5} /></label>
      {withFile && <label>CV / portfolio<input type="file" /></label>}
      <label className="form__check"><input type="checkbox" required /> Akceptuję politykę prywatności.</label>
      <button className="btn btn--gold">Wyślij<Icon name="arrow" size={18} /></button>
    </form>
  )
}

export function Contact() {
  const c = crumbs('Kontakt', '/kontakt')
  return (
    <>
      <Seo title="Kontakt – Arizona Barber Shop Wieluń i Praszka"
        description="Kontakt z Arizona Barber Shop: adresy salonów w Wieluniu i Praszce, telefon, godziny otwarcia, rezerwacja Booksy i formularz kontaktowy."
        schema={[breadcrumbSchema(c), ...locations.map(barberSchema)]} />
      <PageHero over="Kontakt" title="Wpadnij do Arizony." crumbs={c} img={img('DSC07275')} pos="50% 30%" />
      <main id="main">
        <section className="section">
          <div className="container split">
            <div className="contact__locs">
              {locations.map((l) => (
                <div className="nap" key={l.city}>
                  <h2 className="h3"><Link to={l.slug}>Barber {l.city}</Link></h2>
                  <p><Icon name="pin" size={20} /> {l.address}</p>
                  <p><Icon name="phone" size={20} /> {l.phone}</p>
                  {l.hours.map((h) => <p key={h}><Icon name="clock" size={20} /> {h}</p>)}
                  <Btn href={l.booksy} icon="calendar">Rezerwuj – {l.city}</Btn>
                </div>
              ))}
              <p className="muted">E-mail: {SITE.email}</p>
            </div>
            <div>
              <h2 className="h2">Napisz do nas.</h2>
              <ContactForm topics={['Pytanie ogólne', 'Szkolenie barberskie', 'Beauty Business / mentoring', 'Franczyza', 'Praca', 'Voucher', 'Arizona Bar / wydarzenie', 'Współpraca']} />
            </div>
          </div>
        </section>
      </main>
    </>
  )
}

export function Legal({ title }) {
  return (
    <>
      <Seo title={`${title} – Arizona Barber Shop`} description={title} noindex />
      <PageHero title={title} crumbs={[{ name: title, href: '#' }]} img={img('DSC07310-2')} />
      <main id="main" className="section"><div className="container container--narrow prose"><p>Treść dokumentu – do przygotowania.</p></div></main>
    </>
  )
}

export function NotFound() {
  return (
    <>
      <Seo title="Nie znaleziono strony – Arizona Barber Shop" description="404" noindex />
      <PageHero over="404" title="Zgubiłeś drogę na Route 66." img={img('DSC07310-2')} text="Tej strony nie ma. Wróć na stronę główną albo umów wizytę.">
        <Btn to="/">Strona główna</Btn>
      </PageHero>
    </>
  )
}
