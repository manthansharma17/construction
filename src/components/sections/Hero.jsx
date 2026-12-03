import { useEffect, useRef } from 'react'
import { ArrowRight, Check } from 'lucide-react'
import triangleAccent from '../../assets/shapes/triangle-1.svg'
import triangleInk from '../../assets/shapes/triangle-2.svg'
import triangleOutline from '../../assets/shapes/triangle-3.svg'
import { hero, site } from '../../data/site.js'
import { WhatsApp } from '../../lib/icons.jsx'
import { useQuote } from '../../lib/quote.jsx'
import { cn, waLink } from '../../lib/utils.js'
import Button from '../ui/Button.jsx'
import Container from '../ui/Container.jsx'
import LazyImage from '../ui/LazyImage.jsx'
import { Highlight } from '../ui/SectionHeading.jsx'

const shapes = [
  { src: triangleAccent, className: 'right-[-6rem] bottom-[-5rem] w-[22rem] animate-[drift-1_26s_ease-in-out_infinite] lg:right-[30%] lg:bottom-[-8rem] lg:w-[30rem]' },
  { src: triangleInk, className: 'top-[12%] right-[4%] w-16 animate-[drift-2_22s_ease-in-out_infinite] lg:w-24' },
  { src: triangleOutline, className: 'top-[18%] left-[-4rem] w-56 animate-[drift-3_30s_ease-in-out_infinite] opacity-20 lg:left-[-6rem] lg:w-80' },
]

function HeroVideo({ src, poster }) {
  const ref = useRef(null)
  useEffect(() => {
    const load = () => {
      ref.current.src = src
      ref.current.play?.().catch(() => {})
    }
    if (document.readyState === 'complete') load()
    else window.addEventListener('load', load, { once: true })
    return () => window.removeEventListener('load', load)
  }, [src])
  return <video ref={ref} muted loop playsInline preload="none" poster={poster} aria-hidden="true" className="absolute inset-0 h-full w-full object-cover motion-reduce:hidden" />
}

export default function Hero() {
  const { open } = useQuote()

  return (
    <section
      aria-labelledby="hero-title"
      className="relative overflow-hidden bg-paper lg:sticky lg:top-0 lg:h-[calc(100svh-7.5rem)] lg:min-h-[40rem] motion-reduce:static motion-reduce:h-auto"
    >
      {shapes.map((s) => (
        <img key={s.src} src={s.src} alt="" aria-hidden="true" width="400" height="346" className={cn('pointer-events-none absolute select-none motion-reduce:animate-none', s.className)} />
      ))}

      <Container className="relative grid h-full items-center gap-12 py-16 md:py-20 lg:grid-cols-12 lg:gap-16 lg:py-0">
        <div className="lg:col-span-7">
          <p className="flex animate-[fade-up_700ms_var(--ease-out-expo)_both] items-center gap-3 text-eyebrow font-semibold uppercase text-stone">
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
          <p className="mt-8 max-w-xl animate-[fade-up_700ms_var(--ease-out-expo)_both] text-body text-stone [animation-delay:600ms]">{hero.sub}</p>
          <div className="mt-10 flex animate-[fade-up_700ms_var(--ease-out-expo)_both] flex-wrap gap-4 [animation-delay:700ms]">
            <Button size="lg" icon={ArrowRight} onClick={() => open()}>Get Estimate</Button>
            <Button size="lg" variant="outline" icon={WhatsApp} iconPosition="left" href={waLink(site.whatsapp, site.whatsappMessage)}>
              WhatsApp us
            </Button>
          </div>
          <ul className="mt-12 flex animate-[fade-up_700ms_var(--ease-out-expo)_both] flex-wrap gap-x-8 gap-y-3 text-small text-stone [animation-delay:800ms]">
            {hero.trust.map((t) => (
              <li key={t} className="flex items-center gap-2">
                <Check aria-hidden="true" className="size-4 text-ink" />
                {t}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative lg:col-span-5">
          <div className="relative aspect-[4/5] overflow-hidden rounded-card shadow-card max-lg:max-h-[60svh] max-lg:aspect-[4/3] max-lg:w-full">
            <LazyImage
              {...hero.image}
              priority
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="absolute inset-0"
              imgClassName="animate-[settle_1400ms_var(--ease-out-expo)_both]"
            />
            {hero.video && <HeroVideo src={hero.video} poster={hero.image.src} />}
          </div>
        </div>
      </Container>
    </section>
  )
}
