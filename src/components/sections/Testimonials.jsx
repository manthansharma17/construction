import { Quote, Star } from 'lucide-react'
import { testimonials } from '../../data/testimonials.js'
import { cn } from '../../lib/utils.js'
import Reveal from '../ui/Reveal.jsx'
import Section from '../ui/Section.jsx'
import SectionHeading from '../ui/SectionHeading.jsx'

function Stars({ rating }) {
  return (
    <div role="img" aria-label={`Rated ${rating} out of 5`} className="flex gap-1">
      {Array.from({ length: 5 }, (_, i) => (
        <Star key={i} aria-hidden="true" className={cn('size-4', i < rating ? 'fill-accent text-accent' : 'text-line')} />
      ))}
    </div>
  )
}

export default function Testimonials() {
  return (
    <Section aria-labelledby="testimonials-title">
      <Reveal>
        <SectionHeading id="testimonials-title" eyebrow="Client stories" title="Families who trusted us with their homes" highlight="trusted" />
      </Reveal>
      <Reveal stagger className="mt-12 grid gap-6 md:mt-16 md:grid-cols-2 lg:grid-cols-3 lg:gap-8" childClassName="first:md:col-span-2">
        {testimonials.map((t, i) => (
          <figure key={t.name + t.role} className={cn('flex h-full flex-col rounded-card p-8 md:p-10', i === 0 ? 'bg-ink text-white' : 'bg-paper')}>
            <div className="flex items-center justify-between">
              <Quote aria-hidden="true" className="size-8 fill-accent text-accent" />
              <Stars rating={t.rating} />
            </div>
            <blockquote className={cn('mt-8 flex-1', i === 0 ? 'text-h3 leading-snug font-medium' : 'text-body')}>
              <p>“{t.quote}”</p>
            </blockquote>
            <figcaption className="mt-8 flex items-center gap-4">
              <span aria-hidden="true" className={cn('grid size-12 place-items-center rounded-full text-small font-semibold', i === 0 ? 'bg-accent text-ink' : 'bg-ink text-accent')}>
                {t.name.replace(/[^A-Z]/g, '')}
              </span>
              <span>
                <span className="block font-semibold">{t.name}</span>
                <span className={cn('block text-small', i === 0 ? 'text-white/60' : 'text-stone')}>{t.role} · {t.location}</span>
              </span>
            </figcaption>
          </figure>
        ))}
      </Reveal>
    </Section>
  )
}
