'use client'

import { Component, useCallback, useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from 'react'
import dynamic from 'next/dynamic'
import Image from 'next/image'
import { useViewing } from '@/components/showroom/Viewer'

const Scene = dynamic(() => import('./Scene'), { ssr: false })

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

/** The first screen of the homepage: the page's words and robot, with the 3D scene behind them. It stops drawing once it is out of sight. */
export function Opening({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null)
  const stage = useRef<HTMLDivElement>(null)
  const mode = useSyncExternalStore(listen, modeNow, () => 'waiting' as Mode)
  const [start, setStart] = useState(false)
  const [ready, setReady] = useState(false)
  const [seen, setSeen] = useState(true)
  const [high] = useState(() => typeof window !== 'undefined' && window.matchMedia('(min-width: 1024px) and (pointer: fine)').matches && (navigator.hardwareConcurrency ?? 4) >= 6)
  const viewing = useViewing()
  const isReady = useCallback(() => setReady(true), [])
  const running = mode === 'on'

  // The page is readable first. The 3D code is only fetched once everything else has loaded.
  useEffect(() => {
    let idle = 0
    const soon = () => { idle = window.setTimeout(() => setStart(true), 150) }
    if (document.readyState === 'complete') soon()
    else window.addEventListener('load', soon, { once: true })
    return () => { window.clearTimeout(idle); window.removeEventListener('load', soon) }
  }, [])

  useEffect(() => {
    const watch = new IntersectionObserver(([e]) => setSeen(e.isIntersecting))
    watch.observe(stage.current!)
    return () => watch.disconnect()
  }, [])

  return (
    <div ref={root} className="hq-root" data-3d={running ? (ready ? 'on' : 'waiting') : mode}>
      <div ref={stage} className="hq-stage" aria-hidden="true">
        <Image src="/images/hq/doorway-wide.webp" alt="" fill priority sizes="100vw" className="hq-poster max-lg:portrait:hidden" />
        <Image src="/images/hq/doorway-tall.webp" alt="" fill priority sizes="100vw" className="hq-poster hidden max-lg:portrait:block" />
        {running && start && (
          <Guard>
            <Scene root={root} high={high} paused={viewing || !seen} onReady={isReady} onLost={giveUp} />
          </Guard>
        )}
      </div>
      {children}
      {(mode === 'on' || mode === 'off') && (
        <button type="button" className="hq-switch" onClick={() => { setReady(false); choose(running ? 'off' : 'on') }}>{running ? 'Turn 3D off' : 'Turn 3D on'}</button>
      )}
    </div>
  )
}
