'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'

const SCENE = 'https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode'

/**
 * The HKCreative robot. A still picture shows straight away. The live 3D scene is a large
 * download, so it loads only if someone on a large screen, with motion allowed, moves onto the robot.
 */
export function Robot({ nod }: { nod: number }) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const [live, setLive] = useState(false)
  const body = useRef<HTMLDivElement>(null)

  // Nod each time the visitor picks a service
  useEffect(() => {
    if (!nod || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    body.current?.animate([{ transform: 'none' }, { transform: 'translateY(10px)', offset: 0.35 }, { transform: 'translateY(-5px)', offset: 0.7 }, { transform: 'none' }], { duration: 700, easing: 'ease' })
  }, [nod])

  useEffect(() => {
    const el = canvas.current
    const wanted = window.matchMedia('(min-width: 1024px) and (pointer: fine) and (prefers-reduced-motion: no-preference)')
    const saving = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData
    if (!el || !wanted.matches || saving) return

    let gone = false
    let app: { dispose: () => void } | undefined
    // The canvas takes no pointer events (so it never traps scrolling); pass cursor movement to it instead
    const follow = (e: PointerEvent) => {
      if (e.isTrusted) for (const type of ['pointermove', 'mousemove']) el.dispatchEvent(new (type === 'mousemove' ? MouseEvent : PointerEvent)(type, { clientX: e.clientX, clientY: e.clientY, bubbles: true }))
    }
    const stage = el.closest('[data-robot-stage]') ?? el
    const start = async () => {
      try {
        const { Application } = await import('@splinetool/runtime')
        if (gone) return
        const scene = new Application(el)
        app = scene
        await scene.load(SCENE)
        if (gone) return
        setLive(true)
        window.addEventListener('pointermove', follow, { passive: true })
      } catch {
        // Offline or no WebGL: the still picture stays
      }
    }
    stage.addEventListener('pointerenter', start, { once: true })

    return () => {
      gone = true
      stage.removeEventListener('pointerenter', start)
      window.removeEventListener('pointermove', follow)
      app?.dispose()
    }
  }, [])

  return (
    <div className="pointer-events-none relative size-full">
      <div ref={body} className="relative size-full">
        <Image src="/images/robot.webp" alt="The HKCreative robot" fill priority sizes="(min-width: 1024px) 420px, 60vw" className={`object-contain object-bottom transition-opacity duration-700 ${live ? 'opacity-0' : 'robot-breathe'}`} />
        <canvas ref={canvas} aria-hidden="true" className={`absolute inset-0 !size-full transition-opacity duration-700 ${live ? 'opacity-100' : 'opacity-0'}`} />
      </div>
    </div>
  )
}
