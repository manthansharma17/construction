import { useEffect, useRef, useState } from 'react'

const supported = () => typeof window !== 'undefined' && typeof window.IntersectionObserver === 'function'

export function useInView({ rootMargin = '0px 0px -10% 0px', threshold = 0.15, once = true } = {}) {
  const ref = useRef(null)
  const [inView, setInView] = useState(() => !supported())

  useEffect(() => {
    const node = ref.current
    if (!node || !supported()) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
          if (once) observer.disconnect()
        } else if (!once) {
          setInView(false)
        }
      },
      { rootMargin, threshold },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [rootMargin, threshold, once])

  return [ref, inView]
}
