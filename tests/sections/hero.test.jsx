import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Hero from '../../src/components/sections/Hero.jsx'
import { hero } from '../../src/data/site.js'
import { renderWithShell } from './helpers.jsx'

test('hero headline contains every line', () => {
  renderWithShell(<Hero />)
  const h1 = screen.getByRole('heading', { level: 1 })
  for (const line of hero.lines) expect(h1).toHaveTextContent(line)
})

test('hero Get Estimate opens the quote dialog', async () => {
  const user = userEvent.setup()
  const { container } = renderWithShell(<Hero />)
  await user.click(within(container).getByRole('button', { name: /get estimate/i }))
  expect(screen.getByRole('dialog')).toBeInTheDocument()
})

test('hero image loads with high priority', () => {
  renderWithShell(<Hero />)
  expect(screen.getByAltText(hero.image.alt)).toHaveAttribute('fetchpriority', 'high')
})
