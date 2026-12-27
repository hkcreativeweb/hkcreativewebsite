'use client'

import { useRef, useState } from 'react'
import Link from 'next/link'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { allProjects } from '@/data/projects'
import { ProjectCover } from '@/components/Mockups'

const slugs = ['aeronexa', 'ramadan-2027', 'rizqshop', 'fuel-crisis-england', 'sultan-and-grove', 'sterling-transfers', 'local-restaurant-tiktoks']
const work = slugs.map((s) => allProjects.find((p) => p.slug === s)!)

/** One large project at a time. Swipe, scroll, use the arrows or pick a name. Never moves on its own. */
export function WorkSlider() {
  const track = useRef<HTMLUListElement>(null)
  const [at, setAt] = useState(0)
  const go = (i: number) => {
    const el = track.current
    if (el) el.scrollTo({ left: ((i + work.length) % work.length) * el.clientWidth })
  }

  return (
    <div role="group" aria-roledescription="carousel" aria-label="Featured projects">
      <ul ref={track} onScroll={(e) => setAt(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))} className="flex snap-x snap-mandatory overflow-x-auto scroll-smooth [scrollbar-width:none] motion-reduce:scroll-auto [&::-webkit-scrollbar]:hidden">
        {work.map((p, i) => (
          <li key={p.slug} inert={i !== at} aria-label={`${i + 1} of ${work.length}: ${p.title}`} className="grid w-full shrink-0 snap-start content-start gap-6 lg:grid-cols-12 lg:gap-10">
            <Link href={`/work/${p.slug}`} tabIndex={-1} aria-hidden="true" className="overflow-hidden rounded-lg lg:col-span-8"><ProjectCover p={p} sizes="(min-width: 1024px) 820px, 92vw" /></Link>
            <div className="lg:col-span-4 lg:self-end">
              <p className="text-xs font-bold tracking-[0.18em] text-body uppercase">{p.kind} · {p.categories.join(', ')}</p>
              <h3 className="mt-3 font-display text-3xl font-bold sm:text-4xl">{p.title}</h3>
              <p className="mt-3 leading-relaxed text-body">{p.description}</p>
              <Link href={`/work/${p.slug}`} className="text-link mt-5 inline-flex items-center gap-1.5">Read about this project <ArrowRight size={16} aria-hidden="true" /></Link>
            </div>
          </li>
        ))}
      </ul>
      <div className="mt-8 flex items-center justify-between gap-4 border-t border-line pt-4">
        <ul className="hidden flex-wrap gap-x-6 gap-y-1 md:flex">
          {work.map((p, i) => <li key={p.slug}><button type="button" aria-current={i === at || undefined} onClick={() => go(i)} className="min-h-11 text-sm font-semibold text-body hover:text-ink aria-[current]:text-violet aria-[current]:underline aria-[current]:underline-offset-8">{p.title}</button></li>)}
        </ul>
        <p aria-live="polite" className="text-sm font-semibold md:hidden">{at + 1} / {work.length}</p>
        <div className="flex gap-2">
          <button type="button" aria-label="Previous project" onClick={() => go(at - 1)} className="grid size-12 place-items-center rounded-md border border-ink/25 hover:bg-ink hover:text-white"><ArrowLeft size={18} aria-hidden="true" /></button>
          <button type="button" aria-label="Next project" onClick={() => go(at + 1)} className="grid size-12 place-items-center rounded-md border border-ink/25 hover:bg-ink hover:text-white"><ArrowRight size={18} aria-hidden="true" /></button>
        </div>
      </div>
    </div>
  )
}
