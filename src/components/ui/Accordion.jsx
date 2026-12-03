import { useId, useState } from 'react'
import { Plus } from 'lucide-react'
import { cn } from '../../lib/utils.js'

export default function Accordion({ items, defaultOpen = -1, className }) {
  const [open, setOpen] = useState(defaultOpen)
  const base = useId()

  return (
    <div className={cn('divide-y divide-line border-y border-line', className)}>
      {items.map((item, i) => {
        const expanded = open === i
        const button = `${base}-b${i}`
        const panel = `${base}-p${i}`
        return (
          <div key={item.q}>
            <h3>
              <button
                id={button}
                type="button"
                aria-expanded={expanded}
                aria-controls={panel}
                onClick={() => setOpen(expanded ? -1 : i)}
                className="flex w-full items-center justify-between gap-6 py-6 text-left text-h3 font-medium"
              >
                {item.q}
                <span className={cn('grid size-10 shrink-0 place-items-center rounded-full border border-line transition-[transform,background-color] duration-300 ease-out-expo', expanded && 'rotate-45 border-accent bg-accent')}>
                  <Plus aria-hidden="true" className="size-4" />
                </span>
              </button>
            </h3>
            <div
              id={panel}
              role="region"
              aria-labelledby={button}
              className={cn('grid transition-[grid-template-rows,opacity] duration-300 ease-out-expo', expanded ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0')}
            >
              <div className="overflow-hidden" inert={!expanded || undefined}>
                <p className="max-w-[65ch] pb-6 text-stone">{item.a}</p>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
