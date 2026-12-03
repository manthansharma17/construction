import { Suspense } from 'react'
import { useLocation, useOutlet } from 'react-router'
import { AnimatePresence, LazyMotion, MotionConfig, domAnimation, m } from 'motion/react'
import { pageVariants } from '../../lib/motion.js'

export default function PageTransition() {
  const { pathname } = useLocation()
  const outlet = useOutlet()

  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <AnimatePresence mode="wait" initial={false} onExitComplete={() => window.scrollTo?.({ top: 0 })}>
          <m.div key={pathname} variants={pageVariants} initial="initial" animate="animate" exit="exit">
            <Suspense fallback={<div className="min-h-svh" />}>{outlet}</Suspense>
          </m.div>
        </AnimatePresence>
      </MotionConfig>
    </LazyMotion>
  )
}
