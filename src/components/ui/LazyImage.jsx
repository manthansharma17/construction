import { cn } from '../../lib/utils.js'

export default function LazyImage({ src, width, height, alt = '', priority = false, zoomOnHover = false, className, imgClassName, sizes, ...rest }) {
  return (
    <div className={cn('overflow-hidden bg-line/40', className)}>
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
    </div>
  )
}
