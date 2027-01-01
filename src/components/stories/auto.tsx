'use client'

import { useState } from 'react'
import { Pick, Result, Slide } from './controls'

const GLOW = { Red: '#ff3b5c', Blue: '#3f8cff', Purple: '#9b5cff', Green: '#2cff8a' } as const
const NAMES = ['Red', 'Blue', 'Purple', 'Green'] as const

/** A repeatable scatter: no two visits move the stars */
const scatter = (n: number) => { const v = Math.sin(n * 12.9898) * 43758.5453; return v - Math.floor(v) }
const STARS = Array.from({ length: 140 }, (_, i) => ({ x: 12 + scatter(i + 1) * 296, y: 8 + scatter(i + 301) * 82, r: i % 7 ? 0.9 : 1.8 }))

/** Custom Wala: pick an ambient colour and add a starlight roof */
export function CabinGlow() {
  const [colour, setColour] = useState<(typeof NAMES)[number]>('Red')
  const [stars, setStars] = useState(0)
  const line = { stroke: GLOW[colour], fill: 'none', strokeWidth: 3.5, strokeLinecap: 'round' as const, style: { filter: `drop-shadow(0 0 5px ${GLOW[colour]})` } }
  return (
    <div className="grid gap-5">
      <svg viewBox="0 0 320 220" className="w-full rounded-2xl" role="img" aria-label={`Drawing of a car cabin with ${colour.toLowerCase()} ambient lighting and ${stars} roof stars`}>
        <rect width="320" height="220" fill="#0d0c11" />
        {STARS.slice(0, stars).map((s, i) => <circle key={i} cx={s.x} cy={s.y} r={s.r} fill="#fff" />)}
        <path d="M0 132 Q160 96 320 132 L320 220 L0 220Z" fill="#17151d" />
        <path d="M8 134 Q160 100 312 134" {...line} />
        <path d="M6 168 L44 182 L62 220" {...line} />
        <path d="M314 168 L276 182 L258 220" {...line} />
        <path d="M134 168 L124 220 M186 168 L196 220" {...line} />
        <circle cx="86" cy="164" r="40" fill="none" stroke="#3a3744" strokeWidth="9" />
        <circle cx="86" cy="164" r="11" fill="#3a3744" />
        <rect x="134" y="126" width="52" height="30" rx="4" fill="#241f2e" stroke="#4a4458" />
      </svg>
      <Pick label="Ambient colour" options={NAMES} value={colour} onChange={setColour} />
      <Slide label="Stars in the roof" max={140} step={10} value={stars} says={String(stars)} onChange={setStars} />
      <Result>{stars === 0 ? `${colour} lines along the dash and doors. Now add some stars.` : `${colour} ambient with ${stars} stars overhead.`}</Result>
    </div>
  )
}
