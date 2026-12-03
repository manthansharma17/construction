import { useInView } from '../../hooks/useInView.js'
import { cn } from '../../lib/utils.js'

export default function LazySection({ as: Tag = 'section', bg, rootMargin = '200px 0px', className, style, children, ...rest }) {
  const [ref, inView] = useInView({ rootMargin, threshold: 0 })
  return (
    <Tag
      ref={ref}
      className={cn('bg-cover bg-center', className)}
      style={{ ...style, ...(inView && bg && { backgroundImage: `url(${bg})` }) }}
      {...rest}
    >
      {children}
    </Tag>
  )
}
