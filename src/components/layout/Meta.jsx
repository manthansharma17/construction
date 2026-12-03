import { useLocation } from 'react-router'
import { hero, site } from '../../data/site.js'

const absolute = (path) => new URL(path, site.url).href

export default function Meta({ title, description = site.description, image = hero.slides[0].image.src, noindex = false }) {
  const { pathname } = useLocation()
  const full = title ? `${title} · ${site.name}` : `${site.name} — ${site.tagline}, ${site.city}`

  return (
    <>
      <title>{full}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={absolute(pathname)} />
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content={site.name} />
      <meta property="og:title" content={full} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={absolute(pathname)} />
      <meta property="og:image" content={absolute(image)} />
      <meta name="twitter:card" content="summary_large_image" />
      {noindex && <meta name="robots" content="noindex" />}
    </>
  )
}

export function BusinessSchema() {
  const { address } = site
  const data = {
    '@context': 'https://schema.org',
    '@type': 'GeneralContractor',
    name: site.name,
    description: site.description,
    url: site.url,
    telephone: `+91${site.phone}`,
    email: site.email,
    image: absolute(hero.slides[0].image.src),
    address: {
      '@type': 'PostalAddress',
      streetAddress: address.street,
      addressLocality: address.city,
      addressRegion: address.region,
      postalCode: address.postalCode,
      addressCountry: address.country,
    },
    areaServed: site.city,
    openingHours: site.hoursSchema,
    sameAs: site.social.map((s) => s.href),
  }
  return <script type="application/ld+json" data-schema="business">{JSON.stringify(data)}</script>
}
