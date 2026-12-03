import { pillars } from '../../data/site.js'
import { getIcon } from '../../lib/icons.jsx'
import Reveal from '../ui/Reveal.jsx'
import Section from '../ui/Section.jsx'
import SectionHeading from '../ui/SectionHeading.jsx'

export default function ValuePillars() {
  return (
    <Section tone="paper" aria-labelledby="pillars-title">
      <Reveal>
        <SectionHeading id="pillars-title" eyebrow="Why families choose us" title="Built on three promises" highlight="three promises" />
      </Reveal>
      <Reveal stagger className="mt-12 grid gap-6 md:mt-16 md:grid-cols-3 lg:gap-8">
        {pillars.map((p, i) => {
          const Icon = getIcon(p.icon)
          return (
            <article key={p.title} className="group h-full rounded-card bg-white p-8 transition-transform duration-300 ease-out-expo hover:-translate-y-1 lg:p-10">
              <div className="flex items-start justify-between">
                <span className="grid size-12 place-items-center rounded-full bg-ink text-accent">
                  <Icon aria-hidden="true" className="size-5" />
                </span>
                <span aria-hidden="true" className="text-small font-semibold text-stone/60 tabular-nums">0{i + 1}</span>
              </div>
              <h3 className="mt-10 text-h3 font-semibold">{p.title}</h3>
              <p className="mt-4 text-stone">{p.text}</p>
            </article>
          )
        })}
      </Reveal>
    </Section>
  )
}
