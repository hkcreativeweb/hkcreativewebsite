'use client'

import { useRef, useState, type CSSProperties, type PointerEvent } from 'react'
import { ArrowLeft, ArrowRight, Expand } from 'lucide-react'
import type { ShowProject } from '@/data/showroom'
import { Display, Status } from './Display'
import { useViewer } from './Viewer'

/** An arc of screens. Drag, swipe or use the arrows to turn it; the room takes the colour of the project in the centre. */
export function HeroStage({ projects }: { projects: ShowProject[] }) {
  const open = useViewer()
  const [active, setActive] = useState(0)
  const room = useRef<HTMLDivElement>(null)
  const drag = useRef<{ x: number; y: number; moved: boolean } | null>(null)
  const n = projects.length
  const p = projects[active]
  const turn = (by: number) => setActive((i) => (i + by + n) % n)
  // Shortest way round, so the arc has no end
  const place = (i: number) => ((i - active + n + Math.floor(n / 2)) % n) - Math.floor(n / 2)

  const down = (e: PointerEvent) => { if (e.button === 0) drag.current = { x: e.clientX, y: e.clientY, moved: false } }
  const move = (e: PointerEvent<HTMLDivElement>) => {
    const el = room.current!
    if (e.pointerType === 'mouse') {
      const box = el.getBoundingClientRect()
      el.style.setProperty('--px', ((e.clientX - box.left) / box.width - 0.5).toFixed(3))
      el.style.setProperty('--py', ((e.clientY - box.top) / box.height - 0.5).toFixed(3))
    }
    const d = drag.current
    if (!d) return
    const dx = e.clientX - d.x
    if (!d.moved && Math.abs(dx) > 8) {
      d.moved = true
      el.setPointerCapture(e.pointerId)
      el.dataset.dragging = ''
    }
    if (d.moved) el.style.setProperty('--drag', (dx / (el.clientWidth * 0.45)).toFixed(3))
  }
  const up = (e: PointerEvent) => {
    const el = room.current!
    const d = drag.current
    if (d?.moved) {
      const dx = e.clientX - d.x
      if (e.type === 'pointerup' && Math.abs(dx) > 40) turn(dx < 0 ? 1 : -1)
      delete el.dataset.dragging
      el.style.setProperty('--drag', '0')
      // The click that ends a drag must not open a project
      setTimeout(() => { drag.current = null })
    } else drag.current = null
  }

  return (
    <div role="group" aria-roledescription="carousel" aria-label="Selected projects">
      <div ref={room} className="arc" style={{ '--light': p.light } as CSSProperties} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}>
        <div className="arc-light" aria-hidden="true" />
        <ul className="arc-ring">
          {projects.map((project, i) => {
            const d = place(i)
            return (
              <li key={project.slug} className="arc-item" data-far={Math.abs(d) > 2 || undefined} aria-hidden={d !== 0} style={{ '--d': d, zIndex: 10 - Math.abs(d) } as CSSProperties}>
                <button type="button" tabIndex={d === 0 ? 0 : -1} draggable={false} aria-label={`Open preview of ${project.name}`} className="arc-screen" onClick={(e) => {
                  if (drag.current?.moved) return
                  if (d === 0) open(project.slug, projects.map((x) => x.slug), e.currentTarget)
                  else setActive(i)
                }}>
                  <Display p={project} sizes="(min-width: 1024px) 700px, 80vw" phoneSizes="160px" priority={i === 0} />
                </button>
              </li>
            )
          })}
        </ul>
      </div>
      <div className="relative z-10 mx-auto flex max-w-xl items-center justify-between gap-3 px-5">
        <button type="button" onClick={() => turn(-1)} aria-label="Previous project" className="knob"><ArrowLeft size={18} aria-hidden="true" /></button>
        <div className="min-w-0 text-center">
          <p aria-live="polite" className="flex flex-wrap items-center justify-center gap-x-3 font-display text-lg font-semibold">{p.name} <Status kind={p.kind} /></p>
          <button type="button" onClick={(e) => open(p.slug, projects.map((x) => x.slug), e.currentTarget)} className="quiet-link"><Expand size={14} aria-hidden="true" /> Open preview<span className="sr-only"> of {p.name}</span></button>
        </div>
        <button type="button" onClick={() => turn(1)} aria-label="Next project" className="knob"><ArrowRight size={18} aria-hidden="true" /></button>
      </div>
    </div>
  )
}

