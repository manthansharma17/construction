import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { pages } from '../../src/data/pages.js'
import { findService, services } from '../../src/data/services.js'
import { renderRoute } from '../sections/helpers.jsx'

test('About page has its own title, a breadcrumb, and the track record band', async () => {
  renderRoute('/about')
  expect(await screen.findByRole('heading', { level: 1, name: pages.about.title })).toBeInTheDocument()
  const crumbs = screen.getByRole('navigation', { name: /breadcrumb/i })
  expect(within(crumbs).getByRole('link', { name: 'Home' })).toHaveAttribute('href', '/')
  expect(screen.getByRole('region', { name: /our track record/i })).toBeInTheDocument()
})

test('Services page lists every service', async () => {
  renderRoute('/services')
  expect(await screen.findByRole('heading', { level: 1, name: pages.services.title })).toBeInTheDocument()
  const grid = screen.getByRole('region', { name: 'Services' })
  for (const s of services) {
    expect(within(grid).getByRole('link', { name: new RegExp(s.title) })).toHaveAttribute('href', `/services/${s.slug}`)
  }
})

test('a service page shows its features and opens the estimate with that service chosen', async () => {
  const user = userEvent.setup()
  const interiors = findService('interiors')
  renderRoute('/services/interiors')
  expect(await screen.findByRole('heading', { level: 1, name: interiors.title })).toBeInTheDocument()
  for (const f of interiors.features) expect(screen.getByText(f)).toBeInTheDocument()

  await user.click(screen.getByRole('button', { name: `Get estimate for ${interiors.title}` }))
  const dialog = screen.getByRole('dialog', { name: /free estimate/i })
  expect(within(dialog).getByLabelText('Service')).toHaveValue('interiors')
})

test('a service page answers its own questions', async () => {
  const interiors = findService('interiors')
  renderRoute('/services/interiors')
  expect(await screen.findByRole('button', { name: interiors.faqs[0].q })).toBeInTheDocument()
})

test('an unknown service slug shows the not found page', async () => {
  renderRoute('/services/foo')
  expect(await screen.findByRole('heading', { level: 1, name: /page not found/i })).toBeInTheDocument()
})
