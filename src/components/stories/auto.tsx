'use client'

import { useState } from 'react'
import { Pick, Result } from './controls'

const PAIRS = {
  'Ambient lighting': {
    file: 'ambient',
    before: 'BMW 1 Series cabin before the work',
    after: 'The same BMW 1 Series cabin with blue and red ambient lighting',
    says: 'BMW 1 Series, 2020. The old, faulty lighting came out and the new package went in.',
  },
  Starlights: {
    file: 'stars',
    before: 'Seat Ibiza headliner out of the car, before the starlights',
    after: 'The headliner lit with starlights and shooting stars',
    says: 'Seat Ibiza. The plain headliner, then the same one with starlights and shooting stars.',
  },
} as const
const NAMES = ['Ambient lighting', 'Starlights'] as const

/** Custom Wala: drag between real before and after photos */
export function CabinReveal() {
  const [name, setName] = useState<(typeof NAMES)[number]>('Ambient lighting')
  const [x, setX] = useState(50)
  const pair = PAIRS[name]
  const src = (side: 'before' | 'after') => `/images/portfolio/custom-wala-story-${pair.file}-${side}.webp`
  const tag = 'pointer-events-none absolute bottom-3 rounded bg-black/75 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-white'
  return (
    <div className="grid gap-5">
      <div className="relative mx-auto aspect-[3/4] w-full max-w-sm select-none overflow-hidden rounded-2xl bg-black has-[input:focus-visible]:outline-2 has-[input:focus-visible]:outline-offset-4 has-[input:focus-visible]:outline-[#f2cf4a]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src('after')} alt={pair.after} width={1080} height={1440} loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={src('before')} alt={pair.before} width={1080} height={1440} loading="lazy" className="absolute inset-0 h-full w-full object-cover" style={{ clipPath: `inset(0 ${100 - x}% 0 0)` }} />
        <span className={`${tag} left-3`}>Before</span>
        <span className={`${tag} right-3`}>After</span>
        <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 w-0.5 -translate-x-1/2 bg-linear-to-b from-[#9b5cff] via-[#ff4d76] to-[#f2cf4a] shadow-[0_0_14px_#ff4d76]" style={{ left: `${x}%` }}>
          <span className="absolute left-1/2 top-1/2 h-11 w-11 -translate-x-1/2 -translate-y-1/2 rotate-45 border-2 border-[#f2cf4a] bg-[#070608]/90 shadow-[0_0_18px_#ff4d76]" />
          <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-sm font-bold text-white">‹›</span>
        </div>
        <input type="range" min={0} max={100} value={x} onChange={(e) => setX(Number(e.target.value))} aria-label="Slide between before and after" aria-valuetext={`${x}% before`} className="absolute inset-0 m-0 h-full w-full cursor-ew-resize touch-pan-y opacity-0" />
      </div>
      <Pick label="Upgrade" options={NAMES} value={name} onChange={(n) => { setName(n); setX(50) }} />
      <Result>{pair.says}</Result>
    </div>
  )
}
