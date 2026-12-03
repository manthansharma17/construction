import { Phone } from 'lucide-react'
import { site } from '../../data/site.js'
import { useScrollDirection } from '../../hooks/useScrollDirection.js'
import { WhatsApp } from '../../lib/icons.jsx'
import { useQuote } from '../../lib/quote.jsx'
import { cn, telLink, waLink } from '../../lib/utils.js'

export default function StickyCTA() {
  const { scrolled } = useScrollDirection()
  const { open } = useQuote()
  const wa = waLink(site.whatsapp, site.whatsappMessage)

  return (
    <>
      <div
        className={cn(
          'fixed right-6 bottom-6 z-40 hidden flex-col items-end gap-4 transition-[opacity,transform] duration-500 ease-out-expo md:flex',
          scrolled ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0',
        )}
      >
        <a
          href={wa}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          className="grid size-14 place-items-center rounded-full bg-[#25D366] text-ink shadow-card transition-transform duration-300 ease-out-expo hover:-translate-y-1"
        >
          <WhatsApp aria-hidden="true" className="size-7" />
        </a>
        <button
          type="button"
          onClick={() => open()}
          className="h-14 rounded-full bg-accent px-8 text-[0.9375rem] font-semibold text-ink shadow-card transition-[transform,background-color] duration-300 ease-out-expo hover:-translate-y-1 hover:bg-accent-hover"
        >
          Get Estimate
        </button>
      </div>

      <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-3 border-t border-line bg-white pb-[env(safe-area-inset-bottom)] text-small font-semibold md:hidden">
        <a href={telLink(site.phone)} className="flex h-16 flex-col items-center justify-center gap-1">
          <Phone aria-hidden="true" className="size-5" />
          Call
        </a>
        <a href={wa} target="_blank" rel="noopener noreferrer" className="flex h-16 flex-col items-center justify-center gap-1 border-x border-line">
          <WhatsApp aria-hidden="true" className="size-5" />
          WhatsApp
        </a>
        <button type="button" onClick={() => open()} className="flex h-16 items-center justify-center bg-accent px-2">
          Get Estimate
        </button>
      </div>
    </>
  )
}
