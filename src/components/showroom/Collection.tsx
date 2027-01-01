'use client'

import { useRef, useState, useSyncExternalStore } from 'react'
import { flushSync } from 'react-dom'
import Link from 'next/link'
import type { ShowProject } from '@/data/showroom'
import { Display, Status, lit } from './Display'
import { Tilt } from './Tilt'
import { useViewer } from './Viewer'

const slugOf = (c: string) => c.toLowerCase().replace(/ /g, '-')
const subscribe = () => () => {}

/** Every project, filtered by category or to client work. The filter is kept in the address, so links and the Back button return to it. */
export function Collection({ projects, filters }: { projects: ShowProject[]; filters: string[] }) {
  const open = useViewer()
  const fromUrl = useSyncExternalStore(subscribe, () => new URLSearchParams(window.location.search).get('filter'), () => null)
  const [chosen, setChosen] = useState<string | null>(null)
  const [all] = filters
  const filter = chosen ?? filters.find((f) => slugOf(f) === fromUrl) ?? all
  const inFilter = (f: string) => (f === all ? projects : projects.filter((p) => (f === 'Client Work' ? p.kind === 'Client work' : (p.categories as string[]).includes(f))))
  const shown = inFilter(filter)
  const grid = useRef<HTMLUListElement>(null)
  const top = useRef<HTMLDivElement>(null)

  const choose = (f: string) => {
    const items = () => [...grid.current!.children] as HTMLElement[]
    const before = new Map(items().map((el) => [el.dataset.slug, el.getBoundingClientRect()]))
    flushSync(() => setChosen(f))
    const url = new URL(window.location.href)
    if (f === all) url.searchParams.delete('filter')
    else url.searchParams.set('filter', slugOf(f))
    window.history.replaceState(null, '', url)
    // A shorter list could leave the visitor below it
    if (top.current!.getBoundingClientRect().top < 0) top.current!.scrollIntoView({ behavior: 'instant' })
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    // Projects that stay glide to their new places; new ones step forward out of the dark
    for (const el of items()) {
      const now = el.getBoundingClientRect()
      if (now.top > window.innerHeight || now.bottom < 0) continue
      const was = before.get(el.dataset.slug)
      const near = was && Math.abs(was.top - now.top) < window.innerHeight
      el.animate(
        near ? [{ transform: `translate(${was.left - now.left}px, ${was.top - now.top}px)` }, { transform: 'none' }] : [{ opacity: 0, transform: 'perspective(900px) translateZ(-220px)' }, { opacity: 1, transform: 'none' }],
        { duration: 520, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' },
      )
    }
  }

  return (
    <div ref={top} className="scroll-mt-18">
      <div className="controls">
        <div className="wrap">
          <div role="group" aria-label="Filter projects by category" className="controls-row">
            {filters.map((f) => (
              <button key={f} type="button" aria-pressed={filter === f} onClick={(e) => { choose(f); e.currentTarget.scrollIntoView({ block: 'nearest', inline: 'center' }) }} className="control">
                {f} <span className="control-count"><span className="sr-only">, </span>{inFilter(f).length}<span className="sr-only">{inFilter(f).length === 1 ? ' project' : ' projects'}</span></span>
              </button>
            ))}
          </div>
        </div>
      </div>
      <p role="status" className="wrap pt-8 text-sm text-(--fog)">Showing {shown.length} of {projects.length} projects</p>
      <ul ref={grid} className="wrap wall">
        {shown.map((p) => (
          <li key={p.slug} data-slug={p.slug} style={lit(p)} className="exhibit">
            <Tilt className="alcove">
              <Display p={p} sizes="(min-width: 1280px) 380px, (min-width: 768px) 44vw, 84vw" phoneSizes="110px" />
            </Tilt>
            <div className="mt-5">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h3 className="font-display text-xl font-semibold">
                  <button type="button" className="exhibit-open" onClick={(e) => open(p.slug, shown.map((x) => x.slug), e.currentTarget)}><span className="sr-only">Open preview of </span>{p.name}</button>
                </h3>
                <Status kind={p.kind} />
              </div>
              <p className="mt-2 font-display text-lg leading-snug">{p.story.title}</p>
              <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-(--fog)">{p.description}</p>
              <p className="mt-2 text-sm text-(--fog)">{p.categories.join(', ')}</p>
              <Link href={`/work/${p.slug}#story`} className="quiet-link relative z-10">{p.story.action}<span className="sr-only">: the {p.name} story</span></Link>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
