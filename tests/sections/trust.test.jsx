import { screen, within } from '@testing-library/react'
import Partners from '../../src/components/sections/Partners.jsx'
import Comparison from '../../src/components/sections/Comparison.jsx'
import TechShowcase from '../../src/components/sections/TechShowcase.jsx'
import { comparison, site, tech } from '../../src/data/site.js'
import { partners } from '../../src/data/partners.js'
import { renderWithShell } from './helpers.jsx'

test('Comparison renders a table row per topic', () => {
  renderWithShell(<Comparison />)
  const table = screen.getByRole('table')
  const [, body] = within(table).getAllByRole('rowgroup')
  expect(within(body).getAllByRole('row')).toHaveLength(comparison.rows.length)
  expect(within(table).getByRole('columnheader', { name: comparison.them })).toBeInTheDocument()
})

test('Comparison offers a click-to-call', () => {
  renderWithShell(<Comparison />)
  expect(screen.getByRole('link', { name: /talk to our team/i })).toHaveAttribute('href', `tel:+91${site.phone}`)
})

test('Partners shows each logo once to assistive tech', () => {
  renderWithShell(<Partners />)
  expect(screen.getAllByRole('img')).toHaveLength(partners.length)
})

test('TechShowcase lists every tool', () => {
  renderWithShell(<TechShowcase />)
  for (const t of tech) expect(screen.getByRole('heading', { name: t.title })).toBeInTheDocument()
})
