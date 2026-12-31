'use client'

import { useState, type CSSProperties } from 'react'
import Image from 'next/image'
import { X } from 'lucide-react'
import { Pick, Result } from './controls'

const PAPERS = { Forest: ['#1f3a2c', '#e6d3a1'], Ivory: ['#fbf6ea', '#6d5522'], Rose: ['#5b2636', '#f3dcd3'] } as const

/** RizqShop: names on an invitation, inside an envelope */
export function TwoNames() {
  const [a, setA] = useState('Aisha')
  const [b, setB] = useState('Yusuf')
  const [paper, setPaper] = useState<keyof typeof PAPERS>('Ivory')
  const [open, setOpen] = useState(false)
  return (
    <div className="grid gap-8 sm:grid-cols-2 sm:items-center">
      <div className="envelope" data-open={open || undefined} style={{ '--paper': PAPERS[paper][0], '--ink': PAPERS[paper][1] } as CSSProperties}>
        <div className="invite" aria-hidden={!open}>
          <svg viewBox="0 0 60 24" aria-hidden="true"><path d="M2 22 Q30 -14 58 22 M14 22 Q30 0 46 22" fill="none" stroke="currentColor" strokeWidth="1" /></svg>
          <span>Together with their families</span>
          <strong>{a.trim() || 'Your name'}</strong><em>and</em><strong>{b.trim() || 'Their name'}</strong>
          <span>invite you to their Nikah</span>
        </div>
        <span className="pocket" aria-hidden="true" /><span className="flap" aria-hidden="true" />
      </div>
      <div className="grid gap-4">
        <label className="tale-field">First name<input value={a} maxLength={18} autoComplete="off" onChange={(e) => { setA(e.target.value); setOpen(true) }} /></label>
        <label className="tale-field">Second name<input value={b} maxLength={18} autoComplete="off" onChange={(e) => { setB(e.target.value); setOpen(true) }} /></label>
        <Pick label="Paper" options={['Ivory', 'Forest', 'Rose'] as const} value={paper} onChange={(p) => { setPaper(p); setOpen(true) }} />
        <button type="button" className="act" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? 'Put it back' : 'Open the envelope'}</button>
      </div>
    </div>
  )
}

const DATES = { 'Royal Medjool': '#5a2c17', 'Golden Sukkari': '#b9762f', Ajwa: '#27171a' } as const
type DateName = keyof typeof DATES

/** Sultan & Grove: an empty gift box to fill */
export function GiftBox() {
  const [kind, setKind] = useState<DateName>('Royal Medjool')
  const [box, setBox] = useState<(DateName | null)[]>(Array(8).fill(null))
  const [tied, setTied] = useState(false)
  const left = box.filter((x) => !x).length
  const mix = (Object.keys(DATES) as DateName[]).map((d) => [box.filter((x) => x === d).length, d] as const).filter(([n]) => n)
  return (
    <>
      <Pick label="Kind of date" options={Object.keys(DATES) as DateName[]} value={kind} onChange={setKind} />
      <div className="giftbox" data-tied={tied || undefined}>
        <div className="giftbox-tray" role="group" aria-label="Gift box, eight spaces" inert={tied}>
          {box.map((d, i) => (
            <button key={i} type="button" aria-label={`Space ${i + 1}, ${d ?? 'empty'}`} onClick={() => setBox(box.map((x, j) => (j === i ? (x === kind ? null : kind) : x)))}>
              {d && <span key={d} className="date" style={{ '--date': DATES[d], '--lean': `${[-14, 9, -6, 15, 11, -9, 5, -12][i]}deg` } as CSSProperties} />}
            </button>
          ))}
        </div>
        <div className="lid" aria-hidden="true"><span>Sultan <i>&amp;</i> Grove</span></div>
      </div>
      <button type="button" className="act" disabled={left > 0} onClick={() => { if (tied) setBox(Array(8).fill(null)); setTied(!tied) }}>{tied ? 'Open it and start again' : 'Close the lid'}</button>
      <Result>{tied ? `${mix.map(([n, d]) => `${n} ${d}`).join(', ')}. Ready to give.` : left === 8 ? 'Pick a date, then a space in the box.' : left ? `${left} ${left === 1 ? 'space' : 'spaces'} left.` : 'Full. Close the lid.'}</Result>
    </>
  )
}

const WHO = ['anyone', 'my parents', 'newlyweds', 'a friend', 'a new home']
const WHEN = ['any occasion', 'Eid', 'a wedding', 'Ramadan']
const SPEND = ['any price', 'under £50', 'under £25']
// 36 stand-in products: who and when each one suits, and how dear it is
const TILES = Array.from({ length: 36 }, (_, i) => ({ who: [1 + (i % 4), 1 + ((i * 7 + 2) % 4)], when: [1 + (i % 3), 1 + ((i * 5 + 1) % 3)], price: i % 3 }))

/** NOOR & CO.: a sentence that narrows the shelves */
export function GiftSentence() {
  const [who, setWho] = useState(0)
  const [when, setWhen] = useState(0)
  const [spend, setSpend] = useState(0)
  const fits = TILES.map((t) => (!who || t.who.includes(who)) && (!when || t.when.includes(when)) && t.price <= 2 - spend)
  const n = fits.filter(Boolean).length
  const blank = (label: string, list: string[], value: number, set: (n: number) => void) => <select aria-label={label} value={value} onChange={(e) => set(Number(e.target.value))}>{list.map((o, i) => <option key={o} value={i}>{o}</option>)}</select>
  return (
    <>
      <p className="sentence">I need a gift for {blank('Who it’s for', WHO, who, setWho)} for {blank('Occasion', WHEN, when, setWhen)}, {blank('Price', SPEND, spend, setSpend)}.</p>
      <div className="shelf" aria-hidden="true">{fits.map((on, i) => <i key={i} data-off={!on || undefined} data-shape={i % 4} />)}</div>
      <Result>{n === 36 ? 'Thirty-six things to look through. Where would you even start?' : `${n} left out of 36.${n <= 6 ? ' Now it’s a choice, not a search.' : ''}`}</Result>
    </>
  )
}

const NOISE = [
  { name: 'sale banner', text: 'FLASH SALE! ENDS TONIGHT!!', at: 'inset-x-0 top-0' },
  { name: 'discount sticker', text: '70% OFF', at: 'top-[16%] left-[6%] -rotate-12' },
  { name: 'countdown', text: 'Hurry! 04:59 left', at: 'top-[34%] right-[4%] rotate-3' },
  { name: 'pop-up', text: 'Wait! Join our list for 5% off', at: 'inset-x-[14%] top-[48%]' },
  { name: 'viewer count', text: '27 people are looking at this', at: 'bottom-[20%] left-[4%]' },
  { name: 'chat bubble', text: 'Hi! Need help?', at: 'right-[4%] bottom-[5%]' },
]

/** Modest Luxe: remove the clutter from a product page */
export function ClearNoise() {
  const [gone, setGone] = useState<string[]>([])
  const left = NOISE.length - gone.length
  return (
    <>
      <div className="quiet" data-clear={!left || undefined}>
        <Image src="/images/portfolio/concepts/modest-luxe-hero.webp" alt="Modest Luxe concept photograph: a long blue coat, skirt and scarf in front of a cathedral" fill sizes="(min-width: 640px) 380px, 88vw" className="object-cover" />
        {NOISE.map((x) => <button key={x.name} type="button" className={`noise ${x.at}`} data-gone={gone.includes(x.name) || undefined} disabled={gone.includes(x.name)} onClick={() => setGone([...gone, x.name])}><span className="sr-only">Remove the {x.name}: </span>{x.text} <X size={15} aria-hidden="true" /></button>)}
        {!left && <p className="quiet-name fade-in">Modest Luxe</p>}
      </div>
      <Result>{left ? `${left} ${left === 1 ? 'thing' : 'things'} in the way.` : 'Nothing was added. That’s the design.'}</Result>
      {!left && <button type="button" className="act" onClick={() => setGone([])}>Bring the noise back</button>}
    </>
  )
}
