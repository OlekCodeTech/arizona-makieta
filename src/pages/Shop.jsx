// Sklep (archiwum produktów WooCommerce) + podstrona produktu (single product).
import { useState } from 'react'
import { Link, useParams, useSearchParams, Navigate } from 'react-router-dom'
import Seo, { breadcrumbSchema } from '../components/Seo'
import { PageHero, Btn } from '../components/ui'
import Icon from '../Icon'
import { useCart, pln } from '../cart'
import { catalog, CATS, bySlug, productUrl, cartItem } from '../catalog'
import { img, SITE } from '../data'

const productSchema = (p) => ({
  '@type': 'Product', name: p.name, description: p.text, sku: p.slug, category: p.catLabel,
  ...(p.img && { image: SITE.url + p.img }),
  brand: { '@type': 'Brand', name: p.book ? SITE.name : p.brand || (p.cat === 'szkolenia' ? 'Arizona Academy' : SITE.name) },
  offers: { '@type': 'Offer', priceCurrency: 'PLN', price: String(p.price), url: SITE.url + productUrl(p),
    availability: p.soon ? 'https://schema.org/PreOrder' : 'https://schema.org/InStock' },
})

// Okładka-zastępstwo (SVG skaluje się w całości) – do podmiany na zdjęcie okładki od Zuzy
function BookCover({ title }) {
  const words = title.toUpperCase().split(' ')
  return (
    <svg className="book" viewBox="0 0 200 300" role="img" aria-label={`Okładka: ${title}`}>
      <defs><linearGradient id="bk" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#2b2117" /><stop offset="1" stopColor="#0f0c09" /></linearGradient></defs>
      <rect width="200" height="300" fill="url(#bk)" />
      <rect width="12" height="300" fill="#c9a06a" opacity=".35" />
      <rect x=".5" y=".5" width="199" height="299" fill="none" stroke="#9a7444" />
      <text x="30" y="46" fill="#b4a998" fontSize="9" letterSpacing="2" fontFamily="Inter, sans-serif">WSPÓŁAUTOR: ALAN</text>
      {words.map((w, i) => <text key={i} x="28" y={120 + i * 40} fill="#e0bd8a" fontSize="40" fontFamily="'Bebas Neue', Impact, sans-serif">{w}</text>)}
      <text x="30" y="276" fill="#b4a998" opacity=".75" fontSize="8" fontFamily="Inter, sans-serif">zdjęcie okładki wkrótce</text>
    </svg>
  )
}

function ProductImg({ p, big }) {
  return (
    <div className={'pcard__img' + (big ? ' pcard__img--big' : '') + (p.img ? '' : ' pcard__img--ph') + (p.book && !p.img ? ' pcard__img--book' : '')}>
      {p.img ? <img src={p.img} alt={p.name} loading={big ? 'eager' : 'lazy'} />
        : p.book ? <BookCover title={p.name} />
        : <><span>{p.brand}</span><small>{p.meta}</small></>}
      {p.soon ? <span className="pcard__badge pcard__badge--soon">Coming soon</span>
        : p.old ? <span className="pcard__badge">Promocja</span>
        : p.book ? <span className="pcard__badge">Nowość</span>
        : p.featured ? <span className="pcard__badge">Bestseller</span> : null}
    </div>
  )
}

export function Price({ p }) {
  return (
    <strong className="pcard__price">
      {p.old && <s>{pln(p.old)}</s>} {p.from && 'od '}{pln(p.price)}{p.unit && <small> {p.unit}</small>}
    </strong>
  )
}

export function ProductCard({ p }) {
  const { add } = useCart()
  const url = productUrl(p)
  return (
    <article className={'pcard' + (p.soon ? ' is-soon' : '')}>
      <Link to={url} className="pcard__link" aria-label={p.name}><ProductImg p={p} /></Link>
      <p className="pcard__cat">{p.catLabel}</p>
      <h3 className="pcard__name"><Link to={url}>{p.name}</Link></h3>
      <p className="pcard__meta">{p.meta}</p>
      <div className="pcard__foot">
        <Price p={p} />
        {p.soon ? <Link to={url} className="btn btn--outline btn--sm">Wkrótce</Link>
          : p.from ? <Link to={url} className="btn btn--outline-gold btn--sm">Wybierz kwotę</Link>
          : <button type="button" className="btn btn--outline-gold btn--sm" onClick={() => add(cartItem(p))} aria-label={`Dodaj do koszyka: ${p.name}`}>Do koszyka<Icon name="cart" size={16} /></button>}
      </div>
    </article>
  )
}

/* ---------------- SKLEP ---------------- */
const SORTS = { def: 'Domyślnie', asc: 'Cena: od najniższej', desc: 'Cena: od najwyższej' }

export function Shop() {
  const [params, setParams] = useSearchParams()
  const cat = params.get('kategoria')
  const sort = params.get('sort') || 'def'
  const active = CATS.find((c) => c.id === cat)
  const set = (k, v) => { const n = new URLSearchParams(params); v ? n.set(k, v) : n.delete(k); setParams(n, { replace: true }) }

  let list = catalog.filter((p) => !active || p.cat === active.id)
  if (sort !== 'def') list = [...list].sort((a, b) => (sort === 'asc' ? a.price - b.price : b.price - a.price))
  // kosmetyki „coming soon” zawsze na końcu
  list = [...list.filter((p) => !p.soon), ...list.filter((p) => p.soon)]

  const c = [{ name: 'Sklep', href: '/sklep' }, ...(active ? [{ name: active.label, href: `/sklep?kategoria=${active.id}` }] : [])]
  return (
    <>
      <Seo title={active ? `${active.label} – sklep Arizona Barber Shop` : 'Sklep barberski – szkolenia, vouchery, kosmetyki | Arizona'}
        description="Szkolenia barberskie, doradztwo Beauty Business, vouchery podarunkowe, książki i kosmetyki do włosów i brody. Sklep Arizona Barber Shop – płatności Przelewy24."
        schema={[breadcrumbSchema(c), { '@type': 'ItemList', itemListElement: list.map((p, i) => ({ '@type': 'ListItem', position: i + 1, url: SITE.url + productUrl(p), name: p.name })) }]} />
      <PageHero over="Sklep Arizona" title={active ? active.label + '.' : 'Sklep.'} crumbs={c} img={img('DSC03721')} pos="50% 50%" small
        text="Szkolenia, doradztwo dla salonów, vouchery na prezent, książka Alana, a od stycznia także kosmetyki." />
      <main id="main" className="section">
        <div className="container shop">
          <aside className="shop__side">
            <h2 className="h3">Kategorie</h2>
            <ul>
              <li><button type="button" className={!active ? 'is-on' : ''} onClick={() => set('kategoria')}>Wszystkie <span>{catalog.length}</span></button></li>
              {CATS.map((k) => (
                <li key={k.id}><button type="button" className={active?.id === k.id ? 'is-on' : ''} onClick={() => set('kategoria', k.id)}>
                  {k.short}{k.id === 'kosmetyki' && catalog.find((p) => p.cat === k.id)?.soon && <em> · wkrótce</em>} <span>{catalog.filter((p) => p.cat === k.id).length}</span>
                </button></li>
              ))}
            </ul>
            <div className="shop__help">
              <p className="h3">Bezpieczne płatności</p>
              <p className="muted">Przelewy24: BLIK, karta, szybki przelew, Apple Pay i Google Pay.</p>
            </div>
          </aside>
          <div>
            <div className="shop__bar">
              <div className="chips" role="tablist" aria-label="Kategorie">
                <button role="tab" aria-selected={!active} className={'chip' + (!active ? ' is-on' : '')} onClick={() => set('kategoria')}>Wszystkie</button>
                {CATS.map((k) => <button key={k.id} role="tab" aria-selected={active?.id === k.id} className={'chip' + (active?.id === k.id ? ' is-on' : '')} onClick={() => set('kategoria', k.id)}>{k.short}</button>)}
              </div>
              <label className="sort">
                <span className="muted">{list.length} produktów</span>
                <select value={sort} onChange={(e) => set('sort', e.target.value === 'def' ? '' : e.target.value)} aria-label="Sortowanie">
                  {Object.entries(SORTS).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
                </select>
              </label>
            </div>
            {active?.id === 'kosmetyki' && list[0]?.soon && (
              <div className="soon soon--inline">
                <span className="soon__badge">Coming soon</span>
                <p>Kosmetyki wjeżdżają do sklepu w styczniu, po Nowym Roku. Do tego czasu kupisz je na miejscu w salonie.</p>
              </div>
            )}
            <div className="pgrid">
              {list.map((p) => <ProductCard p={p} key={p.slug} />)}
            </div>
          </div>
        </div>
      </main>
    </>
  )
}

/* ---------------- PRODUKT ---------------- */
export function Product() {
  const { slug } = useParams()
  return <ProductView key={slug} slug={slug} />
}

function ProductView({ slug }) {
  const p = bySlug(slug)
  const { add } = useCart()
  const [qty, setQty] = useState(1)
  const [amount, setAmount] = useState(p?.from ? 150 : 0)
  const [to, setTo] = useState('')
  if (!p) return <Navigate to="/sklep" replace />

  const price = p.from ? Math.max(p.min, Number(amount) || 0) : p.price
  const buy = () => {
    const base = cartItem(p)
    const extra = p.cat === 'vouchery'
      ? { id: `${p.id}-${price}-${slugifyName(to)}`, price, name: p.from ? `${p.name} ${pln(price)}` : p.name, meta: to.trim() ? `Dla: ${to.trim()}` : 'E-voucher PDF' }
      : {}
    add({ ...base, ...extra }, qty)
  }
  const related = catalog.filter((x) => x.cat === p.cat && x.slug !== p.slug).slice(0, 3)
  const more = related.length < 3 ? catalog.filter((x) => x.cat !== p.cat && !x.soon).slice(0, 3 - related.length) : []
  const cat = CATS.find((k) => k.id === p.cat)
  const c = [{ name: 'Sklep', href: '/sklep' }, { name: cat.label, href: `/sklep?kategoria=${cat.id}` }, { name: p.name, href: productUrl(p) }]

  return (
    <>
      <Seo title={`${p.name} – ${p.catLabel} | Arizona Barber Shop`} description={`${p.text} ${p.soon ? 'Dostępne od stycznia.' : `Cena ${p.from ? 'od ' : ''}${pln(p.price)}. Płatność Przelewy24.`}`.slice(0, 158)}
        image={p.img} schema={[breadcrumbSchema(c), productSchema(p)]} />
      <main id="main" className="section pdp-wrap">
        <div className="container">
          <nav className="crumbs crumbs--dark" aria-label="Okruszki">
            <ol>
              <li><Link to="/">Strona główna</Link></li>
              {c.map((x, i) => <li key={x.href}>{i < c.length - 1 ? <Link to={x.href}>{x.name}</Link> : <span aria-current="page">{x.name}</span>}</li>)}
            </ol>
          </nav>
          <div className="pdp">
            <ProductImg p={p} big />
            <div className="pdp__info">
              <Link to={`/sklep?kategoria=${cat.id}`} className="pcard__cat">{p.catLabel}</Link>
              <h1 className="pdp__title">{p.name}</h1>
              <p className="muted">{p.meta}</p>
              <div className="pdp__price"><Price p={{ ...p, price, from: false }} /></div>
              <p className="pdp__lead">{p.text}</p>

              {p.cat === 'vouchery' && (
                <div className="pdp__opts">
                  {p.from && (
                    <label className="vfield">Kwota vouchera (od {pln(p.min)})
                      <input type="number" min={p.min} step="10" value={amount} onChange={(e) => setAmount(e.target.value)} />
                    </label>
                  )}
                  <label className="vfield">Dla kogo? <small>(opcjonalnie – imię na voucherze)</small>
                    <input type="text" value={to} maxLength={40} onChange={(e) => setTo(e.target.value)} placeholder="np. Tomek" />
                  </label>
                </div>
              )}

              {p.soon ? (
                <div className="soon soon--inline">
                  <span className="soon__badge">Coming soon</span>
                  <p>Ten produkt pojawi się w sklepie w styczniu, po Nowym Roku. Teraz kupisz go na miejscu w salonie w Wieluniu lub Praszce.</p>
                </div>
              ) : (
                <div className="pdp__buy">
                  <div className="qty" role="group" aria-label="Ilość">
                    <button type="button" onClick={() => setQty(Math.max(1, qty - 1))} aria-label="Mniej" disabled={qty <= 1}>−</button>
                    <input type="number" min="1" max="99" value={qty} onChange={(e) => setQty(Math.max(1, Math.min(99, Number(e.target.value) || 1)))} aria-label="Ilość" />
                    <button type="button" onClick={() => setQty(Math.min(99, qty + 1))} aria-label="Więcej">+</button>
                  </div>
                  <button type="button" className="btn btn--gold" onClick={buy}>Dodaj do koszyka<Icon name="cart" size={18} /></button>
                </div>
              )}

              <ul className="checks pdp__checks">{p.info.map((x) => <li key={x}><Icon name="check" size={18} />{x}</li>)}</ul>
              {!p.soon && <div className="p24"><span className="p24__logo">Przelewy24</span><span>BLIK</span><span>Karta</span><span>Przelew</span><span>Apple Pay</span><span>Google Pay</span></div>}
            </div>
          </div>

          <section className="pdp__desc">
            <h2 className="h3">Opis</h2>
            <p>{p.desc}</p>
            {p.cat === 'szkolenia' && <p><Link to="/szkolenia-barberskie" className="gold">Zobacz pełny program szkoleń →</Link></p>}
            {p.cat === 'beauty-business' && <p><Link to="/beauty-business" className="gold">Więcej o Beauty Business →</Link></p>}
            {p.cat === 'vouchery' && <p><Link to="/vouchery" className="gold">Wszystko o voucherach →</Link></p>}
          </section>

          <section className="pdp__related">
            <h2 className="h3">Zobacz też</h2>
            <div className="pgrid">{[...related, ...more].map((x) => <ProductCard p={x} key={x.slug} />)}</div>
          </section>
        </div>
      </main>
    </>
  )
}

const slugifyName = (s) => s.trim().toLowerCase().replace(/\s+/g, '-')
