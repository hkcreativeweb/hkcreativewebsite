'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { ArrowLeft, ArrowRight, Plus, X } from 'lucide-react'
import type { HomeService } from '@/data/home'
import { useViewer } from '@/components/showroom/Viewer'

/** Opens a project in the same viewer as the portfolio. The button's target covers its whole card. */
export function OpenProject({ slug, name, list }: { slug: string; name: string; list: string[] }) {
  const open = useViewer()
  return <button id={`open-${slug}`} type="button" onClick={(e) => open(slug, list, e.currentTarget)} className="hq-open">Open project<span className="sr-only">: {name}</span></button>
}

export function Services({ services }: { services: HomeService[] }) {
  const [at, setAt] = useState<number | null>(null)
  const opener = useRef<HTMLElement | null>(null)
  return (
    <>
      <ul className="hq-services">
        {services.map((s, i) => (
          <li key={s.id}>
            <button type="button" aria-haspopup="dialog" onClick={(e) => { opener.current = e.currentTarget; setAt(i) }}>
              <span><strong>{s.name}</strong><span>{s.text}</span></span>
              <Plus size={20} aria-hidden="true" />
            </button>
          </li>
        ))}
      </ul>
      {at !== null && <ServicePanel i={at} services={services} onStep={setAt} onClose={() => { setAt(null); opener.current?.focus({ preventScroll: true }) }} />}
    </>
  )
}

function ServicePanel({ i, services, onStep, onClose }: { i: number; services: HomeService[]; onStep: (i: number) => void; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)
  const s = services[i]
  useEffect(() => {
    const el = ref.current!
    if (!el.open) el.showModal()
    const page = document.documentElement
    page.style.paddingRight = `${window.innerWidth - page.clientWidth}px`
    page.style.overflow = 'hidden'
    return () => { page.style.overflow = ''; page.style.paddingRight = '' }
  }, [])
  const step = (by: number) => onStep((i + by + services.length) % services.length)

  return (
    <dialog ref={ref} aria-labelledby="service-h" className="hq hq-dialog" onClose={onClose} onClick={(e) => { if (e.target === ref.current) ref.current!.close() }}
      onKeyDown={(e) => { if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1) }}>
      <div className="hq-dialog-panel">
        <div className="flex items-start justify-between gap-4">
          <h2 id="service-h" className="h2">{s.name}</h2>
          <button type="button" autoFocus onClick={() => ref.current!.close()} aria-label="Close" className="hq-round shrink-0"><X size={20} aria-hidden="true" /></button>
        </div>
        <div key={s.id} className="fade-in">
          <p className="lead mt-4">{s.text}</p>
          <h3 className="mt-7 font-semibold">What you get</h3>
          <ul className="mt-2 list-disc space-y-1.5 pl-5 text-body">{s.gets.map((g) => <li key={g}>{g}</li>)}</ul>
          <h3 className="mt-6 font-semibold">It suits you if</h3>
          <p className="mt-1 text-body">{s.suits}</p>
          {s.proof && <p className="mt-6">See it at work: <Link href={`/work/${s.proof.slug}`} className="text-link">{s.proof.text}</Link></p>}
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href={`/contact?service=${s.enquiry}`} className="btn btn-primary">Start a project</Link>
            {!s.more.href.startsWith('/contact') && <Link href={s.more.href} className="btn btn-secondary">{s.more.label}</Link>}
          </div>
        </div>
        <div className="mt-8 flex items-center justify-between border-t border-line pt-3">
          <button type="button" onClick={() => step(-1)} className="hq-step"><ArrowLeft size={16} aria-hidden="true" /> Previous<span className="sr-only"> service</span></button>
          <button type="button" onClick={() => step(1)} className="hq-step">Next<span className="sr-only"> service</span> <ArrowRight size={16} aria-hidden="true" /></button>
        </div>
      </div>
    </dialog>
  )
}
