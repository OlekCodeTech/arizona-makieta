import Seo, { orgSchema, barberSchema } from '../components/Seo'
import { LocationCards } from '../components/ui'
import { HomeHero, Tiles, Experience, History, Team, BookingBand, AcademyBand, TrichoBand, ShopBanner, Voucher, SocialStrip, Knowledge } from '../components/blocks'
import { locations, SITE } from '../data'

export default function Home() {
  return (
    <>
      <Seo
        title="Barber Wieluń i Praszka – Arizona Barber Shop"
        description="Arizona Barber Shop – barber w Wieluniu i Praszce. Strzyżenie męskie, broda, smash burger, bar i szkolenia barberskie. Umów wizytę online przez Booksy."
        schema={[
          orgSchema(),
          { '@type': 'WebSite', '@id': SITE.url + '/#web', url: SITE.url, name: SITE.name, inLanguage: 'pl-PL' },
          ...locations.map(barberSchema),
        ]}
      />
      <HomeHero />
      <main id="main">
        <Tiles />
        <AcademyBand />
        <Experience />
        <History />
        <Team />
        <BookingBand />
        <TrichoBand />
        <ShopBanner />
        <Voucher />
        <SocialStrip />
        <Knowledge />
        <LocationCards />
      </main>
    </>
  )
}
