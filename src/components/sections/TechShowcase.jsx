import { tech } from '../../data/site.js'
import { getIcon } from '../../lib/icons.jsx'
import Reveal from '../ui/Reveal.jsx'
import Section from '../ui/Section.jsx'
import SectionHeading from '../ui/SectionHeading.jsx'

export default function TechShowcase() {
  return (
    <Section tone="paper" aria-labelledby="tech-title" containerClassName="grid gap-12 lg:grid-cols-12 lg:gap-16">
      <Reveal className="lg:col-span-5">
        <div className="lg:sticky lg:top-32">
          <SectionHeading
            id="tech-title"
            eyebrow="Tech on every site"
            title="You see progress without visiting the site"
            highlight="without visiting"
            intro="The same planning and tracking tools large builders use, applied to your home and shared with you."
          />
        </div>
      </Reveal>
      <Reveal stagger className="grid gap-6 sm:grid-cols-2 lg:col-span-7">
        {tech.map((t) => {
          const Icon = getIcon(t.icon)
          return (
            <article key={t.title} className="h-full rounded-card bg-white p-8">
              <span className="grid size-12 place-items-center rounded-lg bg-paper">
                <Icon aria-hidden="true" className="size-6" />
              </span>
              <h3 className="mt-8 text-h3 font-semibold">{t.title}</h3>
              <p className="mt-3 text-stone">{t.text}</p>
            </article>
          )
        })}
      </Reveal>
    </Section>
  )
}
