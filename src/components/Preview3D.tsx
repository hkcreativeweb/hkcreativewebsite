'use client'

import { useState } from 'react'
import { Box } from 'lucide-react'
import { Lightbox } from '@/components/Lightbox'

/** A 3D preview that downloads nothing until the visitor asks for it. */
export function Preview3D({ title, src, className = 'btn btn-secondary' }: { title: string; src: string; className?: string }) {
  const [open, setOpen] = useState(false)
  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className={className}><Box size={16} aria-hidden="true" /> Preview in 3D<span className="sr-only">: {title}</span></button>
      {open && (
        <Lightbox label={`${title} 3D preview`} onClose={() => setOpen(false)}>
          <div className="h-full px-3 pt-20 pb-3 sm:px-6 sm:pb-6">
            <iframe src={src} title={`${title}, interactive 3D`} allow="fullscreen" className="size-full rounded-2xl border-0 bg-[#f7f8f9]" />
          </div>
        </Lightbox>
      )}
    </>
  )
}
