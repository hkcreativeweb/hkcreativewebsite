'use client'

import { useEffect, useRef, type ReactNode } from 'react'
import { X } from 'lucide-react'

/** Full-screen view using the native dialog: focus stays inside, Escape closes, focus returns to the opener. */
export function Lightbox({ label, onClose, onKey, children }: { label: string; onClose: () => void; onKey?: (key: string) => void; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const dialog = ref.current!
    if (!dialog.open) dialog.showModal()
    document.documentElement.style.overflow = 'hidden'
    return () => { document.documentElement.style.overflow = '' }
  }, [])

  return (
    <dialog ref={ref} aria-label={label} onClose={onClose} onKeyDown={(e) => onKey?.(e.key)} className="on-dark fade-in m-0 h-dvh max-h-none w-screen max-w-none overflow-y-auto overscroll-contain border-0 p-0">
      <button type="button" autoFocus onClick={() => ref.current!.close()} aria-label="Close preview" className="fixed top-4 right-4 z-10 grid size-12 place-items-center rounded-full bg-white text-ink shadow-lg">
        <X size={20} aria-hidden="true" />
      </button>
      {children}
    </dialog>
  )
}
