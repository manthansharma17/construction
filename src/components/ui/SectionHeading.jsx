import { cn } from '../../lib/utils.js'

export function Highlight({ text, highlight }) {
  const at = highlight ? text.indexOf(highlight) : -1
  if (at === -1) return text
  return (
    <>
      {text.slice(0, at)}
      <mark className="bg-transparent bg-[linear-gradient(transparent_60%,var(--color-accent)_60%,var(--color-accent)_92%,transparent_92%)] px-[0.06em] text-inherit [box-decoration-break:clone]">
        {highlight}
      </mark>
      {text.slice(at + highlight.length)}
    </>
  )
}

export default function SectionHeading({ eyebrow, title, highlight, intro, align = 'left', as: Tag = 'h2', id, dark = false, className, children }) {
  const center = align === 'center'
  return (
    <div className={cn('max-w-3xl', center && 'mx-auto text-center', className)}>
      {eyebrow && (
        <p className={cn('flex items-center gap-3 text-eyebrow font-semibold uppercase', center && 'justify-center', dark ? 'text-accent' : 'text-stone')}>
          <span aria-hidden="true" className="h-0.5 w-8 bg-accent" />
          {eyebrow}
        </p>
      )}
      <Tag id={id} className={cn('text-h2 font-semibold text-balance', eyebrow && 'mt-4')}>
        <Highlight text={title} highlight={highlight} />
      </Tag>
      {intro && (
        <p className={cn('mt-6 max-w-[65ch] text-body', center && 'mx-auto', dark ? 'text-white/70' : 'text-stone')}>{intro}</p>
      )}
      {children}
    </div>
  )
}
