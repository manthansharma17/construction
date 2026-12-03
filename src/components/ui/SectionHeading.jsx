import { useInView } from '../../hooks/useInView.js'
import { cn, prefersReducedMotion } from '../../lib/utils.js'

export function Highlight({ text, highlight, sweep }) {
  const at = highlight ? text.indexOf(highlight) : -1
  if (at === -1) return text
  return (
    <>
      {text.slice(0, at)}
      <mark
        className={cn(
          'bg-transparent bg-[linear-gradient(transparent_60%,var(--color-accent)_60%,var(--color-accent)_92%,transparent_92%)] px-[0.06em] text-inherit [box-decoration-break:clone]',
          sweep !== undefined && 'bg-no-repeat transition-[background-size] delay-500 duration-1000 ease-out-expo',
          sweep !== undefined && (sweep ? 'bg-size-[100%_100%]' : 'bg-size-[0%_100%]'),
        )}
      >
        {highlight}
      </mark>
      {text.slice(at + highlight.length)}
    </>
  )
}

const ease = 'transition-[opacity,transform] ease-out-expo'

export default function SectionHeading({ eyebrow, title, highlight, intro, align = 'left', as: Tag = 'h2', size = 'h2', id, dark = false, className, children }) {
  const center = align === 'center'
  const [ref, inView] = useInView()
  const shown = inView || prefersReducedMotion()

  return (
    <div ref={ref} className={cn('max-w-3xl', center && 'mx-auto text-center', className)}>
      {eyebrow && (
        <p className={cn('flex items-center gap-3 text-eyebrow font-semibold uppercase', center && 'justify-center', dark ? 'text-accent' : 'text-stone')}>
          <span aria-hidden="true" className={cn('h-0.5 w-8 origin-left bg-accent duration-700', ease, !shown && 'scale-x-0')} />
          <span className={cn('delay-150 duration-700', ease, !shown && '-translate-x-3 opacity-0')}>{eyebrow}</span>
        </p>
      )}
      <Tag id={id} className={cn('-mb-[0.12em] overflow-hidden pb-[0.12em] font-semibold text-balance', size === 'h1' ? 'text-h1' : 'text-h2', eyebrow && 'mt-4')}>
        <span data-reveal="title" className={cn('block delay-100 duration-1000', ease, !shown && 'translate-y-full')}>
          <Highlight text={title} highlight={highlight} sweep={shown} />
        </span>
      </Tag>
      {intro && (
        <p className={cn('mt-6 max-w-[65ch] text-body delay-300 duration-700', ease, center && 'mx-auto', dark ? 'text-white/70' : 'text-stone', !shown && 'translate-y-4 opacity-0')}>
          {intro}
        </p>
      )}
      {children}
    </div>
  )
}
