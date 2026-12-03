import { Link } from 'react-router'
import { site } from '../../data/site.js'
import { cn } from '../../lib/utils.js'

export default function Logo({ className }) {
  return (
    <Link to="/" className={cn('inline-flex items-center gap-3 font-semibold tracking-tight', className)} aria-label={`${site.name} home`}>
      <svg viewBox="0 0 32 32" aria-hidden="true" className="size-8">
        <path d="M2 28 16 4l14 24z" fill="var(--color-accent)" />
        <path d="M10 28 16 17.7 22 28z" fill="currentColor" />
      </svg>
      <span className="text-[1.125rem]">{site.shortName}</span>
    </Link>
  )
}
