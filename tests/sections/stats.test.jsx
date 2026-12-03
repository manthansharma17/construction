import { screen } from '@testing-library/react'
import Stats from '../../src/components/sections/Stats.jsx'
import ValuePillars from '../../src/components/sections/ValuePillars.jsx'
import About from '../../src/components/sections/About.jsx'
import { stats } from '../../src/data/stats.js'
import { pillars, about } from '../../src/data/site.js'
import { reduceMotion, renderWithShell } from './helpers.jsx'

beforeEach(reduceMotion)

test('Stats renders every stat with exact decimal values', () => {
  renderWithShell(<Stats />)
  expect(screen.getAllByRole('listitem')).toHaveLength(stats.length)
  expect(screen.getAllByText('197.73').length).toBeGreaterThan(0)
  expect(screen.getAllByText('118.3').length).toBeGreaterThan(0)
  expect(screen.getByText('Road infrastructure')).toBeInTheDocument()
})

test('ValuePillars renders each pillar as a heading', () => {
  renderWithShell(<ValuePillars />)
  for (const p of pillars) expect(screen.getByRole('heading', { name: p.title })).toBeInTheDocument()
})

test('About links to the about page', () => {
  renderWithShell(<About />)
  expect(screen.getByRole('heading', { level: 2 })).toHaveTextContent(about.title)
  expect(screen.getByRole('link', { name: /our story/i })).toHaveAttribute('href', '/about')
})
