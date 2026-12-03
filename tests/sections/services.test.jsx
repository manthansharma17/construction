import { screen, within } from '@testing-library/react'
import ServicesGrid from '../../src/components/sections/ServicesGrid.jsx'
import Process from '../../src/components/sections/Process.jsx'
import { services } from '../../src/data/services.js'
import { process } from '../../src/data/site.js'
import { renderWithShell } from './helpers.jsx'

test('ServicesGrid links every service to its detail page', () => {
  renderWithShell(<ServicesGrid />)
  for (const s of services) {
    expect(screen.getByRole('link', { name: new RegExp(s.title) })).toHaveAttribute('href', `/services/${s.slug}`)
  }
})

test('ServicesGrid respects a limit', () => {
  renderWithShell(<ServicesGrid limit={3} />)
  expect(screen.getAllByRole('article')).toHaveLength(3)
})

test('Process renders the steps as an ordered list', () => {
  renderWithShell(<Process />)
  const list = screen.getByRole('list')
  expect(list.tagName).toBe('OL')
  expect(within(list).getAllByRole('listitem')).toHaveLength(process.length)
})
