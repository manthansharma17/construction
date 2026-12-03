import { Children } from 'react'
import { useInView } from '../../hooks/useInView.js'
import { cn, prefersReducedMotion } from '../../lib/utils.js'

const hidden = {
  up: 'translate-y-8 opacity-0',
  left: '-translate-x-8 opacity-0',
  right: 'translate-x-8 opacity-0',
  none: 'opacity-0',
}

const base = 'transition-[opacity,transform] duration-[650ms] ease-out-expo will-change-transform'

export default function Reveal({ as: Tag = 'div', childAs: ChildTag = 'div', direction = 'up', delay = 0, stagger = false, step = 100, className, childClassName, children, ...rest }) {
  const [ref, inView] = useInView()
  const still = prefersReducedMotion()
  const state = (d) => ({
    className: still ? '' : cn(base, !inView && hidden[direction]),
    style: still ? undefined : { transitionDelay: `${d}ms` },
  })

  if (!stagger) {
    const s = state(delay)
    return (
      <Tag ref={ref} className={cn(s.className, className)} style={s.style} {...rest}>
        {children}
      </Tag>
    )
  }

  return (
    <Tag ref={ref} className={className} {...rest}>
      {Children.toArray(children).map((child, i) => {
        const s = state(delay + i * step)
        return (
          <ChildTag key={child.key ?? i} className={cn(s.className, childClassName)} style={s.style}>
            {child}
          </ChildTag>
        )
      })}
    </Tag>
  )
}
