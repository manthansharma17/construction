import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router'
import { ChevronDown, Menu, Phone } from 'lucide-react'
import { nav } from '../../data/nav.js'
import { site } from '../../data/site.js'
import { useScrollDirection } from '../../hooks/useScrollDirection.js'
import { getIcon } from '../../lib/icons.jsx'
import { useQuote } from '../../lib/quote.jsx'
import { cn, telLink } from '../../lib/utils.js'
import Button from '../ui/Button.jsx'
import Container from '../ui/Container.jsx'
import Logo from './Logo.jsx'
import MobileMenu from './MobileMenu.jsx'

const linkClass = ({ isActive }) =>
  cn(
    'relative py-2 text-small font-medium transition-colors after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:origin-left after:bg-accent after:transition-transform after:duration-300 after:ease-out-expo',
    isActive ? 'after:scale-x-100' : 'after:scale-x-0 hover:after:scale-x-100',
  )

function Dropdown({ item }) {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  const wrapper = useRef(null)

  useEffect(() => setOpen(false), [pathname])

  return (
    <div
      ref={wrapper}
      className="relative"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onBlur={(e) => !wrapper.current.contains(e.relatedTarget) && setOpen(false)}
      onKeyDown={(e) => e.key === 'Escape' && setOpen(false)}
    >
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        className={cn(linkClass({ isActive: pathname.startsWith(item.to) }), 'flex items-center gap-1')}
      >
        {item.label}
        <ChevronDown aria-hidden="true" className={cn('size-4 transition-transform duration-300', open && 'rotate-180')} />
      </button>
      <div
        className={cn(
          'absolute top-full left-1/2 w-[34rem] -translate-x-1/2 pt-4 transition-[opacity,transform] duration-300 ease-out-expo',
          open ? 'visible translate-y-0 opacity-100' : 'invisible translate-y-2 opacity-0',
        )}
      >
        <div className="grid grid-cols-2 gap-1 rounded-card bg-white p-2 text-ink shadow-card ring-1 ring-line">
          {item.children.map((child) => {
            const Icon = getIcon(child.icon)
            return (
              <Link key={child.to} to={child.to} className="flex gap-4 rounded-lg p-4 transition-colors hover:bg-paper">
                <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-accent">
                  <Icon aria-hidden="true" className="size-5" />
                </span>
                <span>
                  <span className="block text-small font-semibold">{child.label}</span>
                  <span className="mt-1 block text-small text-stone">{child.description}</span>
                </span>
              </Link>
            )
          })}
          <Link to={item.to} className="col-span-2 rounded-lg bg-paper p-4 text-small font-semibold transition-colors hover:bg-line/60">
            All services →
          </Link>
        </div>
      </div>
    </div>
  )
}

export default function Navbar() {
  const { pathname } = useLocation()
  const { direction, scrolled } = useScrollDirection()
  const { open: openQuote } = useQuote()
  const [menuOpen, setMenuOpen] = useState(false)
  const solid = scrolled || pathname !== '/'
  const hidden = scrolled && direction === 'down' && !menuOpen

  return (
    <header
      className={cn(
        'sticky top-0 z-50 transition-[transform,background-color,box-shadow] duration-300 ease-out-expo',
        solid ? 'bg-white text-ink shadow-nav' : 'bg-transparent text-white',
        hidden && '-translate-y-full',
      )}
    >
      <Container className="flex h-16 items-center justify-between gap-8 md:h-20">
        <Logo />
        <nav aria-label="Main" className="hidden items-center gap-8 lg:flex">
          {nav.map((item) =>
            item.children ? (
              <Dropdown key={item.to} item={item} />
            ) : (
              <NavLink key={item.to} to={item.to} end={item.to === '/'} className={linkClass}>
                {item.label}
              </NavLink>
            ),
          )}
        </nav>
        <div className="flex items-center gap-4">
          <a href={telLink(site.phone)} className="hidden items-center gap-2 text-small font-semibold xl:flex">
            <Phone aria-hidden="true" className="size-4" />
            {site.phoneDisplay}
          </a>
          <div className="hidden md:block">
            <Button onClick={openQuote}>Get Estimate</Button>
          </div>
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
            className="-mr-2 grid size-11 place-items-center rounded-full transition-colors hover:bg-ink/5 lg:hidden"
          >
            <Menu aria-hidden="true" className="size-6" />
          </button>
        </div>
      </Container>
      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </header>
  )
}
