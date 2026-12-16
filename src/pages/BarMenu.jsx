// Menu Arizona Bar – /arizona-bar/menu
// W WP: strona edytowana w panelu (ACF repeater: kategoria → pozycje: nazwa, opis, cena) albo upload PDF/zdjęcia.
// Kod QR zawsze prowadzi na ten sam adres, więc po zmianie menu w panelu QR na stolikach dalej działa.
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import QRCode from 'qrcode'
import Seo, { breadcrumbSchema } from '../components/Seo'
import { PageHero, Btn } from '../components/ui'
import Icon from '../Icon'
import { barMenu, BAR, SITE, img } from '../data'

export const MENU_URL = SITE.url + '/arizona-bar/menu/'

export function MenuQR({ size = 180 }) {
  const [src, setSrc] = useState('')
  useEffect(() => {
    QRCode.toDataURL(MENU_URL, { width: size * 2, margin: 1, color: { dark: '#0d0b09', light: '#efe6d8' } }).then(setSrc)
  }, [size])
  return (
    <figure className="qr">
      {src && <img src={src} width={size} height={size} alt={`Kod QR do menu Arizona Bar – ${MENU_URL}`} />}
      <figcaption>
        <strong>Menu w telefonie</strong>
        <span className="muted">Zeskanuj albo wejdź: {MENU_URL.replace('https://', '')}</span>
        {src && <a className="gold qr__dl" href={src} download="arizona-bar-menu-qr.png"><Icon name="arrow" size={14} /> Pobierz QR do druku</a>}
      </figcaption>
    </figure>
  )
}

export function MenuList({ limit }) {
  const [tab, setTab] = useState(0)
  const cats = limit ? [barMenu[tab]] : barMenu
  return (
    <>
      {limit && (
        <div className="chips menu__tabs" role="tablist" aria-label="Kategorie menu">
          {barMenu.map((c, k) => <button key={c.cat} role="tab" aria-selected={tab === k} className={'chip' + (tab === k ? ' is-on' : '')} onClick={() => setTab(k)}>{c.cat}</button>)}
        </div>
      )}
      <div className={'menu' + (limit ? ' menu--one' : '')}>
        {cats.map((c) => (
          <section className="menu__cat" key={c.cat}>
            {!limit && <h2 className="h3">{c.cat}</h2>}
            <ul>
              {c.items.map((x) => (
                <li key={x.name}>
                  <div className="menu__row"><strong>{x.name}</strong><span className="menu__dots" /><span className="menu__price">{x.price}</span></div>
                  {x.desc && <p className="muted">{x.desc}</p>}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </>
  )
}

export function BarMenu() {
  const c = [{ name: 'Arizona Bar', href: '/arizona-bar' }, { name: 'Menu', href: '/arizona-bar/menu' }]
  return (
    <>
      <Seo title="Menu – Arizona Bar Wieluń | drinki, smash burgery, piwo"
        description="Aktualne menu Arizona Bar w Wieluniu: drinki autorskie, piwo z beczki, whisky, smash burgery i napoje. Sprawdź przed przyjściem."
        schema={[breadcrumbSchema(c), { '@type': 'Menu', name: 'Menu Arizona Bar', inLanguage: 'pl', url: MENU_URL,
          hasMenuSection: barMenu.map((s) => ({ '@type': 'MenuSection', name: s.cat, hasMenuItem: s.items.map((i) => ({ '@type': 'MenuItem', name: i.name, description: i.desc })) })) }]} />
      <PageHero over="Arizona Bar · Wieluń" title="Menu." crumbs={c} img={img('DSC09688')} pos="50% 50%" small
        text={`Sprawdź, co serwujemy, zanim wpadniesz. ${BAR.hours}.`} />
      <main id="main" className="section">
        <div className="container menu-page">
          <div>
            <MenuList />
            <p className="note">Menu przykładowe – podmienimy na aktualne menu Arizony. Menu się zmienia: aktualizujecie je sami w panelu WordPress, a kod QR zostaje ten sam.</p>
          </div>
          <aside className="menu-page__side">
            <MenuQR size={200} />
            <ul className="checks">
              <li><Icon name="clock" size={18} />{BAR.hours}</li>
              <li><Icon name="pin" size={18} />{BAR.address}</li>
            </ul>
            <div className="btn-row">
              <Btn to="/kontakt?temat=Arizona Bar / wydarzenie">Zarezerwuj stolik</Btn>
              <Btn to="/arizona-bar" variant="outline">Wydarzenia</Btn>
            </div>
            <button type="button" className="back" onClick={() => window.print()}><Icon name="arrow" size={14} /> Drukuj menu</button>
          </aside>
        </div>
      </main>
    </>
  )
}
