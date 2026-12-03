import Meta from '../components/layout/Meta.jsx'
import { useState } from 'react'
import { Link, useParams } from 'react-router'
import { ArrowRight, Expand } from 'lucide-react'
import FinalCTA from '../components/sections/FinalCTA.jsx'
import PageHeader from '../components/sections/PageHeader.jsx'
import BeforeAfter from '../components/ui/BeforeAfter.jsx'
import Button from '../components/ui/Button.jsx'
import LazyImage from '../components/ui/LazyImage.jsx'
import Lightbox from '../components/ui/Lightbox.jsx'
import Reveal from '../components/ui/Reveal.jsx'
import Section from '../components/ui/Section.jsx'
import SectionHeading from '../components/ui/SectionHeading.jsx'
import { pages } from '../data/pages.js'
import { findProject, projects } from '../data/projects.js'
import { findService } from '../data/services.js'
import { useQuote } from '../lib/quote.jsx'
import NotFound from './NotFound.jsx'

export default function ProjectDetail() {
  const { slug } = useParams()
  const { open } = useQuote()
  const [photo, setPhoto] = useState(null)
  const project = findProject(slug)
  if (!project) return <NotFound />

  const copy = pages.project
  const service = findService(project.service)
  const next = projects[(projects.indexOf(project) + 1) % projects.length]
  const facts = [
    { label: 'Service', value: service?.title },
    { label: 'Location', value: project.location },
    { label: 'Year', value: project.year },
    { label: 'Area', value: project.area },
    { label: 'Duration', value: project.duration },
  ].filter((f) => f.value)

  return (
    <>
      <Meta title={project.title} description={project.summary} image={project.cover.src} />
      <PageHeader
        eyebrow={service?.title}
        title={project.title}
        intro={project.summary}
        image={project.cover}
        crumbs={[{ label: 'Projects', to: '/projects' }, { label: project.title, to: `/projects/${slug}` }]}
      >
        <Button size="lg" icon={ArrowRight} onClick={() => open(project.service)}>{copy.cta}</Button>
      </PageHeader>

      <Section tight>
        <Reveal as="ul" childAs="li" stagger step={80} aria-label={copy.factsLabel} className="grid grid-cols-2 gap-x-8 gap-y-10 md:grid-cols-3 lg:grid-cols-5">
          {facts.map((f) => (
            <div key={f.label} className="border-l-2 border-accent pl-6">
              <p className="text-eyebrow font-semibold uppercase text-stone">{f.label}</p>
              <p className="mt-2 text-h3 font-semibold">{f.value}</p>
            </div>
          ))}
        </Reveal>
      </Section>

      {project.before && project.after && (
        <Section tone="paper" aria-labelledby="before-after-title">
          <SectionHeading id="before-after-title" eyebrow={copy.beforeAfterEyebrow} title={copy.beforeAfterTitle} />
          <Reveal className="mt-12 md:mt-16">
            <BeforeAfter before={project.before} after={project.after} className="mx-auto max-w-5xl" />
          </Reveal>
        </Section>
      )}

      <Section aria-labelledby="gallery-title">
        <SectionHeading id="gallery-title" eyebrow={copy.galleryEyebrow} title={copy.galleryTitle} />
        <Reveal stagger className="mt-12 grid gap-6 md:mt-16 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {project.gallery.map((image, i) => (
            <button
              key={image.src}
              type="button"
              onClick={() => setPhoto(i)}
              aria-label={`Open photo ${i + 1} of ${project.gallery.length}`}
              className="group relative block w-full overflow-hidden rounded-card"
            >
              <LazyImage {...image} zoomOnHover className="aspect-[4/3]" sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw" />
              <span className="absolute right-4 bottom-4 grid size-10 place-items-center rounded-full bg-white/90 text-ink opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <Expand aria-hidden="true" className="size-4" />
              </span>
            </button>
          ))}
        </Reveal>
      </Section>

      <Section tone="ink" tight>
        <Link to={`/projects/${next.slug}`} className="group grid items-center gap-8 md:grid-cols-12">
          <span className="md:col-span-7">
            <span className="flex items-center gap-3 text-eyebrow font-semibold uppercase text-accent">
              <span aria-hidden="true" className="h-0.5 w-8 bg-accent" />
              {copy.next}
            </span>
            <span className="mt-4 flex items-center gap-4 text-h1 font-semibold">
              {next.title}
              <ArrowRight aria-hidden="true" className="size-8 shrink-0 transition-transform duration-300 ease-out-expo group-hover:translate-x-2" />
            </span>
          </span>
          <LazyImage {...next.cover} zoomOnHover className="aspect-[16/9] rounded-card md:col-span-5" sizes="(min-width: 768px) 40vw, 100vw" />
        </Link>
      </Section>

      <FinalCTA service={project.service} />

      {photo !== null && (
        <Lightbox images={project.gallery} index={photo} title={project.title} onIndex={setPhoto} onClose={() => setPhoto(null)} />
      )}
    </>
  )
}
