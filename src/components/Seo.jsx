import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { SITE } from '../data'

// W WordPressie to robi Rank Math / Yoast + wp_head(). Tu odwzorowujemy to samo,
// żeby makieta miała docelowe title, description, canonical, OG i JSON-LD.
function setMeta(attr, key, content) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`)
  if (!el) { el = document.createElement('meta'); el.setAttribute(attr, key); document.head.appendChild(el) }
  el.setAttribute('content', content)
}

export default function Seo({ title, description, image = import.meta.env.BASE_URL + 'img/DSC07310-2.jpg', schema = [], noindex = false }) {
  const { pathname } = useLocation()
  useEffect(() => {
    const url = SITE.url + (pathname === '/' ? '/' : pathname.replace(/\/?$/, '/'))
    document.title = title
    setMeta('name', 'description', description)
    setMeta('name', 'robots', (noindex || import.meta.env.VITE_PREVIEW) ? 'noindex,follow' : 'index,follow,max-image-preview:large')
    setMeta('property', 'og:type', 'website')
    setMeta('property', 'og:locale', 'pl_PL')
    setMeta('property', 'og:site_name', SITE.name)
    setMeta('property', 'og:title', title)
    setMeta('property', 'og:description', description)
    setMeta('property', 'og:url', url)
    setMeta('property', 'og:image', SITE.url + image)
    setMeta('name', 'twitter:card', 'summary_large_image')

    let link = document.head.querySelector('link[rel="canonical"]')
    if (!link) { link = document.createElement('link'); link.rel = 'canonical'; document.head.appendChild(link) }
    link.href = url

    document.head.querySelectorAll('script[data-seo]').forEach((s) => s.remove())
    ;[].concat(schema).filter(Boolean).forEach((obj) => {
      const s = document.createElement('script')
      s.type = 'application/ld+json'; s.dataset.seo = '1'
      s.textContent = JSON.stringify({ '@context': 'https://schema.org', ...obj })
      document.head.appendChild(s)
    })
  }, [title, description, pathname])
  return null
}

// ---------- Generatory schema.org ----------
export const orgSchema = () => ({
  '@type': 'Organization', '@id': SITE.url + '/#org', name: SITE.name, url: SITE.url,
  logo: SITE.url + '/logo.png', sameAs: [SITE.instagram, SITE.facebook, SITE.tiktok],
})

export const barberSchema = (loc) => ({
  '@type': 'BarberShop', '@id': SITE.url + loc.slug + '/#shop',
  name: `${SITE.name} ${loc.city}`, url: SITE.url + loc.slug + '/', image: SITE.url + loc.img,
  telephone: loc.phone.startsWith('+') ? loc.phone : undefined, email: SITE.email, priceRange: '$$',
  address: { '@type': 'PostalAddress', streetAddress: loc.street, postalCode: loc.zip, addressLocality: loc.city, addressCountry: 'PL' },
  openingHoursSpecification: loc.schemaHours, parentOrganization: { '@id': SITE.url + '/#org' },
  potentialAction: { '@type': 'ReserveAction', target: loc.booksy },
})

export const breadcrumbSchema = (items) => ({
  '@type': 'BreadcrumbList',
  itemListElement: [{ name: 'Strona główna', href: '/' }, ...items].map((it, i) => ({
    '@type': 'ListItem', position: i + 1, name: it.name, item: SITE.url + it.href,
  })),
})

export const faqSchema = (faq) => ({
  '@type': 'FAQPage',
  mainEntity: faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
})

export const courseSchema = (t) => ({
  '@type': 'Course', name: `${t.title} (${t.tag})`, description: t.text,
  provider: { '@id': SITE.url + '/#org' },
  offers: { '@type': 'Offer', price: t.price.replace(/\D/g, ''), priceCurrency: 'PLN', category: 'Paid' },
  hasCourseInstance: { '@type': 'CourseInstance', courseMode: 'onsite', location: 'Wieluń' },
})
