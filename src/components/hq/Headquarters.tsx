'use client'

import { Component, createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, useSyncExternalStore, type ReactNode } from 'react'
import dynamic from 'next/dynamic'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowLeft, ArrowRight, X } from 'lucide-react'
import type { HallProject, HqService } from '@/data/headquarters'
import { useViewer, useViewing } from '@/components/showroom/Viewer'
import { visitor } from './visitor'

const Scene = dynamic(() => import('./Scene'), { ssr: false })

const HqContext = createContext<{ active: number; openService: (i: number) => void; services: HqService[] }>({ active: 0, openService: () => {}, services: [] })

/* Whether to run the 3D. Someone who has asked for less motion or less data gets the still version, and anyone can switch. */
const KEY = 'hk-3d'
const listeners = new Set<() => void>()
const tell = () => listeners.forEach((f) => f())
const listen = (f: () => void) => {
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
  listeners.add(f)
  motion.addEventListener('change', f)
  return () => { listeners.delete(f); motion.removeEventListener('change', f) }
}
let capable: boolean | undefined
let broken = false
function hasWebGL() {
  if (capable !== undefined) return capable
  const gl = document.createElement('canvas').getContext('webgl2', { failIfMajorPerformanceCaveat: true })
  capable = !!gl
  gl?.getExtension('WEBGL_lose_context')?.loseContext()
  return capable
}
type Mode = 'waiting' | 'on' | 'off' | 'unable'
function modeNow(): Mode {
  if (broken || !hasWebGL()) return 'unable'
  let chosen: string | null = null
  try { chosen = localStorage.getItem(KEY) } catch {}
  if (chosen) return chosen === 'on' ? 'on' : 'off'
  const saving = (navigator as { connection?: { saveData?: boolean } }).connection?.saveData
  return saving || window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'off' : 'on'
}
function choose(mode: 'on' | 'off') {
  try { localStorage.setItem(KEY, mode) } catch {}
  tell()
}
const giveUp = () => { broken = true; tell() }

class Guard extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false }
  static getDerivedStateFromError() { return { failed: true } }
  componentDidCatch() { giveUp() }
  render() { return this.state.failed ? null : this.props.children }
}

export function Headquarters({ projects, services, children }: { projects: HallProject[]; services: HqService[]; children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null)
  const mode = useSyncExternalStore(listen, modeNow, () => 'waiting' as Mode)
  const [start, setStart] = useState(false)
  const [ready, setReady] = useState(false)
  const [active, setActive] = useState(0)
  const [service, setService] = useState<number | null>(null)
  const [high] = useState(() => typeof window !== 'undefined' && window.matchMedia('(min-width: 1024px) and (pointer: fine)').matches && (navigator.hardwareConcurrency ?? 4) >= 6)
  const opener = useRef<HTMLElement | null>(null)
  const viewing = useViewing()
  const view = useViewer()

  // The page is readable first. The 3D code is only fetched once everything else has loaded.
  useEffect(() => {
    let idle = 0
    const soon = () => { idle = window.setTimeout(() => setStart(true), 150) }
    if (document.readyState === 'complete') soon()
    else window.addEventListener('load', soon, { once: true })
    return () => { window.clearTimeout(idle); window.removeEventListener('load', soon) }
  }, [])

  const openService = useCallback((i: number) => {
    opener.current = document.activeElement as HTMLElement
    visitor.spin = 0
    visitor.service = i
    setService(i)
  }, [])
  const stepTo = (i: number) => { visitor.spin = 0; visitor.service = i; setService(i) }
  const closeService = () => {
    visitor.service = null
    setService(null)
    opener.current?.focus({ preventScroll: true })
  }
  const list = useMemo(() => projects.map((p) => p.slug), [projects])
  const openProject = useCallback((slug: string) => view(slug, list, document.getElementById(`open-${slug}`)!), [view, list])
  const isReady = useCallback(() => setReady(true), [])

  const running = mode === 'on'
  const context = useMemo(() => ({ active, openService, services }), [active, openService, services])

  return (
    <HqContext value={context}>
      <div ref={root} className="hq-root" data-3d={running ? (ready ? 'on' : 'waiting') : mode}>
        <div className="hq-stage" aria-hidden="true">
          <Image src="/images/hq/opening-wide.webp" alt="" fill priority sizes="100vw" className="hq-poster max-lg:portrait:hidden" />
          <Image src="/images/hq/opening-tall.webp" alt="" fill priority sizes="100vw" className="hq-poster hidden max-lg:portrait:block" />
          {running && start && (
            <Guard>
              <Scene projects={projects} services={services} root={root} high={high} paused={viewing} onProject={openProject} onService={openService} onActive={setActive} onReady={isReady} onLost={giveUp} />
            </Guard>
          )}
        </div>
        <div className="hq-page">{children}</div>
        {(mode === 'on' || mode === 'off') && (
          <button type="button" className="hq-switch" onClick={() => { setReady(false); choose(running ? 'off' : 'on') }}>{running ? 'Turn 3D off' : 'Turn 3D on'}</button>
        )}
      </div>
      {service !== null && <ServicePanel i={service} services={services} onStep={stepTo} onClose={closeService} />}
    </HqContext>
  )
}

/** Opens a hall project in the same viewer as the portfolio */
export function OpenProject({ slug, name, list }: { slug: string; name: string; list: string[] }) {
  const open = useViewer()
  return <button id={`open-${slug}`} type="button" onClick={(e) => open(slug, list, e.currentTarget)} className="btn btn-primary">Open project<span className="sr-only">: {name}</span></button>
}

export function ServiceList() {
  const { active, openService, services } = useContext(HqContext)
  return (
    <ul className="hq-services">
      {services.map((s, i) => (
        <li key={s.id}><button type="button" data-active={active === i || undefined} aria-haspopup="dialog" onClick={() => openService(i)}>{s.name}</button></li>
      ))}
    </ul>
  )
}

function ServicePanel({ i, services, onStep, onClose }: { i: number; services: HqService[]; onStep: (i: number) => void; onClose: () => void }) {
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
      onKeyDown={(e) => { if (e.key === 'ArrowRight') step(1); if (e.key === 'ArrowLeft') step(-1) }}
      onPointerMove={(e) => { if (e.buttons && e.target === ref.current) visitor.spin += e.movementX * 0.012 }}>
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
