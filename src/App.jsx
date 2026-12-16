import { Routes, Route } from 'react-router-dom'
import { Header, Footer, ScrollToTop, MiniCart } from './components/ui'
import { Cart, Checkout, OrderDone } from './pages/Checkout'
import { Shop, Product } from './pages/Shop'
import { TeamPage } from './pages/TeamPage'
import { BarMenu } from './pages/BarMenu'
import Home from './pages/Home'
import { About, Services, Location, Trainings, Join, Business, Hair, Bar, Gallery, Vouchers, Blog, Post, Contact, Legal, NotFound } from './pages/Pages'

// Struktura URL = docelowa struktura w WordPress (permalinki /%postname%/)
export default function App() {
  return (
    <>
      <a href="#main" className="skip">Przejdź do treści</a>
      <ScrollToTop />
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/o-arizonie" element={<About />} />
        <Route path="/zespol" element={<TeamPage />} />
        <Route path="/uslugi" element={<Services />} />
        <Route path="/barber-wielun" element={<Location city="Wieluń" />} />
        <Route path="/barber-praszka" element={<Location city="Praszka" />} />
        <Route path="/szkolenia-barberskie" element={<Trainings />} />
        <Route path="/zostan-barberem" element={<Join />} />
        <Route path="/beauty-business" element={<Business />} />
        <Route path="/odzyskaj-wlosy" element={<Hair />} />
        <Route path="/arizona-bar" element={<Bar />} />
        <Route path="/arizona-bar/menu" element={<BarMenu />} />
        <Route path="/galeria" element={<Gallery />} />
        <Route path="/sklep" element={<Shop />} />
        <Route path="/sklep/:slug" element={<Product />} />
        <Route path="/vouchery" element={<Vouchers />} />
        <Route path="/koszyk" element={<Cart />} />
        <Route path="/zamowienie" element={<Checkout />} />
        <Route path="/zamowienie/potwierdzenie" element={<OrderDone />} />
        <Route path="/strefa-wiedzy" element={<Blog />} />
        <Route path="/strefa-wiedzy/:slug" element={<Post />} />
        <Route path="/kontakt" element={<Contact />} />
        <Route path="/polityka-prywatnosci" element={<Legal title="Polityka prywatności" />} />
        <Route path="/regulamin" element={<Legal title="Regulamin sklepu" />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
      <MiniCart />
    </>
  )
}
