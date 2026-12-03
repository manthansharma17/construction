import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Testimonials from '../../src/components/sections/Testimonials.jsx'
import FAQ from '../../src/components/sections/FAQ.jsx'
import FinalCTA from '../../src/components/sections/FinalCTA.jsx'
import { faqs } from '../../src/data/faqs.js'
import { testimonials } from '../../src/data/testimonials.js'
import { renderRoute, renderWithShell } from './helpers.jsx'

test('Testimonials renders every quote with an accessible rating', () => {
  renderWithShell(<Testimonials />)
  expect(screen.getAllByRole('blockquote')).toHaveLength(testimonials.length)
  expect(screen.getAllByRole('img', { name: /rated 5 out of 5/i })).toHaveLength(testimonials.length)
})

test('FAQ renders each question and FAQPage structured data', () => {
  const { container } = renderWithShell(<FAQ />)
  for (const f of faqs) expect(screen.getByRole('button', { name: f.q })).toBeInTheDocument()
  const ld = JSON.parse(container.querySelector('script[type="application/ld+json"]').textContent)
  expect(ld['@type']).toBe('FAQPage')
  expect(ld.mainEntity).toHaveLength(faqs.length)
})

test('FinalCTA opens the quote dialog', async () => {
  const user = userEvent.setup()
  renderWithShell(<FinalCTA />)
  await user.click(screen.getByRole('button', { name: /get estimate/i }))
  expect(screen.getByRole('dialog')).toBeInTheDocument()
})

test('Home renders all sections in the agreed order', async () => {
  renderRoute('/')
  await screen.findByRole('heading', { level: 1 })
  const ids = [...document.querySelectorAll('main section')].map((s) => s.getAttribute('aria-labelledby') ?? s.getAttribute('aria-label'))
  expect(ids).toEqual([
    'hero-title', 'Our track record', 'pillars-title', 'about-title', 'services-title', 'process-title',
    'projects-title', 'partners-title', 'comparison-title', 'tech-title', 'testimonials-title', 'faq-title', 'cta-title',
  ])
})
