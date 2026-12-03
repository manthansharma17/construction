import { Link } from 'react-router'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { services } from '../../data/services.js'
import { getIcon } from '../../lib/icons.jsx'
import Button from '../ui/Button.jsx'
import Card from '../ui/Card.jsx'
import LazyImage from '../ui/LazyImage.jsx'
import Reveal from '../ui/Reveal.jsx'
import Section from '../ui/Section.jsx'
import SectionHeading from '../ui/SectionHeading.jsx'

export function ServiceCard({ service }) {
  const Icon = getIcon(service.icon)
  return (
    <Card className="h-full">
      <div className="relative">
        <LazyImage {...service.image} zoomOnHover className="aspect-[4/3]" sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw" />
        <span className="absolute -bottom-6 left-8 grid size-12 place-items-center rounded-lg bg-accent shadow-card">
          <Icon aria-hidden="true" className="size-6 text-ink" />
        </span>
      </div>
      <div className="flex flex-1 flex-col p-8 pt-12">
        <h3 className="text-h3 font-semibold">
          <Link to={`/services/${service.slug}`} className="after:absolute after:inset-0 focus-visible:outline-none focus-visible:after:rounded-card focus-visible:after:outline-2 focus-visible:after:outline-ink">
            {service.title}
          </Link>
        </h3>
        <p className="mt-2 text-small font-medium text-ink/70">{service.tagline}</p>
        <p className="mt-4 flex-1 text-stone">{service.summary}</p>
        <span aria-hidden="true" className="mt-8 inline-flex items-center gap-2 text-small font-semibold">
          Learn more
          <ArrowUpRight className="size-4 transition-transform duration-300 ease-out-expo group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      </div>
    </Card>
  )
}

export default function ServicesGrid({ limit = services.length, tone = 'paper', showHeading = true, showAllLink = false }) {
  return (
    <Section tone={tone} aria-labelledby="services-title">
      {!showHeading && <h2 id="services-title" className="sr-only">Services</h2>}
      {showHeading && (
        <Reveal className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <SectionHeading
            id="services-title"
            eyebrow="What we do"
            title="One stop for everything your home needs"
            highlight="everything"
            intro="Six services, one accountable team. Pick one, or let us take the whole project from plot to keys."
          />
          {showAllLink && <Button to="/services" variant="outline" icon={ArrowRight}>All services</Button>}
        </Reveal>
      )}
      <Reveal stagger className={showHeading ? 'mt-12 grid gap-6 md:mt-16 md:grid-cols-2 lg:grid-cols-3 lg:gap-8' : 'grid gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8'}>
        {services.slice(0, limit).map((s) => <ServiceCard key={s.slug} service={s} />)}
      </Reveal>
    </Section>
  )
}
