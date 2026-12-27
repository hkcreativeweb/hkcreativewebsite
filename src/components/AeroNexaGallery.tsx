'use client'

import { useState } from 'react'
import Image from 'next/image'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { Lightbox } from '@/components/Lightbox'

export type Shot = { name: string; caption: string; wide?: boolean }

const src = (s: Shot) => `/images/portfolio/aeronexa-${s.name}-1440.webp`

export function AeroNexaGallery({ shots }: { shots: Shot[] }) {
  const [open, setOpen] = useState<number | null>(null)
  const step = (by: number) => setOpen((i) => (i === null ? i : (i + by + shots.length) % shots.length))
  const shot = open === null ? null : shots[open]
  return (
    <>
      <ul className="grid grid-flow-dense gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {shots.map((s, i) => (
          <li key={s.name} className={s.wide ? 'sm:col-span-2 sm:row-span-2' : ''}>
            <figure className="h-full">
              <button type="button" onClick={() => setOpen(i)} aria-label={`View full screen: ${s.caption}`} className="group relative block aspect-[16/10] w-full cursor-zoom-in overflow-hidden rounded-2xl bg-[#10141b]">
                <Image src={src(s)} alt={s.caption} fill sizes={s.wide ? '(min-width: 1024px) 810px, 92vw' : '(min-width: 1024px) 400px, 92vw'} className="object-cover object-top transition-transform duration-700 group-hover:scale-105" />
              </button>
              <figcaption className="mt-2 text-sm text-body">{s.caption}</figcaption>
            </figure>
          </li>
        ))}
      </ul>
      {shot && (
        <Lightbox label={shot.caption} onClose={() => setOpen(null)} onKey={(k) => (k === 'ArrowRight' ? step(1) : k === 'ArrowLeft' ? step(-1) : null)}>
          <div className="flex min-h-full flex-col items-center justify-center gap-4 px-4 py-20">
            <div className="relative h-[70vh] w-full"><Image src={src(shot)} alt={shot.caption} fill sizes="100vw" className="object-contain" /></div>
            <p className="text-center text-white/85">{shot.caption}</p>
            <div className="flex gap-2">
              <button type="button" onClick={() => step(-1)} aria-label="Previous image" className="btn btn-ghost !px-4"><ArrowLeft size={18} aria-hidden="true" /></button>
              <button type="button" onClick={() => step(1)} aria-label="Next image" className="btn btn-ghost !px-4"><ArrowRight size={18} aria-hidden="true" /></button>
            </div>
          </div>
        </Lightbox>
      )}
    </>
  )
}
