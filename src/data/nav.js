import { services } from './services.js'

export const nav = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  {
    label: 'Services',
    to: '/services',
    children: services.map((s) => ({ label: s.title, to: `/services/${s.slug}`, description: s.tagline, icon: s.icon })),
  },
  { label: 'Projects', to: '/projects' },
  { label: 'Contact', to: '/contact' },
]
