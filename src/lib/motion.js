export const EASE = [0.22, 1, 0.36, 1]

export const DURATION = { reveal: 0.65, page: 0.35, fast: 0.3 }

export const STAGGER = 0.1

export const pageVariants = {
  initial: { opacity: 0, y: 8 },
  animate: { opacity: 1, y: 0, transition: { duration: DURATION.page, ease: EASE } },
  exit: { opacity: 0, y: -8, transition: { duration: DURATION.page * 0.6, ease: EASE } },
}
