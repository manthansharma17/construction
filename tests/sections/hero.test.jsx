import { act, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import Hero from '../../src/components/sections/Hero.jsx'
import { hero } from '../../src/data/site.js'
import { reduceMotion, renderWithShell } from './helpers.jsx'

const allowMotion = () => {
  window.matchMedia = vi.fn().mockImplementation((q) => ({ matches: false, media: q, addEventListener: vi.fn(), removeEventListener: vi.fn() }))
}

afterEach(() => vi.useRealTimers())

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

test('only the first slide loads with high priority', () => {
  renderWithShell(<Hero />)
  const imgs = hero.slides.map((s) => screen.getByAltText(s.image.alt))
  expect(imgs[0]).toHaveAttribute('fetchpriority', 'high')
  for (const img of imgs.slice(1)) expect(img).not.toHaveAttribute('fetchpriority', 'high')
})

test('slides advance automatically', () => {
  allowMotion()
  vi.useFakeTimers()
  renderWithShell(<Hero />)
  const dots = screen.getAllByRole('button', { name: /show slide/i })
  expect(dots[0]).toHaveAttribute('aria-current', 'true')
  act(() => vi.advanceTimersByTime(hero.interval + 50))
  expect(dots[1]).toHaveAttribute('aria-current', 'true')
})

test('pause stops the slideshow', () => {
  allowMotion()
  vi.useFakeTimers()
  renderWithShell(<Hero />)
  act(() => screen.getByRole('button', { name: /pause slideshow/i }).click())
  act(() => vi.advanceTimersByTime(hero.interval * 3))
  expect(screen.getAllByRole('button', { name: /show slide/i })[0]).toHaveAttribute('aria-current', 'true')
  expect(screen.getByRole('button', { name: /play slideshow/i })).toBeInTheDocument()
})

test('reduced motion does not auto-advance but dots still work', () => {
  reduceMotion()
  vi.useFakeTimers()
  renderWithShell(<Hero />)
  act(() => vi.advanceTimersByTime(hero.interval * 2))
  const dots = screen.getAllByRole('button', { name: /show slide/i })
  expect(dots[0]).toHaveAttribute('aria-current', 'true')
  act(() => dots[2].click())
  expect(dots[2]).toHaveAttribute('aria-current', 'true')
})
