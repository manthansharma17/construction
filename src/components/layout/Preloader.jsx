import { useEffect, useState } from 'react'
import { site } from '../../data/site.js'
import { useLockBody } from '../../hooks/useLockBody.js'
import { cn, prefersReducedMotion } from '../../lib/utils.js'
import { LogoMark } from './Logo.jsx'

const MIN_MS = 1400
const EXIT_MS = 900

export function WaveMark({ className }) {
  return (
    <span aria-hidden="true" className={cn('relative grid place-items-center', className)}>
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          className="absolute inset-0 animate-[wave_2.4s_var(--ease-out-expo)_infinite_both] rounded-full border border-accent"
          style={{ animationDelay: `${300 + i * 800}ms` }}
        />
      ))}
      <LogoMark className="relative size-1/2 animate-[logo-pop_900ms_cubic-bezier(0.34,1.56,0.64,1)_both]" />
    </span>
  )
}

export default function Preloader() {
  const [still] = useState(prefersReducedMotion)
  const [loaded, setLoaded] = useState(() => document.readyState === 'complete')
  const [minDone, setMinDone] = useState(still)
  const [done, setDone] = useState(false)
  const leaving = loaded && minDone
  useLockBody(!leaving)

  useEffect(() => {
    const root = document.documentElement
    root.dataset.preloading = 'true'
    return () => delete root.dataset.preloading
  }, [])

  useEffect(() => {
    if (minDone) return
    const id = setTimeout(() => setMinDone(true), MIN_MS)
    return () => clearTimeout(id)
  }, [minDone])

  useEffect(() => {
    if (loaded) return
    const onLoad = () => setLoaded(true)
    window.addEventListener('load', onLoad)
    return () => window.removeEventListener('load', onLoad)
  }, [loaded])

  useEffect(() => {
    if (!leaving) return
    delete document.documentElement.dataset.preloading
    const id = setTimeout(() => setDone(true), still ? 0 : EXIT_MS)
    return () => clearTimeout(id)
  }, [leaving, still])

  if (done) return null

  return (
    <div
      role="status"
      aria-label="Loading"
      className={cn(
        'fixed inset-0 z-[300] grid place-items-center text-white',
        leaving ? 'bg-[radial-gradient(circle,transparent_var(--hole),var(--color-accent)_var(--hole),var(--color-accent)_calc(var(--hole)+1.5%),var(--color-ink)_calc(var(--hole)+1.5%))] pointer-events-none animate-[wave-out_900ms_cubic-bezier(0.65,0,0.35,1)_both]' : 'bg-ink',
      )}
    >
      <div className={cn('flex flex-col items-center gap-6 transition-[opacity,transform] duration-300', leaving && 'scale-90 opacity-0')}>
        <WaveMark className="size-24" />
        <span className="animate-[fade-up_700ms_var(--ease-out-expo)_500ms_both] text-[1.125rem] font-semibold tracking-tight">{site.shortName}</span>
      </div>
    </div>
  )
}
