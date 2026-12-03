import { stats } from '../../data/stats.js'
import { getIcon } from '../../lib/icons.jsx'
import { cn } from '../../lib/utils.js'
import CountUp from '../ui/CountUp.jsx'
import Reveal from '../ui/Reveal.jsx'
import Section from '../ui/Section.jsx'

const divider = (i) =>
  cn(i % 2 ? 'border-l' : 'border-l-0', i % 3 ? 'md:border-l' : 'md:border-l-0', i ? 'lg:border-l' : 'lg:border-l-0')

export default function Stats() {
  return (
    <Section tight aria-label="Our track record" className="py-16 md:py-20">
      <Reveal as="ul" childAs="li" stagger className="grid grid-cols-2 gap-y-12 md:grid-cols-3 lg:grid-cols-6">
        {stats.map((s, i) => {
          const Icon = getIcon(s.icon)
          const detail = [s.unit, s.sublabel].filter(Boolean).join(' · ')
          return (
            <div key={s.label} className={cn('flex h-full flex-col items-center border-line px-4 text-center', divider(i))}>
              <span className="grid size-12 place-items-center rounded-lg bg-accent">
                <Icon aria-hidden="true" className="size-6 text-ink" />
              </span>
              <p className="mt-6 text-h2 font-semibold">
                <CountUp value={s.value} decimals={s.decimals} />
                {s.suffix}
              </p>
              <p className="min-h-10 text-small leading-5 font-medium text-ink lg:min-h-6">{detail}</p>
              <p className="mt-2 text-eyebrow font-semibold uppercase text-stone">{s.label}</p>
            </div>
          )
        })}
      </Reveal>
    </Section>
  )
}
