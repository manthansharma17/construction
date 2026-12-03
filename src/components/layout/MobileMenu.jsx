import { useEffect } from 'react'
import { Link, NavLink, useLocation } from 'react-router'
import { Phone } from 'lucide-react'
import { nav } from '../../data/nav.js'
import { site } from '../../data/site.js'
import { WhatsApp } from '../../lib/icons.jsx'
import { useQuote } from '../../lib/quote.jsx'
import { cn, telLink, waLink } from '../../lib/utils.js'
import Button from '../ui/Button.jsx'
import Modal from '../ui/Modal.jsx'

export default function MobileMenu({ open, onClose }) {
  const { pathname } = useLocation()
  const { open: openQuote } = useQuote()

  useEffect(() => onClose(), [pathname]) // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <Modal open={open} onClose={onClose} title="Menu" hideTitle fullscreen className="flex flex-col">
      <nav aria-label="Mobile" className="flex-1">
        <ul className="divide-y divide-line border-y border-line">
          {nav.map((item) => (
            <li key={item.to}>
              <NavLink to={item.to} end={item.to === '/'} className={({ isActive }) => cn('block py-4 text-h3 font-semibold', isActive && 'text-stone')}>
                {item.label}
              </NavLink>
              {item.children && (
                <ul className="grid grid-cols-2 gap-x-4 gap-y-2 pb-4">
                  {item.children.map((child) => (
                    <li key={child.to}>
                      <Link to={child.to} className="block py-1 text-small text-stone">{child.label}</Link>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          ))}
        </ul>
      </nav>
      <div className="mt-8 grid gap-4">
        <Button size="lg" onClick={() => { onClose(); openQuote() }}>Get Estimate</Button>
        <div className="grid grid-cols-2 gap-4">
          <Button href={telLink(site.phone)} variant="outline" icon={Phone} iconPosition="left">Call</Button>
          <Button href={waLink(site.whatsapp, site.whatsappMessage)} variant="outline" icon={WhatsApp} iconPosition="left">WhatsApp</Button>
        </div>
      </div>
    </Modal>
  )
}
