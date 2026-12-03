import { Link } from 'react-router'
import { cn } from '../../lib/utils.js'

export default function Card({ as: Tag = 'article', to, className, children, ...rest }) {
  const classes = cn(
    'group relative flex flex-col overflow-hidden rounded-card bg-white shadow-card transition-transform duration-300 ease-out-expo hover:-translate-y-1 motion-reduce:hover:translate-y-0',
    className,
  )
  if (to) return <Link to={to} className={classes} {...rest}>{children}</Link>
  return <Tag className={classes} {...rest}>{children}</Tag>
}
