import { useState } from 'react'
import { ChevronsLeftRight } from 'lucide-react'
import { cn } from '../../lib/utils.js'

const label = 'absolute top-4 rounded-full bg-ink/80 px-3 py-1 text-eyebrow font-semibold uppercase text-white backdrop-blur-sm'

export default function BeforeAfter({ before, after, initial = 50, className }) {
  const [pos, setPos] = useState(initial)

  return (
    <div className={cn('relative overflow-hidden rounded-card select-none', className)} style={{ aspectRatio: `${after.width} / ${after.height}` }}>
      <img src={before.src} width={before.width} height={before.height} alt={before.alt} loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover" />
      <div data-testid="after-layer" className="absolute inset-0" style={{ clipPath: `inset(0 0 0 ${pos}%)` }}>
        <img src={after.src} width={after.width} height={after.height} alt={after.alt} loading="lazy" decoding="async" className="h-full w-full object-cover" />
      </div>
      <span className={cn(label, 'left-4')}>Before</span>
      <span className={cn(label, 'right-4')}>After</span>
      <input
        type="range"
        min="0"
        max="100"
        value={pos}
        onChange={(e) => setPos(Number(e.target.value))}
        aria-label="Drag to compare before and after"
        className="peer absolute inset-0 z-10 h-full w-full cursor-ew-resize opacity-0"
      />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 peer-focus-visible:[&>div:last-child]:ring-2" style={{ transform: `translateX(${pos}%)` }}>
        <div className="absolute inset-y-0 left-0 w-0.5 -translate-x-1/2 bg-white" />
        <div className="absolute top-1/2 left-0 grid size-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-accent text-ink shadow-card ring-ink ring-offset-2 transition-shadow">
          <ChevronsLeftRight className="size-5" />
        </div>
      </div>
    </div>
  )
}
