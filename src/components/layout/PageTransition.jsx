import { Suspense } from 'react'
import { useLocation, useOutlet } from 'react-router'
import { AnimatePresence, LazyMotion, MotionConfig, domAnimation, m } from 'motion/react'
import { pageVariants } from '../../lib/motion.js'
import { WaveMark } from './Preloader.jsx'

export default function PageTransition() {
  const { pathname } = useLocation()
  const outlet = useOutlet()

  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <AnimatePresence mode="wait" initial={false} onExitComplete={() => window.scrollTo?.({ top: 0 })}>
          <m.div key={pathname} variants={pageVariants} initial="initial" animate="animate" exit="exit">
            <Suspense fallback={<div className="grid min-h-svh place-items-center"><WaveMark className="size-16" /></div>}>{outlet}</Suspense>
          </m.div>
        </AnimatePresence>
      </MotionConfig>
    </LazyMotion>
  )
}
