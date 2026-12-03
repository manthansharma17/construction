import { useEffect } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import Modal from './Modal.jsx'

export default function Lightbox({ images, index, onClose, onIndex, title = 'Project photos' }) {
  const open = index !== null && index !== undefined
  const count = images.length
  const go = (step) => onIndex((index + step + count) % count)

  useEffect(() => {
    if (!open) return
    const onKey = (e) => {
      if (e.key === 'ArrowRight') onIndex((index + 1) % count)
      if (e.key === 'ArrowLeft') onIndex((index - 1 + count) % count)
    }
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open, index, count, onIndex])

  if (!open) return null
  const image = images[index]

  return (
    <Modal open onClose={onClose} title={title} hideTitle dark className="flex flex-col sm:max-w-6xl">
      <figure className="flex flex-1 flex-col">
        <img key={image.src} src={image.src} width={image.width} height={image.height} alt={image.alt} className="mx-auto max-h-[70svh] w-auto animate-[fade-in_300ms_var(--ease-out-expo)_both] rounded-lg object-contain" />
        <figcaption className="mt-6 flex items-center justify-between gap-4 text-small text-white/70">
          <span>{image.alt}</span>
          <span className="flex items-center gap-2">
            <button type="button" onClick={() => go(-1)} aria-label="Previous photo" className="grid size-10 place-items-center rounded-full border border-white/20 transition-colors hover:border-white">
              <ChevronLeft aria-hidden="true" className="size-5" />
            </button>
            <span aria-live="polite" className="min-w-14 text-center tabular-nums">{index + 1} / {count}</span>
            <button type="button" onClick={() => go(1)} aria-label="Next photo" className="grid size-10 place-items-center rounded-full border border-white/20 transition-colors hover:border-white">
              <ChevronRight aria-hidden="true" className="size-5" />
            </button>
          </span>
        </figcaption>
      </figure>
    </Modal>
  )
}
