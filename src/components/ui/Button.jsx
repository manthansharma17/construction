import { Link } from 'react-router'
import { cn } from '../../lib/utils.js'

const variants = {
  primary: 'bg-accent text-ink hover:bg-accent-hover',
  dark: 'bg-ink text-white hover:bg-graphite',
  light: 'bg-white text-ink hover:bg-paper',
  outline: 'border border-current/25 hover:border-current',
  ghost: 'px-0! h-auto! underline-offset-8 decoration-accent decoration-2 hover:underline',
}

const sizes = {
  md: 'h-12 px-6 text-small',
  lg: 'h-14 px-8 text-[0.9375rem]',
}

export default function Button({ to, href, variant = 'primary', size = 'md', icon: Icon, iconPosition = 'right', className, children, ...rest }) {
  const classes = cn(
    'group/btn inline-flex shrink-0 items-center justify-center gap-2 rounded-full font-semibold whitespace-nowrap transition-colors duration-300 ease-out-expo disabled:pointer-events-none disabled:opacity-60',
    sizes[size],
    variants[variant],
    className,
  )
  const icon = Icon && (
    <Icon
      aria-hidden="true"
      className={cn('size-4 transition-transform duration-300 ease-out-expo', iconPosition === 'right' && 'group-hover/btn:translate-x-0.5')}
    />
  )
  const content = (
    <>
      {iconPosition === 'left' && icon}
      {children}
      {iconPosition === 'right' && icon}
    </>
  )

  if (to) return <Link to={to} className={classes} {...rest}>{content}</Link>
  if (href) {
    const external = /^https?:/.test(href)
    return (
      <a href={href} className={classes} {...(external && { target: '_blank', rel: 'noopener noreferrer' })} {...rest}>
        {content}
      </a>
    )
  }
  return <button type="button" className={classes} {...rest}>{content}</button>
}
