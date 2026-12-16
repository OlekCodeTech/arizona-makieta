// Koszyk / Zamówienie / Potwierdzenie – odpowiedniki stron WooCommerce:
// /koszyk (cart), /zamowienie (checkout), /zamowienie/potwierdzenie (order-received).
// Płatność w WP: wtyczka Przelewy24 dla WooCommerce (BLIK, karta, szybki przelew, Apple/Google Pay).
import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Seo from '../components/Seo'
import { PageHero, Btn } from '../components/ui'
import Icon from '../Icon'
import { useCart, pln } from '../cart'
import { img, SHIPPING, FREE_SHIP, SITE } from '../data'

const Steps = ({ at }) => (
  <ol className="steps" aria-label="Etapy zamówienia">
    {['Koszyk', 'Dane i płatność', 'Potwierdzenie'].map((s, k) => (
      <li key={s} className={k < at ? 'is-done' : k === at ? 'is-on' : ''}><span>{k < at ? <Icon name="check" size={14} /> : k + 1}</span>{s}</li>
    ))}
  </ol>
)

function Qty({ x }) {
  const { setQty } = useCart()
  return (
    <div className="qty" role="group" aria-label={`Ilość: ${x.name}`}>
      <button type="button" onClick={() => setQty(x.id, x.qty - 1)} aria-label="Mniej" disabled={x.qty <= 1}>−</button>
      <input type="number" min="1" max="99" value={x.qty} onChange={(e) => setQty(x.id, Number(e.target.value) || 1)} aria-label="Ilość" />
      <button type="button" onClick={() => setQty(x.id, x.qty + 1)} aria-label="Więcej">+</button>
    </div>
  )
}

const needsShipping = (items) => items.some((x) => x.ship || x.cat === 'Kosmetyki')

function Summary({ ship, children }) {
  const { items, total } = useCart()
  const physical = needsShipping(items)
  const shipCost = physical && ship ? (total >= FREE_SHIP && ship.price > 0 ? 0 : ship.price) : 0
  return (
    <aside className="sum">
      <p className="h3">Podsumowanie</p>
      <dl>
        <div><dt>Produkty ({items.reduce((s, x) => s + x.qty, 0)})</dt><dd>{pln(total)}</dd></div>
        {physical && <div><dt>Dostawa{ship ? ` – ${ship.label}` : ''}</dt><dd>{ship ? (shipCost ? pln(shipCost) : 'gratis') : 'w następnym kroku'}</dd></div>}
        {physical && total < FREE_SHIP && <p className="sum__hint">Do darmowej wysyłki brakuje {pln(FREE_SHIP - total)}.</p>}
        <div className="sum__total"><dt>Do zapłaty</dt><dd>{pln(total + shipCost)}</dd></div>
      </dl>
      <p className="sum__vat">Ceny brutto (zawierają VAT).</p>
      {children}
      <div className="p24"><span className="p24__logo">Przelewy24</span><span>BLIK</span><span>Karta</span><span>Przelew</span><span>Apple Pay</span><span>Google Pay</span></div>
    </aside>
  )
}

/* ---------------- KOSZYK ---------------- */
export function Cart() {
  const { items, remove, total } = useCart()
  const [code, setCode] = useState('')
  const [msg, setMsg] = useState('')
  return (
    <>
      <Seo title="Koszyk – Arizona Barber Shop" description="Twój koszyk w sklepie Arizona Barber Shop." noindex />
      <PageHero over="Sklep" title="Koszyk." crumbs={[{ name: 'Sklep', href: '/sklep' }, { name: 'Koszyk', href: '/koszyk' }]} img={img("DSC03721")} pos="50% 50%" small />
      <main id="main" className="section">
        <div className="container">
          <Steps at={0} />
          {items.length === 0 ? (
            <div className="cart-empty">
              <Icon name="cart" size={56} stroke={1.1} />
              <h2 className="h2">Koszyk jest pusty.</h2>
              <p className="muted">Wybierz szkolenie, kosmetyki albo voucher na prezent.</p>
              <div className="btn-row"><Btn to="/sklep">Przejdź do sklepu</Btn><Btn to="/vouchery" variant="outline" icon="gift">Vouchery</Btn></div>
            </div>
          ) : (
            <div className="checkout">
              <div>
                <table className="ctable">
                  <thead><tr><th>Produkt</th><th>Cena</th><th>Ilość</th><th>Razem</th><th><span className="sr-only">Usuń</span></th></tr></thead>
                  <tbody>
                    {items.map((x) => (
                      <tr key={x.id}>
                        <td className="ctable__prod">
                          {x.img ? <img src={x.img} alt="" /> : <span className="ctable__ph">{x.brand || x.name.split(' ')[0]}</span>}
                          <div><strong>{x.url ? <Link to={x.url}>{x.name}</Link> : x.name}</strong><small className="muted">{x.cat}{x.meta ? ` · ${x.meta}` : ''}</small></div>
                        </td>
                        <td data-label="Cena">{pln(x.price)}</td>
                        <td data-label="Ilość"><Qty x={x} /></td>
                        <td data-label="Razem"><strong className="gold">{pln(x.price * x.qty)}</strong></td>
                        <td><button type="button" className="ctable__rm" onClick={() => remove(x.id)} aria-label={`Usuń ${x.name}`}><Icon name="close" size={18} /></button></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <form className="coupon" onSubmit={(e) => { e.preventDefault(); setMsg(code.trim() ? 'Kod „' + code.trim() + '” jest nieprawidłowy lub wygasł.' : 'Wpisz kod rabatowy.') }}>
                  <input value={code} onChange={(e) => setCode(e.target.value)} placeholder="Kod rabatowy" aria-label="Kod rabatowy" />
                  <button className="btn btn--outline-gold btn--sm">Zastosuj</button>
                  {msg && <p className="coupon__msg">{msg}</p>}
                </form>
                <Link to="/sklep" className="back"><Icon name="arrowL" size={16} /> Kontynuuj zakupy</Link>
              </div>
              <Summary>
                <Btn to="/zamowienie">Przejdź do kasy</Btn>
              </Summary>
            </div>
          )}
        </div>
      </main>
    </>
  )
}

/* ---------------- ZAMÓWIENIE (CHECKOUT) ---------------- */
const METHODS = [
  { id: 'blik', label: 'BLIK', sub: 'Kod z aplikacji banku' },
  { id: 'card', label: 'Karta płatnicza', sub: 'Visa, Mastercard, Apple Pay, Google Pay' },
  { id: 'transfer', label: 'Szybki przelew', sub: 'mBank, PKO, ING, Pekao, Santander i inne' },
]

export function Checkout() {
  const { items, total, clear } = useCart()
  const nav = useNavigate()
  const physical = needsShipping(items)
  const [ship, setShip] = useState(SHIPPING[0].id)
  const [pay, setPay] = useState('blik')
  const [invoice, setInvoice] = useState(false)
  const [busy, setBusy] = useState(false)
  const shipObj = physical ? SHIPPING.find((s) => s.id === ship) : null
  const needsAddress = physical && !ship.startsWith('odbior')

  useEffect(() => { if (!items.length && !busy) nav('/koszyk', { replace: true }) }, [items.length])

  const submit = (e) => {
    e.preventDefault()
    const shipCost = shipObj ? (total >= FREE_SHIP ? 0 : shipObj.price) : 0
    const order = {
      no: 'AZ-' + String(Date.now()).slice(-6), date: new Date().toLocaleString('pl-PL'),
      items, total: total + shipCost, ship: shipObj?.label, pay: METHODS.find((m) => m.id === pay).label,
      email: new FormData(e.target).get('email'),
    }
    sessionStorage.setItem('arizona-last-order', JSON.stringify(order))
    setBusy(true)
    setTimeout(() => { clear(); nav('/zamowienie/potwierdzenie') }, 1800)
  }

  if (busy) return (
    <main id="main" className="p24-redirect">
      <span className="p24__logo p24__logo--big">Przelewy24</span>
      <div className="spinner" />
      <p>Przekierowujemy do bezpiecznej płatności…</p>
      <small className="muted">Makieta – w WooCommerce tu otwiera się bramka Przelewy24.</small>
    </main>
  )

  return (
    <>
      <Seo title="Zamówienie – Arizona Barber Shop" description="Dane do zamówienia i płatność." noindex />
      <PageHero over="Sklep" title="Zamówienie." crumbs={[{ name: 'Koszyk', href: '/koszyk' }, { name: 'Zamówienie', href: '/zamowienie' }]} img={img("DSC03721")} pos="50% 50%" small />
      <main id="main" className="section">
        <div className="container">
          <Steps at={1} />
          <form className="checkout" onSubmit={submit}>
            <div className="co">
              <fieldset>
                <legend className="h3">Twoje dane</legend>
                <div className="co__grid">
                  <label>Imię *<input name="first" required autoComplete="given-name" /></label>
                  <label>Nazwisko *<input name="last" required autoComplete="family-name" /></label>
                  <label>E-mail *<input name="email" type="email" required autoComplete="email" /></label>
                  <label>Telefon *<input name="phone" type="tel" required autoComplete="tel" pattern="[0-9 +\-]{9,}" title="Min. 9 cyfr" /></label>
                </div>
                <label className="chk"><input type="checkbox" checked={invoice} onChange={(e) => setInvoice(e.target.checked)} /> Chcę fakturę na firmę</label>
                {invoice && (
                  <div className="co__grid">
                    <label>Nazwa firmy *<input name="company" required autoComplete="organization" /></label>
                    <label>NIP *<input name="nip" required pattern="[0-9 \-]{10,13}" title="10 cyfr" /></label>
                  </div>
                )}
              </fieldset>

              {physical && (
                <fieldset>
                  <legend className="h3">Dostawa</legend>
                  <div className="opts">
                    {SHIPPING.map((s) => (
                      <label key={s.id} className={'opt' + (ship === s.id ? ' is-on' : '')}>
                        <input type="radio" name="ship" checked={ship === s.id} onChange={() => setShip(s.id)} />
                        <span>{s.label}</span><strong>{s.price && total < FREE_SHIP ? pln(s.price) : 'gratis'}</strong>
                      </label>
                    ))}
                  </div>
                  {needsAddress && (
                    <div className="co__grid">
                      {ship === 'inpost-paczkomat'
                        ? <label className="co__full">Kod paczkomatu *<input name="locker" required placeholder="np. WIE01M" /></label>
                        : <>
                            <label className="co__full">Ulica i numer *<input name="street" required autoComplete="street-address" /></label>
                            <label>Kod pocztowy *<input name="zip" required pattern="[0-9]{2}-?[0-9]{3}" placeholder="98-300" autoComplete="postal-code" /></label>
                            <label>Miasto *<input name="city" required autoComplete="address-level2" /></label>
                          </>}
                    </div>
                  )}
                </fieldset>
              )}
              {!physical && <p className="co__info"><Icon name="check" size={18} /> Zamówienie bez wysyłki – voucher PDF / potwierdzenie szkolenia trafi na Twój e-mail, a termin szkolenia ustalimy telefonicznie.</p>}

              <fieldset>
                <legend className="h3">Płatność – Przelewy24</legend>
                <div className="opts">
                  {METHODS.map((m) => (
                    <label key={m.id} className={'opt' + (pay === m.id ? ' is-on' : '')}>
                      <input type="radio" name="pay" checked={pay === m.id} onChange={() => setPay(m.id)} />
                      <span>{m.label}<small className="muted">{m.sub}</small></span>
                    </label>
                  ))}
                </div>
              </fieldset>

              <label className="co__full">Uwagi do zamówienia<textarea name="notes" rows="3" placeholder="np. preferowany termin szkolenia" /></label>
              <label className="chk"><input type="checkbox" required /> Akceptuję <Link to="/regulamin" className="gold">regulamin sklepu</Link> i <Link to="/polityka-prywatnosci" className="gold">politykę prywatności</Link>. *</label>
            </div>

            <Summary ship={shipObj}>
              <ul className="sum__items">
                {items.map((x) => <li key={x.id}><span>{x.qty}× {x.name}</span><span>{pln(x.qty * x.price)}</span></li>)}
              </ul>
              <button className="btn btn--gold btn--block">Zamawiam i płacę<Icon name="arrow" size={18} /></button>
              <Link to="/koszyk" className="back"><Icon name="arrowL" size={16} /> Wróć do koszyka</Link>
            </Summary>
          </form>
        </div>
      </main>
    </>
  )
}

/* ---------------- POTWIERDZENIE ---------------- */
export function OrderDone() {
  const order = JSON.parse(sessionStorage.getItem('arizona-last-order') || 'null')
  return (
    <>
      <Seo title="Dziękujemy za zamówienie – Arizona Barber Shop" description="Potwierdzenie zamówienia." noindex />
      <main id="main" className="section done-wrap">
        <div className="container container--narrow">
          <Steps at={2} />
          <div className="done">
            <span className="done__ico"><Icon name="check" size={40} /></span>
            <h1 className="h1">Dzięki! Zamówienie przyjęte.</h1>
            {order ? (
              <>
                <p className="muted">Płatność przyjęta przez Przelewy24. Potwierdzenie wysłaliśmy na <strong>{order.email}</strong>.</p>
                <dl className="done__meta">
                  <div><dt>Numer zamówienia</dt><dd>{order.no}</dd></div>
                  <div><dt>Data</dt><dd>{order.date}</dd></div>
                  <div><dt>Płatność</dt><dd>{order.pay}</dd></div>
                  {order.ship && <div><dt>Dostawa</dt><dd>{order.ship}</dd></div>}
                  <div><dt>Suma</dt><dd className="gold">{pln(order.total)}</dd></div>
                </dl>
                <ul className="sum__items">{order.items.map((x) => <li key={x.id}><span>{x.qty}× {x.name}</span><span>{pln(x.qty * x.price)}</span></li>)}</ul>
              </>
            ) : <p className="muted">Szczegóły zamówienia znajdziesz w mailu.</p>}
            <div className="btn-row"><Btn to="/">Strona główna</Btn><Btn href={SITE.instagram} variant="outline">Obserwuj nas na IG</Btn></div>
            <p className="note">Makieta – płatność symulowana, nic nie zostało pobrane.</p>
          </div>
        </div>
      </main>
    </>
  )
}
