import { ChevronRight } from 'lucide-react'
import { Link } from 'react-router'
import { cn } from '../../lib/utils.js'
import LazyImage from '../ui/LazyImage.jsx'
import Section from '../ui/Section.jsx'
import SectionHeading from '../ui/SectionHeading.jsx'

export default function PageHeader({ eyebrow, title, highlight, intro, crumbs = [], image, children }) {
  const trail = [{ label: 'Home', to: '/' }, ...crumbs]

  return (
    <Section tone="paper" tight className="overflow-hidden" containerClassName={cn(image && 'grid items-center gap-12 lg:grid-cols-12 lg:gap-16')}>
      <div className={cn('py-4 md:py-8', image && 'lg:col-span-6')}>
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-2 text-small text-stone">
            {trail.map((c, i) => (
              <li key={c.label} className="flex items-center gap-2">
                {i > 0 && <ChevronRight aria-hidden="true" className="size-3.5" />}
                {i < trail.length - 1 ? (
                  <Link to={c.to} className="transition-colors hover:text-ink">{c.label}</Link>
                ) : (
                  <span aria-current="page" className="font-medium text-ink">{c.label}</span>
                )}
              </li>
            ))}
          </ol>
        </nav>
        <SectionHeading as="h1" size="h1" eyebrow={eyebrow} title={title} highlight={highlight} intro={intro} className="mt-10 md:mt-12">
          {children && <div className="mt-10 flex flex-wrap gap-4">{children}</div>}
        </SectionHeading>
      </div>
      {image && (
        <LazyImage
          {...image}
          priority
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="aspect-[4/3] animate-[wipe-up_1200ms_var(--ease-out-expo)_200ms_both] rounded-card lg:col-span-6"
          imgClassName="animate-[kenburns_1800ms_var(--ease-out-expo)_both]"
        />
      )}
    </Section>
  )
}
