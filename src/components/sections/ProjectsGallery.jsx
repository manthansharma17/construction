import { useMemo, useState } from 'react'
import { Link } from 'react-router'
import { ArrowRight, Expand } from 'lucide-react'
import { projects } from '../../data/projects.js'
import { findService, services } from '../../data/services.js'
import { cn } from '../../lib/utils.js'
import BeforeAfter from '../ui/BeforeAfter.jsx'
import Button from '../ui/Button.jsx'
import Card from '../ui/Card.jsx'
import LazyImage from '../ui/LazyImage.jsx'
import Lightbox from '../ui/Lightbox.jsx'
import Reveal from '../ui/Reveal.jsx'
import Section from '../ui/Section.jsx'
import SectionHeading from '../ui/SectionHeading.jsx'

export function ProjectCard({ project, onOpen }) {
  const service = findService(project.service)
  return (
    <Card className="h-full">
      <button type="button" onClick={onOpen} aria-label={`View photos of ${project.title}`} className="relative z-10 block text-left">
        <LazyImage {...project.cover} zoomOnHover className="aspect-[4/3]" sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw" />
        <span className="absolute right-4 bottom-4 grid size-10 place-items-center rounded-full bg-white/90 text-ink opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          <Expand aria-hidden="true" className="size-4" />
        </span>
      </button>
      <div className="flex flex-1 flex-col p-6 md:p-8">
        <p className="text-eyebrow font-semibold uppercase text-stone">{service?.title}</p>
        <h3 className="mt-3 text-h3 font-semibold">
          <Link to={`/projects/${project.slug}`} className="after:absolute after:inset-0 focus-visible:outline-none focus-visible:after:rounded-card focus-visible:after:outline-2 focus-visible:after:outline-ink">
            {project.title}
          </Link>
        </h3>
        <p className="mt-2 text-small text-stone">{project.location} · {project.area}</p>
      </div>
    </Card>
  )
}

const defaultHeading = {
  eyebrow: 'Our work',
  title: 'Homes we’ve built, and the families in them',
  highlight: 'built',
  intro: 'A few recent projects across all six services. Tap a photo to see more.',
}

export default function ProjectsGallery({ heading = defaultHeading, limit = 6, service, showFilter = !service, showFeatured = true, showHeading = true, tone = 'white' }) {
  const [filter, setFilter] = useState(service ?? 'all')
  const [lightbox, setLightbox] = useState(null)

  const chips = useMemo(() => services.filter((s) => projects.some((p) => p.service === s.slug)), [])
  const filtered = filter === 'all' ? projects : projects.filter((p) => p.service === filter)
  const featured = showFeatured ? filtered.find((p) => p.before && p.after) : null
  const shown = filtered.slice(0, limit)

  return (
    <Section tone={tone} aria-labelledby="projects-title">
      {!showHeading && <h2 id="projects-title" className="sr-only">Projects</h2>}
      {showHeading && (
        <Reveal className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <SectionHeading id="projects-title" {...heading} />
          {limit < filtered.length && <Button to="/projects" variant="outline" icon={ArrowRight}>All projects</Button>}
        </Reveal>
      )}

      {featured && (
        <Reveal className="mt-12 grid items-center gap-8 rounded-card bg-paper p-4 md:mt-16 md:p-6 lg:grid-cols-12 lg:gap-12">
          <BeforeAfter before={featured.before} after={featured.after} className="lg:col-span-7" />
          <div className="px-2 pb-4 lg:col-span-5 lg:px-0 lg:pb-0">
            <p className="text-eyebrow font-semibold uppercase text-stone">Before &amp; after · {findService(featured.service)?.title}</p>
            <h3 className="mt-4 text-h2 font-semibold">{featured.title}</h3>
            <p className="mt-4 text-stone">{featured.summary}</p>
            <dl className="mt-6 grid grid-cols-2 gap-4 text-small">
              <div><dt className="text-stone">Area</dt><dd className="mt-1 font-semibold">{featured.area}</dd></div>
              <div><dt className="text-stone">Duration</dt><dd className="mt-1 font-semibold">{featured.duration}</dd></div>
            </dl>
            <Button to={`/projects/${featured.slug}`} variant="dark" icon={ArrowRight} className="mt-8">View project</Button>
          </div>
        </Reveal>
      )}

      {showFilter && (
        <div role="group" aria-label="Filter projects by service" className="mt-12 flex flex-wrap gap-2 md:mt-16">
          {[{ slug: 'all', title: 'All' }, ...chips].map((s) => (
            <button
              key={s.slug}
              type="button"
              aria-pressed={filter === s.slug}
              onClick={() => setFilter(s.slug)}
              className={cn(
                'h-10 rounded-full border px-5 text-small font-medium transition-colors duration-300',
                filter === s.slug ? 'border-ink bg-ink text-white' : 'border-line hover:border-ink',
              )}
            >
              {s.title}
            </button>
          ))}
        </div>
      )}

      <Reveal key={filter} stagger className={cn('grid gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8', showFilter ? 'mt-8' : 'mt-12')}>
        {shown.map((p) => (
          <ProjectCard key={p.slug} project={p} onOpen={() => setLightbox({ images: p.gallery, index: 0, title: p.title })} />
        ))}
      </Reveal>

      {lightbox && (
        <Lightbox
          images={lightbox.images}
          index={lightbox.index}
          title={lightbox.title}
          onIndex={(index) => setLightbox((l) => ({ ...l, index }))}
          onClose={() => setLightbox(null)}
        />
      )}
    </Section>
  )
}
