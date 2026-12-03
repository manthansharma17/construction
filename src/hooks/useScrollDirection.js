import { useEffect, useState } from 'react'

export function useScrollDirection({ threshold = 8 } = {}) {
  const [state, setState] = useState({ direction: 'up', scrolled: false })

  useEffect(() => {
    let last = window.scrollY
    let ticking = false

    const update = () => {
      ticking = false
      const y = window.scrollY
      const delta = y - last
      setState((prev) => {
        const direction = Math.abs(delta) > threshold ? (delta > 0 ? 'down' : 'up') : prev.direction
        const scrolled = y > 16
        return direction === prev.direction && scrolled === prev.scrolled ? prev : { direction, scrolled }
      })
      if (Math.abs(delta) > threshold) last = y
    }

    const onScroll = () => {
      if (ticking) return
      ticking = true
      window.requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [threshold])

  return state
}
