'use client'

import { useState, type CSSProperties } from 'react'
import Image from 'next/image'
import { Minus, Plus } from 'lucide-react'
import { tiktokCampaign } from '@/data/projects'
import { Pick, Result, pounds } from './controls'

/** PAKORA: the charges, itemised while the table is laid */
export function LaidTable() {
  const [guests, setGuests] = useState(2)
  const [menu, setMenu] = useState<'À la carte' | 'Tasting menu'>('Tasting menu')
  const [plans, setPlans] = useState<'We’ll be there' | 'We have to cancel'>('We’ll be there')
  const deposit = guests * (menu === 'Tasting menu' ? 30 : 10)
  const cancel = plans === 'We have to cancel'
  return (
    <div className="grid gap-8 sm:grid-cols-2 sm:items-center">
      <div className="table-top" aria-hidden="true">
        {Array.from({ length: guests }, (_, i) => <i key={i} style={{ '--at': `${(360 / guests) * i}deg` } as CSSProperties} />)}
        <b />
      </div>
      <div className="grid gap-4">
        <div className="flex items-center justify-between gap-3" role="group" aria-label="Guests">
          <span>{guests} {guests === 1 ? 'guest' : 'guests'}</span>
          <span className="flex gap-2">
            <button type="button" className="round" aria-label="One guest fewer" disabled={guests === 1} onClick={() => setGuests(guests - 1)}><Minus size={18} aria-hidden="true" /></button>
            <button type="button" className="round" aria-label="One guest more" disabled={guests === 8} onClick={() => setGuests(guests + 1)}><Plus size={18} aria-hidden="true" /></button>
          </span>
        </div>
        <Pick label="Menu" options={['À la carte', 'Tasting menu'] as const} value={menu} onChange={setMenu} />
        <dl className="bill" role="status">
          <div><dt>Deposit, refundable</dt><dd>{pounds(deposit)}</dd></div>
          <div><dt>Booking fee, not refundable</dt><dd>{pounds(5)}</dd></div>
          <div><dt>To pay today</dt><dd>{pounds(deposit + 5)}</dd></div>
          {cancel && <div className="fade-in"><dt>Back to you if you cancel in time</dt><dd>{pounds(deposit)}</dd></div>}
        </dl>
        <Pick label="Your plans" options={['We’ll be there', 'We have to cancel'] as const} value={plans} onChange={setPlans} />
      </div>
    </div>
  )
}

const FILLINGS = { Patty: '#5b3017', Cheese: '#f5b829', Lettuce: '#5d9b3a', Tomato: '#cf3b26', Onion: '#e6d3e4' } as const
type Filling = keyof typeof FILLINGS

/** Hot Food House: point at things, and the ticket keeps up */
export function BurgerStack() {
  const [stack, setStack] = useState<Filling[]>(['Patty'])
  const [sent, setSent] = useState(false)
  const full = stack.length >= 9
  const change = (s: Filling[]) => { setStack(s); setSent(false) }
  return (
    <div className="grid gap-8 sm:grid-cols-[1fr_minmax(0,13rem)] sm:items-end">
      <div>
        <div className="burger" role="img" aria-label={`Burger with ${stack.join(', ') || 'nothing in it'}`}>
          <span className="bun-top" />
          {stack.map((f, i) => ({ f, i })).reverse().map(({ f, i }) => <span key={i} className="filling" data-kind={f} style={{ background: FILLINGS[f] }} />)}
          <span className="bun-base" />
        </div>
        <div role="group" aria-label="Add to the burger" className="picks mt-6 justify-center">{(Object.keys(FILLINGS) as Filling[]).map((f) => <button key={f} type="button" className="pick" disabled={full} onClick={() => change([...stack, f])}><Plus size={15} aria-hidden="true" /> {f}</button>)}</div>
      </div>
      <div className="ticket">
        <p className="font-bold">1 × burger</p>
        <ul>{(Object.keys(FILLINGS) as Filling[]).map((f) => [f, stack.filter((x) => x === f).length] as const).filter(([, n]) => n).map(([f, n]) => <li key={f}>{n} {f.toLowerCase()}</li>)}{!stack.length && <li>Just bread?</li>}</ul>
        <button type="button" disabled={!stack.length} onClick={() => change(stack.slice(0, -1))}>Take the top one off</button>
        <button type="button" onClick={() => setSent(true)}>Send to the kitchen</button>
        <p role="status">{sent ? 'Ordering is switched off. The demo website says so too, rather than taking an order nobody would cook.' : full ? 'That won’t fit in the box.' : ''}</p>
      </div>
    </div>
  )
}

const COUNTS = ['Likes', 'Comments', 'Saves', 'Shares'] as const
const videos = tiktokCampaign.results!.map((r, i) => ({ name: r.name, shot: tiktokCampaign.gallery![i], of: Object.fromEntries(r.metrics.map((m) => [m.label, m.value])) }))
const num = (s: string) => Number(s.replace(/\D/g, ''))

/** TikToks: the order changes with the measure */
export function VideoWinner() {
  const [by, setBy] = useState<(typeof COUNTS)[number]>('Likes')
  const top = Math.max(...videos.map((v) => num(v.of[by])))
  const best = videos.find((v) => num(v.of[by]) === top)!
  return (
    <>
      <Pick label="Count by" options={COUNTS} value={by} onChange={setBy} />
      <ul className="podium">
        {videos.map((v) => (
          <li key={v.name} data-top={v === best || undefined} style={{ '--share': num(v.of[by]) / top } as CSSProperties}>
            <span className="podium-video"><Image src={v.shot.src} alt={v.shot.alt} fill sizes="200px" className="object-cover" /></span>
            <b className="tabular-nums">{v.of[by]}</b><span>{v.name}</span>
          </li>
        ))}
      </ul>
      <Result>{best.name} had the most {by.toLowerCase()}. {{ Likes: 'People enjoyed it.', Comments: 'People had something to say.', Saves: 'People planned to come back to it.', Shares: 'People passed it on.' }[by]}</Result>
    </>
  )
}
