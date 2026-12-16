// Katalog sklepu = produkty WooCommerce. Każdy produkt ma podstronę /sklep/:slug (single product).
// Kategorie = kategorie produktów WooCommerce.
import { trainings, business, products, VOUCHERS, COSMETICS_LIVE, img } from './data'

export const slugify = (t) => t.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/ł/g, 'l').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
export const toNum = (s) => Number(String(s).replace(/[^0-9,]/g, '').replace(',', '.')) || 0

const trainImgs = ['DSC03784', 'DSC03808', 'DSC03776', 'DSC03811', 'DSC03768', 'DSC03822', 'DSC03802', 'DSC03814']

export const CATS = [
  { id: 'szkolenia', label: 'Szkolenia barberskie', short: 'Szkolenia' },
  { id: 'beauty-business', label: 'Beauty Business', short: 'Beauty Business' },
  { id: 'vouchery', label: 'Vouchery', short: 'Vouchery' },
  { id: 'ksiazki', label: 'Książki', short: 'Książki' },
  { id: 'kosmetyki', label: 'Kosmetyki', short: 'Kosmetyki' },
]

const INFO = {
  szkolenia: ['Termin ustalamy telefonicznie po zakupie', 'Szkolenie w Arizona Barber Shop w Wieluniu', 'Pracujesz na modelach, a trener koryguje każdy ruch', 'Faktura VAT na firmę'],
  'beauty-business': ['Termin ustalamy po zakupie', 'Prowadzi Alan – założyciel Arizony', 'Online lub stacjonarnie – zależnie od usługi', 'Faktura VAT na firmę'],
  vouchery: ['E-voucher PDF na maila od razu po opłaceniu', 'Ważny 6 miesięcy', 'Do wykorzystania w Wieluniu i Praszce', 'Możesz wpisać imię obdarowanego'],
  ksiazki: ['Współautor: Alan – założyciel Arizony', 'Wysyłka InPost lub odbiór w salonie', 'Darmowa dostawa od 200 zł', 'Faktura VAT na życzenie'],
  kosmetyki: ['Te same kosmetyki, których używamy na fotelu', 'Wysyłka InPost lub odbiór w salonie', `Darmowa dostawa od 200 zł`, 'Dostępne od stycznia'],
}

const DESC = {
  szkolenia: 'Szkolenie w Arizona Academy prowadzone przez praktyków, którzy na co dzień pracują w jednym z największych barbershopów w Polsce. Mała grupa, dużo praktyki i korekta błędów na bieżąco – wracasz do salonu z techniką, którą możesz wdrożyć od razu.',
  'beauty-business': 'Wiedza z budowy Arizony – od jednego fotela do dwóch salonów, 15 barberów i 600 m². Konkretnie o zespole, cenniku, marketingu i rentowności. Bez teorii z książek.',
  vouchery: 'Voucher do Arizona Barber Shop to prezent, który trafia – strzyżenie, combo albo dowolna kwota do wykorzystania na usługi w Wieluniu lub Praszce.',
  ksiazki: '„Poranne nawyki zwycięzców” – książka o porannych rytuałach i nawykach, które budują skuteczność i sukces. Jednym ze współautorów jest Alan, założyciel Arizona Barber Shop.',
  kosmetyki: 'Kosmetyki, których używamy na co dzień w Arizonie. Pełna oferta sklepu rusza w styczniu – do tego czasu kupisz je na miejscu w salonie.',
}

const voucherImgs = { strzyzenie: 'voucher-card', combo: 'voucher-1', kwota: 'voucher-2' }

export const catalog = [
  ...trainings.map((t, k) => {
    const name = `${t.title} – ${t.tag.split(' · ')[0]}`
    return { slug: 'szkolenie-' + slugify(t.title.replace('Szkolenie ', '') + ' ' + t.tag.split(' · ')[0]), name, cat: 'szkolenia', meta: t.tag, text: t.text, price: toNum(t.price), unit: t.unit, img: img(trainImgs[k]), featured: t.featured }
  }),
  ...business.filter((b) => !b.wide).map((b) => ({ slug: slugify(b.title), name: b.title, cat: 'beauty-business', meta: 'Beauty Business', text: b.text, price: toNum(b.price), old: b.old ? toNum(b.old) : null, unit: b.unit, img: b.img })),
  ...VOUCHERS.map((v) => ({ slug: 'voucher-' + slugify(v.name), name: `Voucher – ${v.name}`, cat: 'vouchery', meta: 'E-voucher PDF', text: v.price ? `Voucher na usługę: ${v.name.toLowerCase()}.` : `Wybierz kwotę od ${v.min} zł – obdarowany sam zdecyduje, na co ją wyda.`, price: v.price ?? v.min, from: !v.price, min: v.min, voucher: v.id, img: img(voucherImgs[v.id]) })),
  // zdjęcie robocze od Alana → docelowo zdjęcie od Zuzy
  { slug: 'poranne-nawyki-zwyciezcow', name: 'Poranne nawyki zwycięzców', brand: 'Książka', book: true, cat: 'ksiazki', meta: 'Książka · współautor: Alan', text: 'Książka o porannych nawykach ludzi sukcesu. Współautorem jest Alan – założyciel Arizony.', price: 159, ship: true },
  ...products.map((p) => ({ slug: p.id, name: p.name, brand: p.brand, cat: 'kosmetyki', meta: p.meta, text: `${p.name}, ${p.meta}.`, price: p.price, soon: !COSMETICS_LIVE, ship: true })),
].map((p) => ({ ...p, id: p.slug, catLabel: CATS.find((c) => c.id === p.cat).label, info: INFO[p.cat], desc: DESC[p.cat] }))

export const bySlug = (s) => catalog.find((p) => p.slug === s)
export const productUrl = (p) => `/sklep/${p.slug}`
// pozycja koszyka (cat 'Kosmetyki' włącza dostawę w kasie)
export const cartItem = (p) => ({ id: p.id, name: p.name, brand: p.brand, price: p.price, img: p.img, meta: p.meta, cat: p.cat === 'kosmetyki' ? 'Kosmetyki' : p.catLabel, url: productUrl(p), ship: !!p.ship })
