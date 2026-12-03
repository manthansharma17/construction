import { useEffect, useId, useRef } from 'react'
import { createPortal } from 'react-dom'
import { X } from 'lucide-react'
import { useLockBody } from '../../hooks/useLockBody.js'
import { cn } from '../../lib/utils.js'

const FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'

export default function Modal({ open, onClose, title, hideTitle = false, dark = false, fullscreen = false, className, children }) {
  const titleId = useId()
  const panel = useRef(null)
  const closeRef = useRef(onClose)
  closeRef.current = onClose
  useLockBody(open)

  useEffect(() => {
    if (!open) return
    const opener = document.activeElement
    const node = panel.current
    const first = node.querySelector(`[data-autofocus], ${FOCUSABLE}`)
    ;(first ?? node).focus()

    const onKey = (e) => {
      if (e.key === 'Escape') {
        e.stopPropagation()
        closeRef.current()
      }
      if (e.key !== 'Tab') return
      const focusables = [...node.querySelectorAll(FOCUSABLE)]
      if (!focusables.length) return e.preventDefault()
      const firstEl = focusables[0]
      const lastEl = focusables[focusables.length - 1]
      if (e.shiftKey && document.activeElement === firstEl) {
        e.preventDefault()
        lastEl.focus()
      } else if (!e.shiftKey && document.activeElement === lastEl) {
        e.preventDefault()
        firstEl.focus()
      }
    }
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('keydown', onKey)
      opener?.focus?.()
    }
  }, [open])

  if (!open) return null

  return createPortal(
    <div className={cn('fixed inset-0 z-[100] flex justify-center', !fullscreen && 'items-end sm:items-center sm:p-6')}>
      <div aria-hidden="true" onClick={onClose} className="absolute inset-0 animate-[fade-in_300ms_var(--ease-out-expo)_both] bg-ink/70 backdrop-blur-sm" />
      <div
        ref={panel}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        className={cn(
          'relative w-full animate-[modal-in_400ms_var(--ease-out-expo)_both] overflow-y-auto outline-none',
          fullscreen ? 'h-full p-4' : 'max-h-[92svh] rounded-t-card p-6 sm:max-w-xl sm:rounded-card md:p-10',
          dark ? 'on-dark bg-ink text-white' : 'bg-white text-ink',
          className,
        )}
      >
        <div className="mb-6 flex items-start justify-between gap-6">
          <h2 id={titleId} className={cn('text-h3 font-semibold', hideTitle && 'sr-only')}>{title}</h2>
          <button type="button" onClick={onClose} aria-label="Close" className="-mt-2 -mr-2 ml-auto grid size-10 shrink-0 place-items-center rounded-full transition-colors hover:bg-current/10">
            <X aria-hidden="true" className="size-5" />
          </button>
        </div>
        {children}
      </div>
    </div>,
    document.body,
  )
}
