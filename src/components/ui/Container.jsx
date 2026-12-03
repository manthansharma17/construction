import { cn } from '../../lib/utils.js'

export default function Container({ as: Tag = 'div', className, children, ...rest }) {
  return (
    <Tag className={cn('mx-auto w-full max-w-7xl px-4 md:px-8', className)} {...rest}>
      {children}
    </Tag>
  )
}
