// Podstrona /zespol – barberzy (z rezerwacją Booksy) + cała ekipa Arizony.
import { useState } from 'react'
import { Link } from 'react-router-dom'
import Seo, { breadcrumbSchema } from '../components/Seo'
import { PageHero, Btn, SectionHead } from '../components/ui'
import { BeautyVisionBand, BookingBand, bookFor } from '../components/blocks'
import Icon from '../Icon'
import { team, barberki, img, SITE } from '../data'

const ALL = [...team, ...barberki]

const FILTERS = ['Wszyscy', 'Wieluń', 'Praszka']

export function TeamPage() {
  const [city, setCity] = useState('Wszyscy')
  const list = city === 'Wszyscy' ? ALL : ALL.filter((p) => p.where.includes(city))
  const c = [{ name: 'O Arizonie', href: '/o-arizonie' }, { name: 'Zespół', href: '/zespol' }]
  return (
    <>
      <Seo title="Zespół – barberzy Arizona Barber Shop Wieluń i Praszka"
        description="Poznaj 15 barberów i barberek Arizony – Alan, Łukasz, Dawid, Franek, Kosta i ekipa. Umów się online przez Booksy do wybranego barbera w Wieluniu lub Praszce."
        schema={[breadcrumbSchema(c), { '@type': 'ItemList', name: 'Barberzy Arizona Barber Shop', itemListElement: ALL.map((p, i) => ({
          '@type': 'ListItem', position: i + 1, item: { '@type': 'Person', name: p.name, jobTitle: p.role, image: SITE.url + p.img, worksFor: { '@type': 'BarberShop', name: SITE.name } } })) }]} />
      <PageHero over="Zespół Arizony" title="Poznaj ekspertów." crumbs={c} img={img('DSC07282')}
        text="Barberzy i barberki z pasją, którzy tworzą klimat Arizony. Wybierz swojego barbera i umów się online." />
      <main id="main">
        <section className="section">
          <div className="container">
            <div className="tp__head">
              <SectionHead over={`${ALL.length} barberów i barberek`} title="Wybierz swojego barbera." />
              <div className="chips" role="tablist" aria-label="Salon">
                {FILTERS.map((f) => <button key={f} role="tab" aria-selected={city === f} className={'chip' + (city === f ? ' is-on' : '')} onClick={() => setCity(f)}>{f}</button>)}
              </div>
            </div>
            <div className="tp__grid">
              {list.map((p) => (
                <article className="tp" key={p.name}>
                  <figure className="person"><img src={p.img} alt={`${p.name} – ${p.role.toLowerCase()} Arizona Barber Shop ${p.where.join(' i ')}`} loading="lazy" /></figure>
                  <div className="tp__body">
                    <h3 className="tp__name">{p.name}</h3>
                    <p className="tp__role">{p.role}</p>
                    <p className="person__where"><Icon name="pin" size={12} /> {p.where.join(' · ')}</p>
                    <div className="tp__book">
                      {(city === 'Wszyscy' ? p.where : [city]).map((w) => (
                        <a key={w} className="btn btn--outline-gold btn--sm" href={bookFor(p, w)} target="_blank" rel="noopener">Umów u {p.gen}{p.where.length > 1 && city === 'Wszyscy' ? ` · ${w}` : ''}<Icon name="calendar" size={14} /></a>
                      ))}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
        <BeautyVisionBand />
        <section className="section tp__join">
          <div className="container split">
            <div className="split__img"><img src={img('DSC03776')} alt="Barber Arizony przy pracy" loading="lazy" /></div>
            <div>
              <SectionHead over="Kariera" title="Dołącz do ekipy." text="Szukamy barberów z pasją – doświadczonych i tych, którzy chcą się uczyć w Arizona Academy." />
              <div className="btn-row"><Btn to="/zostan-barberem">Zostań barberem</Btn><Btn to="/szkolenia-barberskie" variant="outline">Szkolenia</Btn></div>
            </div>
          </div>
        </section>
        <BookingBand />
      </main>
    </>
  )
}
