import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import Icon from '../Icon'
import { useCart, pln } from '../cart'
import { nav, locations, SITE, BOOKSY } from '../data'

export function Logo({ small }) {
  return (
    <Link to="/" className={'logo' + (small ? ' logo--sm' : '')} aria-label="Arizona Barber Shop – strona główna">
      <img src={import.meta.env.BASE_URL + 'img/logo-arizona.png'} alt="Arizona Barber Shop" width="960" height="400" />
    </Link>
  )
}

export function Btn({ to, href, children, variant = 'gold', icon = 'arrow', ...rest }) {
  const cls = `btn btn--${variant}`
  const inner = <>{children}{icon && <Icon name={icon} size={18} />}</>
  if (to || href?.startsWith('/')) return <Link to={to || href} className={cls} {...rest}>{inner}</Link>
  return <a href={href} className={cls} target={href?.startsWith('http') ? '_blank' : undefined} rel="noopener" {...rest}>{inner}</a>
}

export function Overline({ children }) { return <p className="overline">{children}</p> }

export function SectionHead({ over, title, text, as: H = 'h2', center }) {
  return (
    <div className={'shead' + (center ? ' shead--center' : '')}>
      {over && <Overline>{over}</Overline>}
      <H className="h2">{title}</H>
      {text && <p className="lead">{text}</p>}
    </div>
  )
}

export function Breadcrumbs({ items }) {
  return (
    <nav className="crumbs" aria-label="Okruszki">
      <ol>
        <li><Link to="/">Strona główna</Link></li>
        {items.map((it, i) => (
          <li key={i}>{i === items.length - 1 ? <span aria-current="page">{it.name}</span> : <Link to={it.href}>{it.name}</Link>}</li>
        ))}
      </ol>
    </nav>
  )
}

export function PageHero({ over, title, text, img, pos = '50% 40%', crumbs, children, small }) {
  return (
    <header className={'phero' + (small ? ' phero--sm' : '')}>
      <img className="phero__bg" src={img} alt="" style={{ objectPosition: pos }} fetchpriority="high" />
      <div className="phero__shade" />
      <div className="container phero__inner">
        {crumbs && <Breadcrumbs items={crumbs} />}
        {over && <Overline>{over}</Overline>}
        <h1 className="h1">{title}</h1>
        {text && <p className="phero__text">{text}</p>}
        {children && <div className="btn-row">{children}</div>}
      </div>
    </header>
  )
}

export function Header() {
  const [solid, setSolid] = useState(false)
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  useEffect(() => {
    const on = () => setSolid(window.scrollY > 40)
    on(); window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])
  useEffect(() => setOpen(false), [pathname])
  return (
    <div className={'site-header' + (solid || open ? ' is-solid' : '')}>
      <div className="container site-header__in">
        <Logo />
        <nav className={'mainnav' + (open ? ' is-open' : '')} aria-label="Menu główne">
          <ul>
            {nav.map((n) => <li key={n.href}><NavLink to={n.href} className={n.hot ? 'is-hot' : undefined}>{n.label}</NavLink></li>)}
          </ul>
          <Btn href={BOOKSY.wielun} icon="calendar" className="btn btn--gold mainnav__cta">Umów wizytę</Btn>
        </nav>
        <div className="site-header__tools">
          <button className="iconbtn" aria-label="Szukaj"><Icon name="search" size={20} /></button>
          <Link to="/sklep" className="iconbtn" aria-label="Konto"><Icon name="user" size={20} /></Link>
          <CartButton />
          <Btn href={BOOKSY.wielun} variant="outline-gold" icon="calendar" className="btn btn--outline-gold hide-sm">Umów wizytę</Btn>
          <button className="iconbtn burger" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}>
            <Icon name={open ? 'close' : 'menu'} size={24} />
          </button>
        </div>
      </div>
    </div>
  )
}

export function Socials() {
  return (
    <div className="socials">
      <a href={SITE.instagram} aria-label="Instagram"><Icon name="instagram" size={20} /></a>
      <a href={SITE.facebook} aria-label="Facebook"><Icon name="facebook" size={20} /></a>
      <a href={SITE.tiktok} aria-label="TikTok" target="_blank" rel="noopener"><Icon name="tiktok" size={20} /></a>
    </div>
  )
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div>
          <Logo />
          <p className="muted footer__about">Barbering, bar, smash burger i społeczność. Barber shop w Wieluniu i Praszce, akademia barberska oraz doradztwo dla salonów beauty.</p>
          <Socials />
        </div>
        <div>
          <h3 className="footer__h">Arizona</h3>
          <ul>
            <li><Link to="/o-arizonie">O Arizonie</Link></li>
            <li><Link to="/uslugi">Usługi i cennik</Link></li>
            <li><Link to="/arizona-bar">Arizona Bar</Link></li>
            <li><Link to="/galeria">Galeria</Link></li>
            <li><Link to="/strefa-wiedzy">Strefa wiedzy</Link></li>
            <li><Link to="/kontakt">Kontakt</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="footer__h">Rozwój</h3>
          <ul>
            <li><Link to="/szkolenia-barberskie">Szkolenia barberskie</Link></li>
            <li><Link to="/zostan-barberem">Zostań barberem</Link></li>
            <li><Link to="/beauty-business">Beauty Business</Link></li>
            <li><Link to="/zespol">Zespół</Link></li>
            <li><Link to="/sklep">Sklep</Link></li>
            <li><Link to="/vouchery">Vouchery</Link></li>
          </ul>
        </div>
        {locations.map((l) => (
          <div key={l.city}>
            <h3 className="footer__h"><Link to={l.slug}>Barber {l.city}</Link></h3>
            <address className="muted">{l.address}<br />{l.phone}<br />{l.hours.join(' · ')}</address>
          </div>
        ))}
      </div>
      <div className="container footer__bottom">
        <span>© {new Date().getFullYear()} Arizona Barber Shop · Your Progress sp. z o.o.</span>
        <span><Link to="/polityka-prywatnosci">Polityka prywatności</Link> · <Link to="/regulamin">Regulamin sklepu</Link></span>
        <span className="footer__powered">Powered by <a href="https://olekcodetech.pl" target="_blank" rel="noopener">OlekCodeTech.pl</a></span>
      </div>
    </footer>
  )
}

export function LocationCards({ heading = true }) {
  return (
    <section className="section locs" aria-labelledby="locs-h">
      <div className="container locs__grid">
        <div className="locs__list">
          {heading && <><p className="overline">Nasze lokalizacje</p><h2 id="locs-h" className="sr-only">Lokalizacje Arizona Barber Shop</h2></>}
          <div className="locs__cards">
            {locations.map((l) => (
              <Link to={l.slug} className="loc" key={l.city}>
                <img src={l.img} alt={`Wnętrze Arizona Barber Shop ${l.city}`} loading="lazy" />
                <div className="loc__body">
                  <Icon name="pin" size={26} />
                  <div><strong className="loc__city">{l.city}</strong><span>{l.address.split(',')[0]}</span></div>
                  <span className="loc__go"><Icon name="arrow" size={18} /></span>
                </div>
              </Link>
            ))}
          </div>
        </div>
        <div className="locs__cta">
          <div>
            <p className="h3">Masz pytania?<br />Chcesz dołączyć do zespołu<br />lub zapisać się na szkolenie?</p>
            <Btn to="/kontakt">Skontaktuj się z nami</Btn>
          </div>
          <div className="pole" aria-hidden="true"><span /></div>
        </div>
      </div>
    </section>
  )
}

export function Faq({ items, title = 'Najczęstsze pytania' }) {
  return (
    <section className="section faq" aria-labelledby="faq-h">
      <div className="container container--narrow">
        <SectionHead over="FAQ" title={title} />
        <div id="faq-h" className="faq__list">
          {items.map((f, i) => (
            <details key={i} className="faq__item" open={i === 0}>
              <summary>{f.q}<span className="faq__plus" /></summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

export function CtaBand({ title, text, children, img }) {
  return (
    <section className="ctaband">
      {img && <img src={img} alt="" className="ctaband__bg" loading="lazy" />}
      <div className="container ctaband__in">
        <div><h2 className="h2">{title}</h2>{text && <p className="lead">{text}</p>}</div>
        <div className="btn-row">{children}</div>
      </div>
    </section>
  )
}

export function ScrollToTop() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) { const t = setTimeout(() => document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'smooth' }), 120); return () => clearTimeout(t) }
    window.scrollTo(0, 0)
  }, [pathname, hash])
  return null
}

export function CartButton() {
  const { count, setOpen } = useCart()
  return (
    <button type="button" className="iconbtn cart" aria-label={`Koszyk (${count})`} onClick={() => setOpen(true)}>
      <Icon name="cart" size={20} /><span key={count} className={count ? 'is-bump' : ''}>{count}</span>
    </button>
  )
}

export function MiniCart() {
  const { items, total, open, setOpen, remove, toast } = useCart()
  const { pathname } = useLocation()
  useEffect(() => setOpen(false), [pathname])
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey); return () => window.removeEventListener('keydown', onKey)
  }, [])
  return (
    <>
      <div className={'drawer-bg' + (open ? ' is-open' : '')} onClick={() => setOpen(false)} />
      <aside className={'drawer' + (open ? ' is-open' : '')} aria-label="Koszyk" aria-hidden={!open}>
        <div className="drawer__head">
          <p className="h3">Twój koszyk</p>
          <button className="iconbtn" aria-label="Zamknij koszyk" onClick={() => setOpen(false)}><Icon name="close" size={22} /></button>
        </div>
        {toast && <p className="drawer__toast"><Icon name="check" size={16} /> Dodano: {toast}</p>}
        {items.length === 0 ? (
          <div className="drawer__empty">
            <Icon name="cart" size={40} stroke={1.2} />
            <p>Koszyk jest pusty.</p>
            <Btn to="/sklep">Przejdź do sklepu</Btn>
          </div>
        ) : (
          <>
            <ul className="drawer__list">
              {items.map((x) => (
                <li key={x.id}>
                  {x.img ? <img src={x.img} alt="" /> : <span className="ctable__ph drawer__ph">{x.brand || x.name.split(' ')[0]}</span>}
                  <div><strong>{x.url ? <Link to={x.url}>{x.name}</Link> : x.name}</strong><span className="muted">{x.qty} × {pln(x.price)}</span></div>
                  <button className="drawer__rm" aria-label={`Usuń ${x.name}`} onClick={() => remove(x.id)}><Icon name="close" size={16} /></button>
                </li>
              ))}
            </ul>
            <div className="drawer__foot">
              <p className="drawer__sum"><span>Razem</span><strong>{pln(total)}</strong></p>
              <Btn to="/koszyk" variant="outline-gold" icon="cart">Zobacz koszyk</Btn>
              <Btn to="/zamowienie">Przejdź do kasy</Btn>
              <p className="drawer__p24">Bezpieczne płatności <b>Przelewy24</b> · BLIK · karta · przelew</p>
            </div>
          </>
        )}
      </aside>
    </>
  )
}
