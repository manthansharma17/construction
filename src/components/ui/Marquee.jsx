import { cn } from '../../lib/utils.js'

export default function Marquee({ speed = 40, gap = 'gap-16 pr-16', className, children }) {
  const group = (hidden) => (
    <div className={cn('flex shrink-0 items-center', gap)} aria-hidden={hidden || undefined}>
      {children}
    </div>
  )
  return (
    <div className={cn('group/marquee overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]', className)}>
      <div
        className="flex w-max animate-[marquee_var(--marquee-speed)_linear_infinite] group-hover/marquee:[animation-play-state:paused] motion-reduce:animate-none"
        style={{ '--marquee-speed': `${speed}s` }}
      >
        {group(false)}
        {group(true)}
      </div>
    </div>
  )
}
