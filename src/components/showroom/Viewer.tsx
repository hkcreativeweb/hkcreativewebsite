'use client'

import { createContext, useCallback, useContext, useEffect, useLayoutEffect, useRef, useState, type KeyboardEvent, type ReactNode } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowLeft, ArrowRight, ArrowUpRight, Box, Expand, Monitor, Shrink, Smartphone, X } from 'lucide-react'
import type { ShowProject } from '@/data/showroom'
import { DesktopScreen, MobileScreen } from '@/components/Mockups'
import { Status, lit } from './Display'

type OpenProject = (slug: string, list: string[], from: HTMLElement) => void
type Session = { slug: string; list: string[]; from: HTMLElement }

const ViewerContext = createContext<OpenProject>(() => {})
export const useViewer = () => useContext(ViewerContext)

const ViewingContext = createContext(false)
/** Whether a project is open, so anything busy behind it can rest */
export const useViewing = () => useContext(ViewingContext)

const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
const EASE = 'cubic-bezier(0.22, 1, 0.36, 1)'

/** Lets anything on the page open a project without leaving it. `embeds` are the sites that may be shown in a frame. */
export function ViewerProvider({ projects, embeds, children }: { projects: ShowProject[]; embeds: string[]; children: ReactNode }) {
  const [session, setSession] = useState<Session | null>(null)

  const open = useCallback<OpenProject>((slug, list, from) => {
    // One history entry, so Back closes the viewer instead of leaving the portfolio
    if (!window.history.state?.viewer) window.history.pushState({ viewer: true }, '')
    setSession({ slug, list, from })
  }, [])

  useEffect(() => {
    const back = () => setSession(null)
    window.addEventListener('popstate', back)
    return () => window.removeEventListener('popstate', back)
  }, [])

  return (
    <ViewerContext value={open}>
      <ViewingContext value={session !== null}>{children}</ViewingContext>
      {session && <Viewer session={session} projects={projects} embeds={embeds} onClose={() => setSession(null)} />}
    </ViewerContext>
  )
}

function Viewer({ session, projects, embeds, onClose }: { session: Session; projects: ShowProject[]; embeds: string[]; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const panel = useRef<HTMLDivElement>(null)
  const closeButton = useRef<HTMLButtonElement>(null)
  const closing = useRef(false)
  const [slug, setSlug] = useState(session.slug)
  const [small] = useState(() => window.matchMedia('(max-width: 767px)').matches)
  const [device, setDevice] = useState<'desktop' | 'mobile'>(small ? 'mobile' : 'desktop')
  const [full, setFull] = useState(false)
  const [shot, setShot] = useState<number | null>(null)
  const [in3d, setIn3d] = useState(false)
  const p = projects.find((x) => x.slug === slug)!
  const social = p.kind === 'Social content'
  const canEmbed = embeds.includes(p.slug)

  /** Where the panel would sit if it were shrunk onto the display that opened it */
  const origin = () => {
    const from = (session.from.closest('.exhibit, .bay, .arc-item') ?? session.from).querySelector('.monitor, .display') ?? session.from
    const a = from.getBoundingClientRect()
    const b = panel.current!.getBoundingClientRect()
    if (!a.width || a.bottom < 0 || a.top > window.innerHeight) return 'scale(0.94)'
    return `translate(${a.left + a.width / 2 - b.left - b.width / 2}px, ${a.top + a.height / 2 - b.top - b.height / 2}px) scale(${a.width / b.width}, ${a.height / b.height})`
  }

  useLayoutEffect(() => {
    const el = dialog.current!
    const root = document.documentElement
    if (!el.open) el.showModal()
    closeButton.current!.focus()
    // Hold the page still, without a jump where the scrollbar was
    root.style.paddingRight = `${window.innerWidth - root.clientWidth}px`
    root.style.overflow = 'hidden'
    if (!reduced()) panel.current!.animate([{ transform: origin(), opacity: 0.4 }, { transform: 'none', opacity: 1 }], { duration: 560, easing: EASE })
    const { from } = session
    return () => {
      root.style.overflow = ''
      root.style.paddingRight = ''
      // The page behind can only take focus once the dialog has closed
      if (el.open) el.close()
      from.focus({ preventScroll: true })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps -- runs once per opening; the parent remounts this for each one
  }, [])

  // Start on Close, and return there if the control in use is not offered for the next project
  useEffect(() => {
    const at = document.activeElement
    if (at === document.body || at === dialog.current || at === null) closeButton.current!.focus()
  }, [slug, full])

  const close = () => {
    if (closing.current) return
    closing.current = true
    if (reduced()) return onClose()
    const to = slug === session.slug && !full ? origin() : 'scale(0.94)'
    dialog.current!.dataset.closing = ''
    const out = panel.current!.animate([{ transform: 'none', opacity: 1 }, { transform: to, opacity: 0 }], { duration: 300, easing: 'ease-in', fill: 'forwards' })
    out.onfinish = onClose
    // Animations pause in a background tab; closing must not
    setTimeout(onClose, 400)
  }

  const step = (by: number) => {
    const at = session.list.indexOf(slug)
    setSlug(session.list[(at + by + session.list.length) % session.list.length])
    setShot(null)
    setIn3d(false)
  }
  const onKey = (e: KeyboardEvent) => {
    if (e.key === 'ArrowRight') step(1)
    if (e.key === 'ArrowLeft') step(-1)
  }
  const show = (d: 'desktop' | 'mobile') => { setDevice(d); setShot(null); setIn3d(false) }
  const start3d = () => { setIn3d(true); setShot(null); if (small) setFull(true) }
  const toggleFull = () => { if (full && small) setIn3d(false); setFull(!full) }

  // On phones the live site opens full screen only, so it never traps the visitor's scrolling
  const live = canEmbed && (full || !small)
  const note = social ? 'Published videos, shown as screenshots.'
    : canEmbed ? (small ? 'This website opens right here, full screen.' : 'This is the real website. Click, scroll and explore it here.')
    : p.url ? 'This website doesn’t allow other pages to display it, so these are screenshots. Open it in a new tab to use it.'
    : p.preview3d ? 'These are screenshots of the concept. You can walk through its 3D terminal here.'
    : 'A design concept, shown as artwork. There’s no live website to open.'
  const visit = p.url && (p.visitLabel ?? (p.kind === 'Live website' ? 'Open live website' : p.kind === 'Demo build' ? 'Open demo website' : 'Open concept website'))

  return (
    <dialog ref={dialog} aria-label={`${p.name} preview`} className="viewer" data-full={full || undefined} style={lit(p)} onKeyDown={onKey} onCancel={(e) => { e.preventDefault(); close() }} onClose={() => { if (!dialog.current?.open) onClose() }} onClick={(e) => { if (e.target === dialog.current) close() }}>
      <div ref={panel} className="viewer-panel">
        <div className="viewer-bar">
          <p className="flex min-w-0 items-center gap-3"><span className="truncate font-display text-lg font-semibold">{p.name}</span><span className="max-sm:hidden"><Status kind={p.kind} /></span></p>
          <div className="ml-auto flex shrink-0 items-center gap-1.5 sm:gap-2">
            {!social && (
              <div role="group" aria-label="Preview size" className="switch">
                <button type="button" aria-pressed={device === 'desktop' && shot === null && !in3d} onClick={() => show('desktop')}><Monitor size={17} aria-hidden="true" /><span className="max-lg:sr-only">Desktop</span></button>
                <button type="button" aria-pressed={device === 'mobile' && shot === null && !in3d} onClick={() => show('mobile')}><Smartphone size={17} aria-hidden="true" /><span className="max-lg:sr-only">Mobile</span></button>
              </div>
            )}
            {p.url && <a href={p.url} target="_blank" rel="noopener noreferrer" className={`knob ${full ? '' : 'max-sm:hidden'}`} aria-label={`Open the ${p.name} website in a new tab`} title="Open in a new tab"><ArrowUpRight size={18} aria-hidden="true" /></a>}
            <button type="button" className="knob" onClick={toggleFull} aria-label={full ? 'Exit full screen' : 'Full screen'} title={full ? 'Exit full screen' : 'Full screen'}>{full ? <Shrink size={17} aria-hidden="true" /> : <Expand size={17} aria-hidden="true" />}</button>
            <button ref={closeButton} type="button" className="knob knob-solid" onClick={close} aria-label="Close preview" title="Close"><X size={20} aria-hidden="true" /></button>
          </div>
        </div>

        <div className="viewer-body">
          <Stage key={p.slug} p={p} device={device} shot={shot} full={full} live={live} in3d={in3d} />

          <div className="viewer-info">
            <h2 className="font-display text-2xl leading-tight font-semibold">{p.title}</h2>
            <p className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-(--fog)"><Status kind={p.kind} /><span>{p.categories.join(', ')}</span></p>
            <p className="mt-4 text-sm leading-relaxed text-white/85">{p.description}</p>
            {p.technologies.length > 0 && <p className="mt-3 text-sm text-(--fog)">Built with {p.technologies.join(', ')}.</p>}

            {p.features.length > 0 && (
              <details className="mt-5 border-y border-white/12 text-sm">
                <summary className="min-h-11 cursor-pointer py-3 font-semibold">Features</summary>
                <ul className="list-disc space-y-2 pb-4 pl-5 leading-relaxed text-(--fog)">{p.features.map((f) => <li key={f}>{f}</li>)}</ul>
              </details>
            )}

            {p.results && (
              <dl className="mt-5 space-y-3 border-t border-white/12 pt-4 text-sm">
                {p.results.map((r) => <div key={r.name}><dt className="font-semibold">{r.name}</dt><dd className="text-(--fog)">{r.metrics.map((m) => `${m.value} ${m.label.toLowerCase()}`).join(', ')}</dd></div>)}
                {p.resultsNote && <p className="text-xs leading-relaxed text-(--fog)">{p.resultsNote}</p>}
              </dl>
            )}

            <div role="group" aria-label="Choose a screen" className="thumbs">
              {!social && <>
                <button type="button" aria-pressed={device === 'desktop' && shot === null && !in3d} onClick={() => show('desktop')} aria-label="Desktop screen" className="thumb"><DesktopScreen p={p} sizes="120px" /></button>
                <button type="button" aria-pressed={device === 'mobile' && shot === null && !in3d} onClick={() => show('mobile')} aria-label="Mobile screen" className="thumb thumb-phone"><MobileScreen p={p} sizes="60px" /></button>
              </>}
              {p.gallery?.map((g, i) => <button key={g.src} type="button" aria-pressed={shot === i} onClick={() => { setShot(shot === i && social ? null : i); setIn3d(false) }} aria-label={`Show: ${g.alt}`} className={`thumb ${social ? 'thumb-phone' : ''}`}><Image src={g.src} alt="" fill sizes="120px" className="object-cover object-top" /></button>)}
            </div>

            <p className="mt-4 text-sm leading-relaxed text-(--fog)">{note}</p>
            <div className="mt-5 grid gap-2.5">
              {p.preview3d && <button type="button" onClick={start3d} className="btn btn-champagne"><Box size={16} aria-hidden="true" /> Walk through in 3D</button>}
              {canEmbed && small && <button type="button" onClick={() => { setShot(null); setFull(true) }} className="btn btn-champagne"><Expand size={16} aria-hidden="true" /> Explore the website here</button>}
              {visit && <a href={p.url} target="_blank" rel="noopener noreferrer" className={`btn ${canEmbed ? 'btn-ghost' : 'btn-champagne'}`}>{visit} <ArrowUpRight size={16} aria-hidden="true" /><span className="sr-only"> (opens in a new tab)</span></a>}
              <Link href={`/work/${p.slug}#story`} className="btn btn-ghost">{p.story.action}</Link>
              <Link href={p.enquire} className="quiet-link justify-center">Start a project like this</Link>
            </div>
          </div>
        </div>

        {session.list.length > 1 && !full && (
          <div className="viewer-steps">
            <button type="button" onClick={() => step(-1)} className="quiet-link"><ArrowLeft size={16} aria-hidden="true" /> Previous<span className="sr-only"> project</span></button>
            <p className="text-sm text-(--fog)">{session.list.indexOf(slug) + 1} of {session.list.length}</p>
            <button type="button" onClick={() => step(1)} className="quiet-link">Next<span className="sr-only"> project</span> <ArrowRight size={16} aria-hidden="true" /></button>
          </div>
        )}
      </div>
    </dialog>
  )
}

const SIZES = { desktop: { w: 1440, h: 900 }, mobile: { w: 390, h: 844 } }

/** The screen itself. The website keeps a true desktop or phone width and is scaled to fit, so its own responsive layout shows. */
function Stage({ p, device, shot, full, live, in3d }: { p: ShowProject; device: 'desktop' | 'mobile'; shot: number | null; full: boolean; live: boolean; in3d: boolean }) {
  const stage = useRef<HTMLDivElement>(null)
  const [room, setRoom] = useState({ w: 0, h: 0 })
  const [loaded, setLoaded] = useState(false)
  const [slow, setSlow] = useState(false)

  useLayoutEffect(() => {
    const el = stage.current!
    const measure = () => setRoom({ w: el.clientWidth, h: el.clientHeight })
    measure()
    const watch = new ResizeObserver(measure)
    watch.observe(el)
    return () => watch.disconnect()
  }, [])

  const waiting = live && !loaded
  useEffect(() => {
    if (!waiting) return
    const timer = setTimeout(() => setSlow(true), 12000)
    return () => clearTimeout(timer)
  }, [waiting])

  if (in3d) {
    return <div ref={stage} className="stage"><iframe src={p.preview3d} title={`${p.name}, interactive 3D`} allow="fullscreen" className="absolute inset-0 size-full border-0 bg-[#f7f8f9]" /></div>
  }

  const picture = shot === null ? null : p.gallery![shot]
  if (p.kind === 'Social content') {
    return (
      <div ref={stage} className="stage">
        {picture
          ? <div className="absolute inset-4 sm:inset-8"><Image src={picture.src} alt={picture.alt} fill sizes="60vw" className="object-contain" /></div>
          : <div className="stage-trio">{p.gallery!.map((g) => <div key={g.src} className="phone"><div className="phone-screen"><Image src={g.src} alt={g.alt} fill sizes="(min-width: 768px) 260px, 32vw" className="object-cover" /></div></div>)}</div>}
      </div>
    )
  }

  // Full screen: a live site fills the space edge to edge. Otherwise it sits in a device frame.
  const bleed = full && live && (device === 'desktop' || room.w < 500)
  const pad = bleed ? 0 : room.w < 500 ? 20 : 36
  const w = bleed ? (device === 'desktop' ? Math.max(room.w, 1280) : room.w) : SIZES[device].w
  const scale = bleed ? room.w / w : Math.max(0, Math.min((room.w - pad * 2) / w, (room.h - pad * 2) / SIZES[device].h, 1))
  const h = bleed ? room.h / (scale || 1) : SIZES[device].h

  return (
    <div ref={stage} className="stage">
      {picture && <div className="absolute inset-4 sm:inset-8"><Image src={picture.src} alt={picture.alt} fill sizes="(min-width: 768px) 70vw, 92vw" className="object-contain" /></div>}
      <div className="shell" data-device={device} data-bleed={bleed || undefined} hidden={!!picture} style={{ width: w * scale, height: h * scale }}>
        <div className="shell-screen">
          {device === 'desktop' ? <DesktopScreen p={p} sizes="(min-width: 768px) 70vw, 92vw" /> : <MobileScreen p={p} sizes="380px" />}
          {live && (
            <iframe
              src={p.url} title={`${p.name} website`} onLoad={() => setLoaded(true)} data-loaded={loaded || undefined}
              // The site can run, but cannot navigate the portfolio away
              sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox"
              referrerPolicy="strict-origin-when-cross-origin" style={{ width: w, height: h, transform: `scale(${scale})` }}
            />
          )}
        </div>
      </div>
      {waiting && !picture && <p role="status" className="loading">{slow ? 'Still loading. You can also open the website in a new tab.' : 'Loading the website…'}</p>}
    </div>
  )
}
