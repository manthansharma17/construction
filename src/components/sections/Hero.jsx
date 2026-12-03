import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { ArrowRight, ArrowUpRight, Check, Pause, Play } from 'lucide-react'
import { hero, site } from '../../data/site.js'
import { WhatsApp } from '../../lib/icons.jsx'
import { useQuote } from '../../lib/quote.jsx'
import { cn, prefersReducedMotion, waLink } from '../../lib/utils.js'
import Button from '../ui/Button.jsx'
import Container from '../ui/Container.jsx'
import { Highlight } from '../ui/SectionHeading.jsx'

const fadeUp = 'animate-[fade-up_700ms_var(--ease-out-expo)_both]'

function useSlideshow(count, interval) {
  const [still] = useState(prefersReducedMotion)
  const [{ active, prev }, setState] = useState({ active: 0, prev: null })
  const [playing, setPlaying] = useState(!still)
  const [hidden, setHidden] = useState(false)

  const go = (i) => setState((s) => (i === s.active ? s : { active: (i + count) % count, prev: s.active }))

  useEffect(() => {
    const onVisibility = () => setHidden(document.hidden)
    document.addEventListener('visibilitychange', onVisibility)
    return () => document.removeEventListener('visibilitychange', onVisibility)
  }, [])

  useEffect(() => {
    if (!playing || hidden || count < 2) return
    const id = setTimeout(() => setState((s) => ({ active: (s.active + 1) % count, prev: s.active })), interval)
    return () => clearTimeout(id)
  }, [active, playing, hidden, count, interval])

  return { active, prev, playing, still, go, toggle: () => setPlaying((p) => !p) }
}

export default function Hero() {
  const { open } = useQuote()
  const { slides, interval } = hero
  const { active, prev, playing, still, go, toggle } = useSlideshow(slides.length, interval)
  const current = slides[active]

  return (
    <section
      aria-labelledby="hero-title"
      aria-roledescription="carousel"
      className="relative -mt-16 h-svh min-h-[36rem] overflow-hidden bg-ink text-white md:-mt-20 md:h-[calc(100svh-2.5rem)] lg:sticky lg:top-0 motion-reduce:static"
    >
      <div className="absolute inset-0">
        {slides.map((slide, i) => (
          <div
            key={slide.image.src}
            aria-hidden={i !== active}
            className={cn('absolute inset-0 transition-opacity duration-[1400ms] ease-out', i === active ? 'z-[1] opacity-100' : 'opacity-0')}
          >
            <img
              src={slide.image.src}
              width={slide.image.width}
              height={slide.image.height}
              alt={slide.image.alt}
              decoding="async"
              {...(i === 0 ? { loading: 'eager', fetchPriority: 'high' } : { loading: 'lazy', fetchPriority: 'low' })}
              className={cn('h-full w-full object-cover', !still && (i === active || i === prev) && 'animate-[kenburns_9s_ease-out_both]')}
            />
          </div>
        ))}
        <div aria-hidden="true" className="absolute inset-0 z-[2] bg-ink/55 md:bg-transparent md:bg-[linear-gradient(90deg,rgb(17_17_17/0.85)_0%,rgb(17_17_17/0.55)_45%,rgb(17_17_17/0.15)_100%)]" />
        <div aria-hidden="true" className="absolute inset-x-0 bottom-0 z-[2] h-48 bg-gradient-to-t from-ink/70 to-transparent" />
      </div>

      <Container className="on-dark relative z-10 flex h-full flex-col justify-center pt-16 pb-36 md:pt-20 md:pb-32">
        <div className="max-w-3xl">
          <p className={cn('flex items-center gap-3 text-eyebrow font-semibold uppercase text-accent', fadeUp)}>
            <span aria-hidden="true" className="h-0.5 w-8 bg-accent" />
            {hero.eyebrow}
          </p>
          <h1 id="hero-title" className="mt-6 text-display font-semibold">
            {hero.lines.map((line, i) => (
              <span key={line} className="-mb-[0.1em] block overflow-hidden pb-[0.1em]">
                <span className="block animate-[line-up_900ms_var(--ease-out-expo)_both]" style={{ animationDelay: `${150 + i * 120}ms` }}>
                  <Highlight text={line} highlight={hero.highlight} />
                </span>
                {i < hero.lines.length - 1 && ' '}
              </span>
            ))}
          </h1>
          <p className={cn('mt-8 max-w-xl text-white/80 [animation-delay:600ms]', fadeUp)}>{hero.sub}</p>
          <div className={cn('mt-10 flex flex-wrap gap-4 [animation-delay:700ms]', fadeUp)}>
            <Button size="lg" icon={ArrowRight} onClick={() => open()}>Get Estimate</Button>
            <Button size="lg" variant="outline" icon={WhatsApp} iconPosition="left" href={waLink(site.whatsapp, site.whatsappMessage)} className="border-white/40 hover:border-white">
              WhatsApp us
            </Button>
          </div>
          <ul className={cn('mt-10 flex flex-wrap gap-x-8 gap-y-3 text-small text-white/75 [animation-delay:800ms]', fadeUp)}>
            {hero.trust.map((t) => (
              <li key={t} className="flex items-center gap-2">
                <Check aria-hidden="true" className="size-4 text-accent" />
                {t}
              </li>
            ))}
          </ul>
        </div>
      </Container>

      <Container className="on-dark absolute inset-x-0 bottom-0 z-10 flex items-end justify-between gap-6 pb-24 md:pb-10">
        <Link to={current.to} className="group/cap hidden items-center gap-2 text-small text-white/80 transition-colors hover:text-white sm:flex" aria-live={playing ? 'off' : 'polite'}>
          <span className="text-white/50">Project</span>
          <span key={active} className="animate-[fade-in_600ms_ease-out_both] font-medium">{current.caption}</span>
          <ArrowUpRight aria-hidden="true" className="size-4 transition-transform group-hover/cap:translate-x-0.5 group-hover/cap:-translate-y-0.5" />
        </Link>
        <div className="flex items-center gap-4">
          <div className="flex gap-1">
            {slides.map((slide, i) => (
              <button
                key={slide.image.src}
                type="button"
                onClick={() => go(i)}
                aria-label={`Show slide ${i + 1}: ${slide.caption}`}
                aria-current={i === active}
                className="group/dot flex h-8 w-8 items-center md:w-12"
              >
                <span className="relative h-0.5 w-full overflow-hidden bg-white/30 transition-colors group-hover/dot:bg-white/60">
                  {i === active && (
                    <span
                      key={`${active}-${playing}`}
                      className={cn('absolute inset-0 origin-left bg-accent', playing && !still && 'animate-[progress_var(--hero-interval)_linear_both]')}
                      style={{ '--hero-interval': `${interval}ms` }}
                    />
                  )}
                </span>
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={toggle}
            aria-label={playing ? 'Pause slideshow' : 'Play slideshow'}
            className="grid size-10 place-items-center rounded-full border border-white/30 transition-colors hover:border-white"
          >
            {playing ? <Pause aria-hidden="true" className="size-4" /> : <Play aria-hidden="true" className="size-4" />}
          </button>
        </div>
      </Container>
    </section>
  )
}
