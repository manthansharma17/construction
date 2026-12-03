import { Suspense, useEffect, useRef } from 'react'
import { useLocation, useOutlet } from 'react-router'
import { WaveMark } from './Preloader.jsx'

export default function PageTransition() {
  const { pathname } = useLocation()
  const outlet = useOutlet()
  const first = useRef(true)

  useEffect(() => {
    if (first.current) {
      first.current = false
      return
    }
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname])

  return (
    <div key={pathname} className="animate-[page-in_400ms_var(--ease-out-expo)_backwards]">
      <Suspense fallback={<div className="grid min-h-svh place-items-center"><WaveMark className="size-16" /></div>}>{outlet}</Suspense>
    </div>
  )
}
