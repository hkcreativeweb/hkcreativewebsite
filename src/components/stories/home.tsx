'use client'

import { useState, type CSSProperties } from 'react'
import { Pick, Result, Slide, pounds } from './controls'

// Pence a litre, from fuelcrisisengland.co.uk (21 December 2026)
const PARTS = [
  { name: 'Fuel, refining and delivery', p: 59.3, c: '#2f3b46' }, { name: 'Fuel duty', p: 53, c: '#ffd27a' }, { name: 'VAT', p: 24.7, c: '#ff9d5c' }, { name: 'The petrol station', p: 11.3, c: '#d9f2f0' },
]
const TOTAL = 148.3

/** Fuel Crisis England: one price, four parts */
export function FuelTank() {
  const [litres, setLitres] = useState(5)
  const cost = (p: number) => (litres * p) / 100
  return (
    <>
      <div className="pump">
        <p className="pump-face"><span>{pounds(cost(TOTAL))}</span><span>{litres.toFixed(1)} litres</span></p>
        <div className="tank" aria-hidden="true"><div style={{ height: `${litres * 2}%` }}>{PARTS.map((x) => <i key={x.name} style={{ flexGrow: x.p, background: x.c }} />)}</div></div>
        <dl>{PARTS.toReversed().map((x) => <div key={x.name} style={{ '--c': x.c } as CSSProperties}><dt>{x.name}</dt><dd>{pounds(cost(x.p))}</dd></div>)}</dl>
      </div>
      <Slide label="Petrol" max={50} step={0.5} value={litres} says={`${litres} litres`} onChange={setLitres} />
      <Result>{litres ? `Of ${pounds(cost(TOTAL))}, ${pounds(cost(77.7))} is tax. That’s a little over half.` : 'An empty tank costs nothing. Go on.'}</Result>
    </>
  )
}

/** Renovation Resolution: a closed-in house opened up */
export function WallOut() {
  const [at, setAt] = useState(30)
  return (
    <>
      <div className="reno">
        <svg viewBox="0 0 600 340" role="img" aria-label="Drawing of a small dark kitchen divided by a wall">
          <rect width="600" height="340" fill="#b9b2a3" /><rect y="270" width="600" height="70" fill="#7d6f5d" />
          <rect x="292" width="26" height="270" fill="#948b7b" /><rect x="60" y="70" width="70" height="80" fill="#8fa3a8" stroke="#6d6455" strokeWidth="6" />
          <rect x="30" y="195" width="180" height="75" fill="#6f5a43" /><rect x="24" y="185" width="192" height="12" fill="#4d4032" />{[90, 150].map((x) => <line key={x} x1={x} x2={x} y1="197" y2="270" stroke="#4d4032" strokeWidth="3" />)}
          <rect x="360" y="200" width="150" height="70" rx="10" fill="#7a6a72" /><rect x="350" y="170" width="170" height="50" rx="10" fill="#8a7982" />
          <circle cx="170" cy="20" r="14" fill="#e8dfae" /><rect x="540" y="110" width="50" height="160" fill="#6f5a43" />
        </svg>
        <svg viewBox="0 0 600 340" role="img" aria-label="The same space opened into one bright room with garden doors" style={{ clipPath: `inset(0 ${100 - at}% 0 0)` }}>
          <rect width="600" height="340" fill="#f6f1e6" /><rect y="270" width="600" height="70" fill="#d3ae7c" />{[290, 312].map((y) => <line key={y} x2="600" y1={y} y2={y} stroke="#bf9864" strokeWidth="2" />)}
          <rect x="330" y="50" width="250" height="220" fill="#bfe0e6" /><path d="M330 215 Q400 180 470 210 T580 200 V270 H330 Z" fill="#79a86a" /><circle cx="530" cy="95" r="20" fill="#fff3c4" />
          {[330, 413, 496, 580].map((x) => <line key={x} x1={x} x2={x} y1="50" y2="270" stroke="#22352b" strokeWidth="6" />)}<path d="M330 50 H580" stroke="#22352b" strokeWidth="6" />
          <rect x="24" y="60" width="230" height="56" fill="#24402f" /><rect x="24" y="190" width="230" height="80" fill="#24402f" /><rect x="18" y="180" width="242" height="11" fill="#fff" />
          <rect x="190" y="215" width="190" height="75" fill="#e9e2d2" /><rect x="180" y="203" width="210" height="13" fill="#fff" />
          {[225, 285, 345].map((x) => <g key={x}><line x1={x} x2={x} y1="0" y2="110" stroke="#22352b" strokeWidth="2" /><path d={`M${x - 16} 126 Q${x} 96 ${x + 16} 126 Z`} fill="#e5b769" /></g>)}
        </svg>
        <span className="reno-edge" style={{ left: `${at}%` }} aria-hidden="true" />
        <input type="range" min="0" max="100" value={at} onChange={(e) => setAt(Number(e.target.value))} aria-label="Drag from the old room to the new one" aria-valuetext={`${at}% renovated`} />
      </div>
      <Result>{at > 90 ? 'One room, garden in view. Now you’d ask for a quote.' : at < 10 ? 'Two dark rooms and a wall between them.' : 'Keep going. The wall’s coming out.'}</Result>
    </>
  )
}

const TRADES = {
  Bakery: { name: 'Rise & Crumb', line: 'Fresh bread, every morning', does: ['Sourdough', 'Cakes to order', 'Coffee'], call: 'See what’s baking', accent: '#a34a1f' },
  Electrician: { name: 'Brightwire', line: 'Safe work, clear prices', does: ['Rewiring', 'Fuse boards', 'EV chargers'], call: 'Request a visit', accent: '#1c5fae' },
  'Hair salon': { name: 'Parting Company', line: 'Hair that behaves on Monday', does: ['Cuts', 'Colour', 'Bridal'], call: 'Book a chair', accent: '#8a2f5d' },
} as const
type Trade = keyof typeof TRADES

/** Premium Business Template: edit the settings, and the page follows */
export function OneFile() {
  const [trade, setTrade] = useState<Trade>('Bakery')
  const [name, setName] = useState<string>(TRADES.Bakery.name)
  const [accent, setAccent] = useState<string>(TRADES.Bakery.accent)
  const t = TRADES[trade]
  return (
    <>
      <Pick label="Business" options={Object.keys(TRADES) as Trade[]} value={trade} onChange={(x) => { setTrade(x); setName(TRADES[x].name); setAccent(TRADES[x].accent) }} />
      <div className="mt-5 grid gap-5 md:grid-cols-2">
        <div className="settings">
          <p className="mb-3 font-semibold">site settings</p>
          <label>name<input value={name} maxLength={24} autoComplete="off" onChange={(e) => setName(e.target.value)} /></label>
          <label>accent<input type="color" value={accent} onChange={(e) => setAccent(e.target.value)} /></label>
          <p>headline<span key={trade} className="fade-in">{t.line}</span></p>
          <p>services<span key={`${trade}s`} className="fade-in">{t.does.join(', ')}</span></p>
          <p>button<span key={`${trade}b`} className="fade-in">{t.call}</span></p>
        </div>
        <div className="minisite" role="img" aria-label={`Example website for ${name || 'your business'}: ${t.line}`} style={{ '--brand': accent } as CSSProperties}>
          <span className="minisite-nav"><b>{name || 'Your business'}</b><i /><i /><i /></span>
          <strong>{t.line}</strong><em>{t.call}</em>
          <ul>{t.does.map((d) => <li key={d}>{d}</li>)}</ul>
        </div>
      </div>
      <Result>{trade === 'Bakery' ? 'A bakery, for now. Pick another business, or change the name and colour.' : `Now it’s ${trade === 'Electrician' ? 'an electrician' : 'a hair salon'}. Nothing was rebuilt.`}</Result>
    </>
  )
}
