import { useEffect, useState } from 'react'
import { useInView } from '../../hooks/useInView.js'
import { formatIndian, prefersReducedMotion } from '../../lib/utils.js'

const easeOutCubic = (t) => 1 - (1 - t) ** 3

export default function CountUp({ value, decimals = 0, duration = 1800, className }) {
  const [ref, inView] = useInView({ threshold: 0.4 })
  const [still] = useState(prefersReducedMotion)
  const [current, setCurrent] = useState(still ? value : 0)

  useEffect(() => {
    if (still || !inView) return
    let frame
    const start = performance.now()
    const tick = (now) => {
      const t = Math.min((now - start) / duration, 1)
      setCurrent(t === 1 ? value : value * easeOutCubic(t))
      if (t < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [inView, still, value, duration])

  const shown = still || typeof window.IntersectionObserver !== 'function' ? value : current

  return (
    <span ref={ref} className={className}>
      <span aria-hidden="true" className="tabular-nums">{formatIndian(shown, decimals)}</span>
      <span className="sr-only">{formatIndian(value, decimals)}</span>
    </span>
  )
}
