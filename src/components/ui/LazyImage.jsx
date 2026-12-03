import { useInView } from '../../hooks/useInView.js'
import { cn, prefersReducedMotion } from '../../lib/utils.js'

export default function LazyImage({ src, width, height, alt = '', priority = false, zoomOnHover = false, reveal = true, className, imgClassName, sizes, ...rest }) {
  const [ref, inView] = useInView({ threshold: 0.1 })
  const wipe = reveal && !priority
  const shown = inView || prefersReducedMotion()

  const image = (
    <img
      src={src}
      width={width}
      height={height}
      alt={alt}
      sizes={sizes}
      decoding="async"
      {...(priority ? { loading: 'eager', fetchPriority: 'high' } : { loading: 'lazy' })}
      className={cn(
        'h-full w-full object-cover',
        zoomOnHover && 'transition-transform duration-300 ease-out-expo group-hover:scale-105 motion-reduce:group-hover:scale-100',
        imgClassName,
      )}
      {...rest}
    />
  )

  if (!wipe) return <div className={cn('overflow-hidden bg-line/40', className)}>{image}</div>

  return (
    <div ref={ref} className={cn('overflow-hidden', className)}>
      <div
        data-reveal="image"
        className={cn(
          'h-full w-full bg-line/40 transition-[clip-path] duration-1100 ease-out-expo',
          shown ? '[clip-path:inset(0)]' : '[clip-path:inset(100%_0_0_0)]',
        )}
      >
        <div className={cn('h-full w-full transition-transform duration-1400 ease-out-expo', !shown && 'scale-[1.15]')}>{image}</div>
      </div>
    </div>
  )
}
