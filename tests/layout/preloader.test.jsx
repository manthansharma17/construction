import { act, render, screen } from '@testing-library/react'
import Preloader from '../../src/components/layout/Preloader.jsx'
import { site } from '../../src/data/site.js'
import { reduceMotion } from '../sections/helpers.jsx'

const realMatchMedia = window.matchMedia

beforeEach(() => vi.useFakeTimers())
afterEach(() => {
  vi.useRealTimers()
  window.matchMedia = realMatchMedia
  delete document.documentElement.dataset.preloading
})

test('shows a loading status with the company name, then leaves after load', () => {
  render(<Preloader />)
  const status = screen.getByRole('status', { name: /loading/i })
  expect(status).toHaveTextContent(site.shortName)
  expect(document.documentElement.dataset.preloading).toBe('true')

  act(() => vi.advanceTimersByTime(1000))
  expect(screen.getByRole('status', { name: /loading/i })).toBeInTheDocument()

  act(() => vi.advanceTimersByTime(1000))
  act(() => vi.advanceTimersByTime(1000))
  expect(screen.queryByRole('status', { name: /loading/i })).not.toBeInTheDocument()
  expect(document.documentElement.dataset.preloading).toBeUndefined()
})

test('waits for the window load event before leaving', () => {
  const state = vi.spyOn(document, 'readyState', 'get').mockReturnValue('loading')
  render(<Preloader />)
  act(() => vi.advanceTimersByTime(5000))
  expect(screen.getByRole('status', { name: /loading/i })).toBeInTheDocument()

  state.mockReturnValue('complete')
  act(() => window.dispatchEvent(new Event('load')))
  act(() => vi.advanceTimersByTime(1000))
  expect(screen.queryByRole('status', { name: /loading/i })).not.toBeInTheDocument()
  state.mockRestore()
})

test('skips the minimum display time under reduced motion', () => {
  reduceMotion()
  render(<Preloader />)
  act(() => vi.advanceTimersByTime(50))
  expect(screen.queryByRole('status', { name: /loading/i })).not.toBeInTheDocument()
})
