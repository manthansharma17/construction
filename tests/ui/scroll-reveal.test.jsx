import { act, render } from '@testing-library/react'
import LazyImage from '../../src/components/ui/LazyImage.jsx'
import SectionHeading from '../../src/components/ui/SectionHeading.jsx'

class FakeObserver {
  static all = []
  constructor(cb) {
    this.cb = cb
    FakeObserver.all.push(this)
  }
  observe() {}
  disconnect() {}
}

const savedIO = window.IntersectionObserver
const savedMM = window.matchMedia
const motion = (reduce) => {
  window.matchMedia = vi.fn().mockImplementation((q) => ({ matches: reduce && q.includes('reduce'), media: q, addEventListener: vi.fn(), removeEventListener: vi.fn() }))
}
const scrollIntoView = () => act(() => FakeObserver.all.forEach((o) => o.cb([{ isIntersecting: true }])))

beforeEach(() => {
  FakeObserver.all = []
  window.IntersectionObserver = FakeObserver
  motion(false)
})
afterEach(() => {
  window.IntersectionObserver = savedIO
  window.matchMedia = savedMM
})

const heading = <SectionHeading eyebrow="Why us" title="Built on three promises" highlight="three promises" intro="Intro copy" />

test('section title waits below its mask, then slides up when scrolled into view', () => {
  const { container } = render(heading)
  const title = container.querySelector('[data-reveal="title"]')
  expect(title).toHaveClass('translate-y-full')
  scrollIntoView()
  expect(title).not.toHaveClass('translate-y-full')
})

test('highlight marker sweeps in once the heading is in view', () => {
  const { container } = render(heading)
  const mark = container.querySelector('mark')
  expect(mark).toHaveClass('bg-size-[0%_100%]')
  scrollIntoView()
  expect(mark).toHaveClass('bg-size-[100%_100%]')
})

test('images stay clipped until in view, then wipe open', () => {
  const { container } = render(<LazyImage src="/a.webp" width={10} height={10} alt="A house" />)
  const frame = container.querySelector('[data-reveal="image"]')
  expect(frame).toHaveClass('[clip-path:inset(100%_0_0_0)]')
  scrollIntoView()
  expect(frame).toHaveClass('[clip-path:inset(0)]')
})

test('images can opt out of the wipe', () => {
  const { container } = render(<LazyImage reveal={false} src="/a.webp" width={10} height={10} alt="A house" />)
  expect(container.querySelector('[data-reveal="image"]')).toBeNull()
})

test('reduced motion shows headings and images straight away', () => {
  motion(true)
  const { container } = render(
    <>
      {heading}
      <LazyImage src="/a.webp" width={10} height={10} alt="A house" />
    </>,
  )
  expect(container.querySelector('[data-reveal="title"]')).not.toHaveClass('translate-y-full')
  expect(container.querySelector('[data-reveal="image"]')).toHaveClass('[clip-path:inset(0)]')
  expect(container.querySelector('mark')).toHaveClass('bg-size-[100%_100%]')
})
