// Koszyk makiety – zachowuje się jak WooCommerce (w WP: WooCommerce + bramka Przelewy24).
// Stan trzymany w localStorage, żeby przetrwał przejścia między stronami i odświeżenie.
import { createContext, useContext, useEffect, useState, useCallback } from 'react'

const KEY = 'arizona-cart-v1'
const Ctx = createContext(null)

export const pln = (n) => {
  const v = Math.round(Number(n) * 100) / 100
  const [i, d] = v.toFixed(v % 1 ? 2 : 0).split('.')
  return `${i.replace(/\B(?=(\d{3})+(?!\d))/g, '\u00a0')}${d ? ',' + d : ''} zł`
}
export const toNum = (s) => Number(String(s).replace(/[^0-9,]/g, '').replace(',', '.')) || 0

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => {
    try { return JSON.parse(localStorage.getItem(KEY)) || [] } catch { return [] }
  })
  const [toast, setToast] = useState(null)
  const [open, setOpen] = useState(false)

  useEffect(() => { localStorage.setItem(KEY, JSON.stringify(items)) }, [items])
  useEffect(() => { if (!toast) return; const t = setTimeout(() => setToast(null), 3500); return () => clearTimeout(t) }, [toast])

  const add = useCallback((p, qty = 1) => {
    setItems((list) => {
      const i = list.findIndex((x) => x.id === p.id)
      if (i >= 0) return list.map((x, k) => (k === i ? { ...x, qty: x.qty + qty } : x))
      return [...list, { id: p.id, name: p.name, brand: p.brand, price: p.price, img: p.img, meta: p.meta, cat: p.cat, url: p.url, ship: p.ship, qty }]
    })
    setToast(p.name)
    setOpen(true)
  }, [])
  const setQty = (id, qty) => setItems((l) => l.map((x) => (x.id === id ? { ...x, qty: Math.max(1, Math.min(99, qty)) } : x)))
  const remove = (id) => setItems((l) => l.filter((x) => x.id !== id))
  const clear = () => setItems([])

  const count = items.reduce((s, x) => s + x.qty, 0)
  const total = items.reduce((s, x) => s + x.qty * x.price, 0)

  return <Ctx.Provider value={{ items, add, setQty, remove, clear, count, total, toast, open, setOpen }}>{children}</Ctx.Provider>
}

export const useCart = () => useContext(Ctx)
