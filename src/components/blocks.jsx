import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import Icon from '../Icon'
import { useCart, pln, toNum } from '../cart'
import { Btn, Overline, SectionHead, Socials } from './ui'
import { STATS, heroSlides, tiles, experience, values, team, trainings, business, products, social, posts, img, BOOKSY, locations, SITE, crewGroups, barberki, services } from '../data'

export function HomeHero() {
  const [i, setI] = useState(0)
  useEffect(() => { const t = setInterval(() => setI((x) => (x + 1) % heroSlides.length), 6000); return () => clearInterval(t) }, [])
  return (
    <header className="hero">
      {heroSlides.map((s, k) => (
        <img key={k} src={s.src} alt="" className={'hero__bg' + (k === i ? ' is-on' : '')} style={{ objectPosition: s.pos }} fetchpriority={k === 0 ? 'high' : 'low'} />
      ))}
      <div className="hero__shade" />
      <div className="container hero__inner">
        <Overline>Barbering · Bar · Burger · Community</Overline>
        <h1 className="h1 hero__title">Więcej niż<br />barbershop.</h1>
        <p className="hero__text">Profesjonalne strzyżenia, klimat Arizony, świetne jedzenie, dobry drink i ludzie z pasją. Barber shop w&nbsp;Wieluniu i&nbsp;Praszce.</p>
        <p className="claim"><span aria-hidden="true">★</span> {SITE.claim} · 15 barberów · 600 m²</p>
        <div className="btn-row">
          <Btn href={BOOKSY.wielun} icon="calendar">Umów wizytę</Btn>
          <Btn to="/o-arizonie" variant="outline">Poznaj Arizonę</Btn>
        </div>
      </div>
      <div className="hero__dots" role="tablist" aria-label="Slajdy">
        {heroSlides.map((_, k) => <button key={k} aria-label={`Slajd ${k + 1}`} className={k === i ? 'is-on' : ''} onClick={() => setI(k)} />)}
      </div>
      <div className="neon66" aria-hidden="true"><span>Route</span><b>66</b></div>
    </header>
  )
}

export function Tiles() {
  return (
    <section className="tiles" aria-label="Na skróty">
      <div className="container tiles__grid">
        {tiles.map((t) => {
          const ext = t.href.startsWith('http')
          const inner = (<>
            <img src={t.img} alt="" loading="lazy" />
            <div className="tile__body">
              <Icon name={t.icon} size={34} stroke={1.3} />
              <div><h2 className="tile__title">{t.title}</h2><p>{t.text}</p></div>
              <span className="tile__go"><Icon name="arrow" size={16} /></span>
            </div>
          </>)
          return ext
            ? <a href={t.href} target="_blank" rel="noopener" className="tile" key={t.title}>{inner}</a>
            : <Link to={t.href} className="tile" key={t.title}>{inner}</Link>
        })}
      </div>
    </section>
  )
}

export function Experience() {
  return (
    <section className="exp" aria-labelledby="exp-h">
      <img src={img('DSC07275')} alt="" className="exp__bg" loading="lazy" />
      <div className="container exp__grid">
        <div className="exp__head">
          <Overline>Arizona Experience</Overline>
          <h2 id="exp-h" className="h2">Miejsce, w którym<br />zostajesz dłużej.</h2>
        </div>
        {experience.map((e) => (
          <div className="exp__item" key={e.title}>
            <Icon name={e.icon} size={38} stroke={1.2} />
            <h3>{e.title}</h3>
            <p>{e.text}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export function History({ more = true }) {
  return (
    <section className="history" id="historia" aria-labelledby="hist-h">
      <div className="history__img"><img src={img('DSC07282')} alt="Bar z neonem ARIZONA w barber shopie w Wieluniu" loading="lazy" /></div>
      <div className="history__body">
        <div>
          <Overline>O Arizonie</Overline>
          <h2 id="hist-h" className="h2">Nasza historia.</h2>
          <p>Arizona zaczęła się od klimatu barber shopów – luzu, stylu, klasycznych cięć i zapachu produktów. Miejsce budowane od zera, własnymi rękami, z pomocą znajomych i rodziny. Wystrój robiony ręcznie, bez wielkiego planu marketingowego – to miejsce po prostu rosło i broniło się tym, jakie było.</p>
          <blockquote className="quote">„Dla mnie Arizona to symbol wolności, drogi, klimatu Route 66. Chciałem stworzyć przestrzeń, w której można zwolnić. Usiąść, pogadać, napić się whisky, spędzić czas.”<cite>— Alan, założyciel</cite></blockquote>
          <div className="stats">{STATS.map((s) => <div key={s.l}><strong>{s.n}</strong><span>{s.l}</span></div>)}</div>
          {more && <Btn to="/o-arizonie" variant="dark">Poznaj nas bliżej</Btn>}
        </div>
        <ul className="history__values">
          {values.map((v) => <li key={v.text}><Icon name={v.icon} size={22} />{v.text}</li>)}
        </ul>
        <div className="history__stamp" aria-hidden="true"><span>Route</span><b>66</b></div>
      </div>
    </section>
  )
}

export const bookFor = (p, city) => (locations.find((l) => l.city === (city && p.where.includes(city) ? city : p.where[0])) || locations[0]).booksy

export function Team({ title = 'Poznaj ekspertów.', city, all }) {
  const base = all ? [...team, ...barberki] : team
  const people = city ? base.filter((p) => p.where.includes(city)) : base
  const ref = useRef(null)
  const go = (d) => {
    const el = ref.current; if (!el) return
    const max = el.scrollWidth - el.clientWidth - 4
    if (d > 0 && el.scrollLeft >= max) return el.scrollTo({ left: 0, behavior: 'smooth' })
    if (d < 0 && el.scrollLeft <= 4) return el.scrollTo({ left: max + 4, behavior: 'smooth' })
    el.scrollBy({ left: d * el.clientWidth * 0.8, behavior: 'smooth' })
  }
  // autoprzewijanie co 3,5 s; pauza po najechaniu / fokusie, wyłączone przy prefers-reduced-motion
  const [paused, setPaused] = useState(false)
  useEffect(() => {
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const el = ref.current; if (!el) return
    const t = setInterval(() => {
      const card = el.firstElementChild?.getBoundingClientRect().width || 300
      const max = el.scrollWidth - el.clientWidth - 4
      if (el.scrollLeft >= max) el.scrollTo({ left: 0, behavior: 'smooth' })
      else el.scrollBy({ left: card + 14, behavior: 'smooth' })
    }, 3500)
    return () => clearInterval(t)
  }, [paused])
  return (
    <section className="team" aria-labelledby="team-h">
      <div className="container team__grid">
        <div className="team__head">
          <Overline>Nasi barberzy</Overline>
          <h2 id="team-h" className="h2">{title}</h2>
          <p className="lead">Zespół, który łączy doświadczenie, styl i prawdziwą pasję.</p>
          <Btn to="/zespol">Poznaj zespół</Btn>
          <div className="team__nav">
            <button className="iconbtn iconbtn--box" onClick={() => go(-1)} aria-label="Poprzedni"><Icon name="arrowL" size={18} /></button>
            <button className="iconbtn iconbtn--box" onClick={() => go(1)} aria-label="Następny"><Icon name="arrow" size={18} /></button>
          </div>
        </div>
        <div className="team__track" ref={ref} onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={() => setPaused(false)} onTouchStart={() => setPaused(true)}>
          {people.map((p) => (
            <figure className="person" key={p.name}>
              <img src={p.img} alt={`${p.name} – ${p.role.toLowerCase()} Arizona Barber Shop ${p.where.join(' i ')}`} loading="lazy" />
              <figcaption>
                <strong>{p.name}</strong><span>{p.role}</span>
                <small className="person__where"><Icon name="pin" size={12} /> {p.where.join(' · ')}</small>
                <a className="person__book" href={bookFor(p, city)} target="_blank" rel="noopener">Umów u {p.gen} <Icon name="calendar" size={14} /></a>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}

export function ShopBanner() {
  return (
    <section className="banner" aria-labelledby="shop-h">
      <img src={img('DSC03711')} alt="Złote maszynki, nożyczki i akcesoria barberskie" className="banner__bg" loading="lazy" />
      <div className="container banner__in">
        <div className="banner__box">
          <Overline>Sklep Arizona</Overline>
          <h2 id="shop-h" className="h2">Szkolenia, vouchery<br />i kosmetyki.</h2>
          <p className="lead">Terminy szkoleń i vouchery kupisz online już teraz. Kosmetyki, których używamy na fotelu – w sklepie od stycznia.</p>
          <Btn to="/sklep">Przejdź do sklepu</Btn>
        </div>
      </div>
    </section>
  )
}

export function VoucherCard() {
  return (
    <figure className="vphoto">
      <img src={img('voucher-card')} alt="Voucher upominkowy Arizona Barber Shop w czarnej torbie prezentowej" loading="lazy" />
    </figure>
  )
}

export function Voucher() {
  return (
    <section className="voucher" aria-labelledby="v-h">
      <div className="container voucher__grid">
        <div>
          <Overline>Vouchery</Overline>
          <h2 id="v-h" className="h2 h2--xl">Kup voucher.</h2>
          <p className="lead">Idealny prezent dla każdego faceta – strzyżenie, pielęgnacja, burger i barberski klimat w jednym.</p>
        </div>
        <VoucherCard />
        <div className="voucher__side">
          <Icon name="gift" size={40} stroke={1.2} className="gold" />
          <ul className="checks">
            <li><Icon name="check" size={18} />Świetny pomysł na prezent</li>
            <li><Icon name="check" size={18} />Usługi barberskie, bar i strefa Arizony</li>
            <li><Icon name="check" size={18} />Elegancka forma – online lub w lokalu</li>
          </ul>
          <Btn to="/vouchery">Kup voucher</Btn>
        </div>
      </div>
    </section>
  )
}

export function SocialStrip() {
  return (
    <section className="social" aria-labelledby="soc-h">
      <div className="container social__grid">
        <div>
          <Overline>Bądź z nami</Overline>
          <h2 id="soc-h" className="h2">Na bieżąco.</h2>
          <p className="lead">Kulisy pracy, metamorfozy, akcje, wydarzenia i życie Arizony na co dzień.</p>
          <Socials />
          <Btn href="https://www.instagram.com/arizonabarbershop/" variant="gold">Obserwuj nas</Btn>
        </div>
        <div className="social__reels">
          {social.map((s, k) => (
            <a href="https://www.instagram.com/arizonabarbershop/" className="reel" key={k} aria-label="Zobacz rolkę na Instagramie">
              <img src={s.img} alt="" loading="lazy" />
              <Icon name="instagram" size={18} className="reel__ig" />
              <span className="reel__play"><Icon name="play" size={14} /></span>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}

export function PostCard({ p }) {
  return (
    <Link to={`/strefa-wiedzy/${p.slug}`} className="post">
      <div className="post__img"><img src={p.img} alt="" loading="lazy" /><span className="post__cat">{p.cat}</span></div>
      <div className="post__body">
        <h3>{p.title}</h3>
        <p>{p.text}</p>
        <span className="post__more">Czytaj więcej <Icon name="arrow" size={16} /></span>
      </div>
    </Link>
  )
}

export function Knowledge() {
  return (
    <section className="know" aria-labelledby="k-h">
      <div className="container know__grid">
        <div>
          <Overline>Strefa wiedzy</Overline>
          <h2 id="k-h" className="h2">Wiedza, która<br />rozwija.</h2>
          <p className="lead">Porady, trendy, techniki, biznes i rozwój w branży barbering &amp; beauty.</p>
          <Btn to="/strefa-wiedzy">Przejdź do strefy wiedzy</Btn>
        </div>
        {posts.map((p) => <PostCard p={p} key={p.slug} />)}
      </div>
    </section>
  )
}

export function TrainingCards() {
  return (
    <div className="pcards">
      {trainings.map((t, k) => (
        <article className={'pcard' + (t.featured ? ' is-featured' : '')} key={k}>
          {t.featured && <span className="pcard__badge">Najczęściej wybierane</span>}
          <p className="pcard__tag">{t.tag}</p>
          <h3 className="pcard__title">{t.title}</h3>
          <p className="pcard__price">{t.price} <small>{t.unit}</small></p>
          <p className="pcard__text">{t.text}</p>
          <Btn to="/kontakt?temat=Szkolenie barberskie" variant={t.featured ? 'gold' : 'outline-gold'}>Zapisz się</Btn>
        </article>
      ))}
    </div>
  )
}

export function BusinessCards() {
  return (
    <div className="bcards">
      {business.map((b, k) => (
        <article className={'bcard' + (b.wide ? ' bcard--wide' : '')} key={k}>
          {b.img && <div className="bcard__img"><img src={b.img} alt={`${b.title} – Beauty Business Arizona`} loading="lazy" /></div>}
          <h3>{b.title}</h3>
          <p className="bcard__price">{b.old && <s>{b.old}</s>} {b.price} <small>{b.unit}</small></p>
          <p>{b.text}</p>
        </article>
      ))}
    </div>
  )
}

export function ProductCards() {
  return (
    <div className="prods">
      {products.map((p) => (
        <article className="prod" key={p.id}>
          <div className="prod__img"><span>{p.brand}</span><small>zdjęcie produktu</small></div>
          <h3>{p.name}</h3>
          <p className="muted">{p.meta}</p>
          <div className="prod__foot"><strong>{pln(p.price)}</strong><AddToCart p={p} /></div>
        </article>
      ))}
    </div>
  )
}

export function BooksyRating({ r, light }) {
  return (
    <span className={'brate' + (light ? ' brate--light' : '')} aria-label={`Ocena ${r.score} na 5 w Booksy, ${r.count} opinii`}>
      <span className="brate__stars" aria-hidden="true">★★★★★</span>
      <strong>{r.score}</strong>
      <span>{r.count.toLocaleString('pl-PL')} opinii · Booksy</span>
    </span>
  )
}

export function BookingBand({ first }) {
  const locs = first ? [...locations].sort((a) => (a.city === first ? -1 : 1)) : locations
  return (
    <section className="booking" aria-labelledby="book-h">
      <div className="container booking__grid">
        <div>
          <Overline>Rezerwacja online 24/7</Overline>
          <h2 id="book-h" className="h2">Umów się przez Booksy.</h2>
          <p className="lead">Wybierz salon, barbera i godzinę – potwierdzenie SMS i przypomnienie przed wizytą. Bez dzwonienia.</p>
        </div>
        <div className="booking__cards">
          {locs.map((l) => (
            <a className="bcity" href={l.booksy} target="_blank" rel="noopener" key={l.city}>
              <span className="bcity__label">Arizona {l.city}</span>
              <BooksyRating r={l.rating} />
              <span className="bcity__addr">{l.address}</span>
              <span className="btn btn--gold">Rezerwuj w {l.city === 'Wieluń' ? 'Wieluniu' : 'Praszce'}<Icon name="calendar" size={18} /></span>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}

const trainImgs = ['DSC03784', 'DSC03808', 'DSC03776', 'DSC03811', 'DSC03768', 'DSC03822', 'DSC03802', 'DSC03814']
const slug = (t) => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ł/g, 'l').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
export const shopTrainings = [
  ...trainings.map((t, k) => ({ id: 'szk-' + slug(t.title + ' ' + t.tag), name: `${t.title} – ${t.tag.split(' · ')[0]}`, meta: t.tag, text: t.text, price: toNum(t.price), unit: t.unit, img: img(trainImgs[k]), cat: 'Szkolenie barberskie' })),
  ...business.filter((b) => !b.wide).map((b, k) => ({ id: 'bb-' + slug(b.title), name: b.title, meta: 'Beauty Business', text: b.text, price: toNum(b.price), old: b.old, unit: b.unit, img: b.img || img(trainImgs[(k + 4) % trainImgs.length]), cat: 'Beauty Business' })),
]

export function AddToCart({ p, label = 'Do koszyka', size = 'sm' }) {
  const { add } = useCart()
  return <button type="button" className={`btn btn--outline-gold btn--${size}`} onClick={() => add(p)}>{label}<Icon name="cart" size={16} /></button>
}

export function TrainingProducts() {
  return (
    <div className="prods">
      {shopTrainings.map((p) => (
        <article className="prod prod--train" key={p.name}>
          <div className="prod__photo"><img src={p.img} alt={`${p.name} – Arizona Academy`} loading="lazy" /><span className="post__cat">{p.cat}</span></div>
          <h3>{p.name}</h3>
          <p className="muted">{p.meta}</p>
          <p className="prod__text">{p.text}</p>
          <div className="prod__foot"><strong>{p.old && <s>{p.old}</s>} {pln(p.price)}{p.unit && <small> {p.unit}</small>}</strong><AddToCart p={p} /></div>
        </article>
      ))}
    </div>
  )
}

export function AcademyBand() {
  return (
    <section className="academy" aria-labelledby="acad-h">
      <img src={img('DSC03784')} alt="" className="academy__bg" loading="lazy" />
      <div className="container academy__grid">
        <div>
          <Overline>Arizona Academy</Overline>
          <h2 id="acad-h" className="h2 h2--xl">Naucz się<br />od najlepszych.</h2>
          <p className="lead">Szkolenia barberskie 1:1 i w duecie prowadzone w jednym z największych barbershopów w Polsce. Fade, broda, nożyczki, pigmentacja – praktyka na modelach i korekta każdego ruchu.</p>
          <div className="btn-row">
            <Btn to="/szkolenia-barberskie">Zobacz szkolenia</Btn>
            <Btn to="/sklep#szkolenia" variant="outline" icon="cart">Kup termin</Btn>
          </div>
        </div>
        <ul className="academy__list">
          {trainings.map((t, k) => (
            <li key={k} className={t.featured ? 'is-featured' : ''}>
              <span className="academy__tag">{t.tag}</span>
              <strong>{t.title}</strong>
              <span className="academy__price">{t.price} <small>{t.unit}</small></span>
            </li>
          ))}
          <li className="academy__biz"><Link to="/beauty-business">Prowadzisz salon? <b>Beauty Business</b> – audyt, mentoring, szkolenia zespołu <Icon name="arrow" size={16} /></Link></li>
        </ul>
      </div>
    </section>
  )
}

export function TrichoBand() {
  const items = services.find((g) => g.group === 'Zabiegi na skórę głowy').items
  return (
    <section className="tricho" aria-labelledby="tri-h">
      <div className="container tricho__grid">
        <div className="tricho__img"><img src={img('DSC07035')} alt="Konsultacja trychologiczna skóry głowy w Arizonie" loading="lazy" /></div>
        <div>
          <Overline>Trychologia · Odzyskaj włosy</Overline>
          <h2 id="tri-h" className="h2">Konsultacja trychologiczna i zabiegi na skórę głowy.</h2>
          <p className="lead">Przerzedzanie, wypadanie, łupież, przetłuszczanie? Zaczynamy od konsultacji trychologicznej i badania skóry głowy, potem dobieramy terapię.</p>
          <ul className="tricho__list">
            {items.map((s, k) => <li key={s.name}><Icon name={k ? 'check' : 'shield'} size={20} /><span>{s.name}</span><strong>{s.price}</strong></li>)}
          </ul>
          <div className="btn-row">
            <Btn href={BOOKSY.wielun} icon="calendar">Umów konsultację na Booksy</Btn>
            <Btn to="/odzyskaj-wlosy" variant="outline">Więcej o trychologii</Btn>
          </div>
        </div>
      </div>
    </section>
  )
}

const initials = (n) => n.replace(/^Dr\.? /, '').split(' ').map((x) => x[0]).join('').slice(0, 2)
export function Crew() {
  return (
    <section className="section crew" aria-labelledby="crew-h">
      <div className="container">
        <SectionHead over="Klinika Urody Beauty Vision" title="Cała ekipa pod jednym dachem." text="Lekarz, kosmetolożki, stylistki brwi, rzęs i paznokci, fizjoterapeuci – wszystkich umówisz przez Booksy." />
        {crewGroups.map((g) => (
          <div className="crew__group" key={g.id}>
            <div className="crew__ghead">
              <h3 id={g.id === 'klinika' ? 'crew-h' : undefined} className="h3">{g.title}</h3>
              <p className="muted">{g.text}</p>
            </div>
            <div className="crew__grid">
              {g.people.map((p) => (
                <figure className={'person person--sm' + (p.img?.includes('/b-') ? ' person--avatar' : '')} key={p.name}>
                  {p.img ? <img src={p.img} alt={`${p.name} – ${p.role.toLowerCase()}, Arizona Barber Shop + Klinika Urody Beauty Vision Wieluń`} loading="lazy" />
                    : <div className="person__ph" aria-hidden="true">{initials(p.name)}</div>}
                  <figcaption><strong>{p.name}</strong><span>{p.role}</span></figcaption>
                </figure>
              ))}
            </div>
          </div>
        ))}
        <div className="btn-row"><Btn href={BOOKSY.wielun} icon="calendar">Umów się na Booksy</Btn></div>
      </div>
    </section>
  )
}
