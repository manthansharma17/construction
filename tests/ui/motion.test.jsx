import { render, screen } from '@testing-library/react'
import Reveal from '../../src/components/ui/Reveal.jsx'
import CountUp from '../../src/components/ui/CountUp.jsx'
import Marquee from '../../src/components/ui/Marquee.jsx'

const mockReducedMotion = (reduce) => {
  window.matchMedia = vi.fn().mockImplementation((q) => ({
    matches: reduce && q.includes('reduce'),
    media: q,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
  }))
}

afterEach(() => vi.restoreAllMocks())

test('Reveal shows content when IntersectionObserver is unavailable', () => {
  mockReducedMotion(false)
  const saved = window.IntersectionObserver
  delete window.IntersectionObserver
  const { container } = render(<Reveal><p>Hi</p></Reveal>)
  expect(container.firstChild).not.toHaveClass('opacity-0')
  window.IntersectionObserver = saved
})

test('CountUp shows the exact decimal value under reduced motion', () => {
  mockReducedMotion(true)
  render(<CountUp value={197.73} decimals={2} />)
  expect(screen.getAllByText('197.73').length).toBeGreaterThan(0)
})

test('CountUp formats large numbers with Indian grouping', () => {
  mockReducedMotion(true)
  render(<CountUp value={118300} />)
  expect(screen.getAllByText('1,18,300').length).toBeGreaterThan(0)
})

test('Marquee renders children twice with the copy hidden from screen readers', () => {
  mockReducedMotion(false)
  const { container } = render(<Marquee><span>Logo</span></Marquee>)
  expect(screen.getAllByText('Logo')).toHaveLength(2)
  expect(container.querySelectorAll('[aria-hidden="true"]')).toHaveLength(1)
})
