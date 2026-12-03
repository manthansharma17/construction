import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { pages } from '../../src/data/pages.js'
import { projects } from '../../src/data/projects.js'
import { site } from '../../src/data/site.js'
import { renderRoute } from '../sections/helpers.jsx'

test('Projects page lists every project', async () => {
  renderRoute('/projects')
  expect(await screen.findByRole('heading', { level: 1, name: pages.projects.title })).toBeInTheDocument()
  const grid = screen.getByRole('region', { name: 'Projects' })
  for (const p of projects) {
    expect(within(grid).getByRole('link', { name: p.title })).toHaveAttribute('href', `/projects/${p.slug}`)
  }
})

test('a project page shows its facts and links to the next project', async () => {
  const [first, second] = projects
  renderRoute(`/projects/${first.slug}`)
  expect(await screen.findByRole('heading', { level: 1, name: first.title })).toBeInTheDocument()
  const facts = screen.getByRole('list', { name: /project facts/i })
  expect(within(facts).getByText(first.location)).toBeInTheDocument()
  expect(within(facts).getByText(first.area)).toBeInTheDocument()
  expect(screen.getByRole('link', { name: new RegExp(`next project.*${second.title}`, 'i') })).toHaveAttribute('href', `/projects/${second.slug}`)
})

test('the last project links back to the first', async () => {
  const last = projects.at(-1)
  renderRoute(`/projects/${last.slug}`)
  expect(await screen.findByRole('link', { name: new RegExp(`next project.*${projects[0].title}`, 'i') })).toBeInTheDocument()
})

test('project gallery photos open in a lightbox', async () => {
  const user = userEvent.setup()
  const [first] = projects
  renderRoute(`/projects/${first.slug}`)
  await user.click(await screen.findByRole('button', { name: `Open photo 1 of ${first.gallery.length}` }))
  expect(screen.getByRole('dialog', { name: first.title })).toBeInTheDocument()
})

test('an unknown project slug shows the not found page', async () => {
  renderRoute('/projects/foo')
  expect(await screen.findByRole('heading', { level: 1, name: /page not found/i })).toBeInTheDocument()
})

test('Contact page has an inline estimate form, contact details and a map', async () => {
  const user = userEvent.setup()
  renderRoute('/contact')
  expect(await screen.findByRole('heading', { level: 1, name: pages.contact.title })).toBeInTheDocument()
  expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
  expect(screen.getByLabelText('Phone')).toBeInTheDocument()
  const details = screen.getByRole('region', { name: /contact details/i })
  expect(within(details).getByRole('link', { name: site.phoneDisplay })).toHaveAttribute('href', `tel:+91${site.phone}`)
  expect(within(details).getByRole('link', { name: site.email })).toHaveAttribute('href', `mailto:${site.email}`)
  expect(screen.getByRole('link', { name: /open in google maps/i })).toHaveAttribute('href', expect.stringContaining('google.com/maps'))
  expect(screen.queryByTitle(/map/i)).not.toBeInTheDocument()
  await user.click(screen.getByRole('button', { name: /show map/i }))
  expect(screen.getByTitle(/map/i)).toHaveAttribute('src', expect.stringContaining('output=embed'))
})
