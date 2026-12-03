import { Link } from 'react-router'
import { site } from '../../data/site.js'
import { cn } from '../../lib/utils.js'

export function LogoMark({ className }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className={className}>
      <path d="M2 28 16 4l14 24z" fill="var(--color-accent)" />
      <path d="M10 28 16 17.7 22 28z" fill="currentColor" />
    </svg>
  )
}

export default function Logo({ className }) {
  return (
    <Link to="/" className={cn('inline-flex items-center gap-3 font-semibold tracking-tight', className)} aria-label={`${site.name} home`}>
      <LogoMark className="size-8" />
      <span className="text-[1.125rem]">{site.shortName}</span>
    </Link>
  )
}
