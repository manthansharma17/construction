import { Link } from 'react-router'
import { Mail, MapPin, Phone } from 'lucide-react'
import { nav } from '../../data/nav.js'
import { services } from '../../data/services.js'
import { site } from '../../data/site.js'
import { getIcon, WhatsApp } from '../../lib/icons.jsx'
import { telLink, waLink } from '../../lib/utils.js'
import Container from '../ui/Container.jsx'
import Logo from './Logo.jsx'

const heading = 'text-eyebrow font-semibold uppercase text-white/50'
const link = 'text-white/80 transition-colors hover:text-white'

export default function Footer() {
  const { address } = site
  return (
    <footer className="on-dark bg-ink pt-20 pb-24 text-small text-white md:pb-10">
      <Container>
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.4fr]">
          <div>
            <Logo />
            <p className="mt-6 max-w-xs text-white/60">{site.description}</p>
            <ul className="mt-8 flex gap-2">
              {site.social.map((s) => {
                const Icon = getIcon(s.icon)
                return (
                  <li key={s.label}>
                    <a href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label} className="grid size-10 place-items-center rounded-full border border-white/15 transition-colors hover:border-accent hover:text-accent">
                      <Icon aria-hidden="true" className="size-4" />
                    </a>
                  </li>
                )
              })}
            </ul>
          </div>
          <div>
            <h2 className={heading}>Services</h2>
            <ul className="mt-6 space-y-3">
              {services.map((s) => (
                <li key={s.slug}><Link to={`/services/${s.slug}`} className={link}>{s.title}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className={heading}>Company</h2>
            <ul className="mt-6 space-y-3">
              {nav.map((item) => (
                <li key={item.to}><Link to={item.to} className={link}>{item.label}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className={heading}>Visit or call</h2>
            <address className="mt-6 space-y-4 not-italic">
              <p className="flex gap-3 text-white/80">
                <MapPin aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-accent" />
                {address.street}, {address.city}, {address.region} {address.postalCode}
              </p>
              <a href={telLink(site.phone)} className={`flex gap-3 ${link}`}>
                <Phone aria-hidden="true" className="size-4 text-accent" />
                {site.phoneDisplay}
              </a>
              <a href={waLink(site.whatsapp, site.whatsappMessage)} target="_blank" rel="noopener noreferrer" className={`flex gap-3 ${link}`}>
                <WhatsApp aria-hidden="true" className="size-4 text-accent" />
                WhatsApp us
              </a>
              <a href={`mailto:${site.email}`} className={`flex gap-3 ${link}`}>
                <Mail aria-hidden="true" className="size-4 text-accent" />
                {site.email}
              </a>
            </address>
            <p className="mt-4 text-white/50">{site.hours}</p>
          </div>
        </div>
        <div className="mt-16 flex flex-col gap-4 border-t border-white/10 pt-8 text-white/50 md:flex-row md:justify-between">
          <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
          <p>{site.address.city}, India</p>
        </div>
      </Container>
    </footer>
  )
}
