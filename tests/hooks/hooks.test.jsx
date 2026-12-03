import { render, renderHook, act } from '@testing-library/react'
import { useInView } from '../../src/hooks/useInView.js'
import { useLockBody } from '../../src/hooks/useLockBody.js'
import { useScrollDirection } from '../../src/hooks/useScrollDirection.js'

test('useInView reports visible when IntersectionObserver is unavailable', () => {
  const saved = window.IntersectionObserver
  delete window.IntersectionObserver
  function Probe() {
    const [ref, inView] = useInView()
    return <div ref={ref}>{inView ? 'yes' : 'no'}</div>
  }
  const { container } = render(<Probe />)
  expect(container.textContent).toBe('yes')
  window.IntersectionObserver = saved
})

test('useLockBody keeps the body locked until every locker releases', () => {
  const Locker = () => (useLockBody(true), null)
  const a = render(<Locker />)
  const b = render(<Locker />)
  expect(document.body.style.overflow).toBe('hidden')
  a.unmount()
  expect(document.body.style.overflow).toBe('hidden')
  b.unmount()
  expect(document.body.style.overflow).toBe('')
})

test('useScrollDirection tracks direction and scrolled state', () => {
  vi.spyOn(window, 'requestAnimationFrame').mockImplementation((cb) => (cb(), 1))
  const { result } = renderHook(() => useScrollDirection())
  act(() => {
    window.scrollY = 100
    window.dispatchEvent(new Event('scroll'))
  })
  expect(result.current).toEqual({ direction: 'down', scrolled: true })
  act(() => {
    window.scrollY = 50
    window.dispatchEvent(new Event('scroll'))
  })
  expect(result.current.direction).toBe('up')
  vi.restoreAllMocks()
})
