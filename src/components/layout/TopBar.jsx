import { useLocation } from 'react-router'
import { Clock, Mail, Phone } from 'lucide-react'
import { site } from '../../data/site.js'
import { telLink } from '../../lib/utils.js'
import Container from '../ui/Container.jsx'

export default function TopBar() {
  const { pathname } = useLocation()
  if (pathname === '/') return null

  return (
    <div className="hidden bg-ink text-small text-white/70 md:block">
      <Container className="flex h-10 items-center justify-between gap-8">
        <p className="flex items-center gap-2">
          <Clock aria-hidden="true" className="size-4 text-accent" />
          {site.hours}
        </p>
        <div className="flex items-center gap-8">
          <a href={`mailto:${site.email}`} className="flex items-center gap-2 transition-colors hover:text-white">
            <Mail aria-hidden="true" className="size-4 text-accent" />
            {site.email}
          </a>
          <a href={telLink(site.phone)} className="flex items-center gap-2 font-medium text-white">
            <Phone aria-hidden="true" className="size-4 text-accent" />
            {site.phoneDisplay}
          </a>
        </div>
      </Container>
    </div>
  )
}
