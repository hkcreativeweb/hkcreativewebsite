'use client'

import { useState, type CSSProperties } from 'react'
import Image from 'next/image'
import { Bus, BusFront, Plane, Ship, TrainFront, TramFront } from 'lucide-react'
import { Pick, Result, Slide, pounds } from './controls'

const MODES = [
  { name: 'Bus', icon: Bus }, { name: 'Train', icon: TrainFront }, { name: 'Tram', icon: TramFront }, { name: 'Coach', icon: BusFront }, { name: 'Ferry', icon: Ship },
]

/** Great British Rail: separate windows for each kind of transport become one line */
export function JoinedJourney() {
  const [legs, setLegs] = useState(['Bus', 'Train', 'Ferry'])
  const [joined, setJoined] = useState(false)
  const n = legs.length
  const toggle = (name: string) => setLegs((l) => (l.includes(name) ? l.filter((x) => x !== name) : MODES.map((m) => m.name).filter((x) => x === name || l.includes(x))))
  return (
    <>
      <div role="group" aria-label="What your trip needs" className="picks">
        {MODES.map(({ name, icon: Icon }) => <button key={name} type="button" className="pick" aria-pressed={legs.includes(name)} onClick={() => toggle(name)}><Icon size={17} aria-hidden="true" /> {name}</button>)}
      </div>
      <ol className="legs" data-joined={joined || undefined} aria-label="Your trip">
        {MODES.filter((m) => legs.includes(m.name)).map(({ name, icon: Icon }, i) => (
          <li key={name} style={{ '--turn': `${[-5, 4, -3, 6, -4][i]}deg`, '--drop': `${[0, 26, 8, 34, 14][i]}px` } as CSSProperties}>
            <span className="leg-bar" aria-hidden="true"><i /><i /><i /></span>
            <Icon size={30} aria-hidden="true" /><span>{name}</span>
          </li>
        ))}
      </ol>
      <button type="button" className="act" disabled={!n} onClick={() => setJoined(!joined)}>{joined ? 'Pull it apart again' : 'Join it up'}</button>
      <Result>{n === 0 ? 'Choose at least one way to travel.' : joined ? `${n === 1 ? 'One leg' : `${n} legs`}, one planner, one plan from door to door.` : `${n === 1 ? 'One website' : `${n} websites`} to check${n > 1 ? ', and you’re the one matching up the times' : ''}.`}</Result>
    </>
  )
}

const ROUTES = {
  Edinburgh: { km: 530, fair: 90, cost: 6000, to: [84, 28], bend: 'M60 88 Q50 50 84 28' },
  Istanbul: { km: 2500, fair: 220, cost: 19000, to: [250, 128], bend: 'M60 88 Q150 40 250 128' },
  'New York': { km: 5550, fair: 480, cost: 42000, to: [330, 60], bend: 'M60 88 Q190 -30 330 60' },
} as const
type City = keyof typeof ROUTES

/** Sky Empire: fare against demand, on one route */
export function FirstRoute() {
  const [city, setCity] = useState<City>('Istanbul')
  const [fare, setFare] = useState(60)
  const [flight, setFlight] = useState(0)
  const r = ROUTES[city]
  const sold = Math.round(180 * Math.min(1, Math.max(0, 1.5 - fare / r.fair)))
  const profit = sold * fare - r.cost
  return (
    <>
      <Pick label="Fly from London to" options={Object.keys(ROUTES) as City[]} value={city} onChange={(c) => { setCity(c); setFare(Math.round(ROUTES[c].fair / 30) * 10); setFlight(0) }} />
      <svg viewBox="0 0 390 170" className="route" role="img" aria-label={`Route from London to ${city}, about ${r.km.toLocaleString('en-GB')} kilometres`}>
        <defs><pattern id="dots" width="10" height="10" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.1" fill="currentColor" opacity="0.22" /></pattern></defs>
        <rect width="390" height="170" fill="url(#dots)" />
        <path d={r.bend} fill="none" stroke="var(--accent)" strokeWidth="2" strokeDasharray="5 5" />
        <circle cx="60" cy="88" r="5" fill="var(--accent)" /><text x="52" y="110">London</text>
        <circle cx={r.to[0]} cy={r.to[1]} r="5" fill="var(--accent)" /><text x={Math.min(r.to[0] + 10, 318)} y={r.to[1] + (city === 'Edinburgh' ? 4 : 22)}>{city}</text>
        {flight > 0 && <g key={flight} className="jet" style={{ offsetPath: `path('${r.bend}')` }}><path d="M12 0 L-6 -8 L-2 0 L-6 8 Z" fill="currentColor" /></g>}
      </svg>
      <Slide label="Fare for each seat" min={10} max={Math.round(r.fair * 0.15) * 10} step={5} value={fare} says={pounds(fare, 0)} onChange={setFare} />
      <div className="seats" aria-hidden="true">{Array.from({ length: 60 }, (_, i) => <i key={i} data-on={i < Math.round(sold / 3) || undefined} />)}</div>
      <button type="button" className="act" onClick={() => setFlight(flight + 1)}><Plane size={17} aria-hidden="true" /> Fly it</button>
      <Result>{sold} of 180 seats sold. {profit >= 0 ? `You make ${pounds(profit, 0)}.` : `You lose ${pounds(-profit, 0)}. ${sold > 170 ? 'The plane is full, but the fare is too low.' : sold < 60 ? 'Too expensive, so few people booked.' : 'Close. Try another fare.'}`}</Result>
    </>
  )
}

const clock = (mins: number) => { const m = ((mins % 1440) + 1440) % 1440; return `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}` }
const long = (m: number) => [Math.floor(m / 60) && `${Math.floor(m / 60)} hr`, m % 60 && `${m % 60} min`].filter(Boolean).join(' ')

/** Sterling Transfers: from take-off back to the front door */
export function WorkBack() {
  const [flight, setFlight] = useState(360)
  const [early, setEarly] = useState(120)
  const [drive, setDrive] = useState(75)
  const pickup = flight - early - drive
  return (
    <>
      <div className="doorstep">
        <span>Be ready at</span>
        <strong>{clock(pickup)}</strong>
        <span>{pickup < 0 ? 'the night before' : pickup < 300 ? 'while the street’s still asleep' : pickup < 720 ? 'in the morning' : 'with time to spare for lunch'}</span>
      </div>
      <ol className="road">
        <li style={{ flexGrow: drive }}><b>{clock(pickup)}</b>Front door</li><li style={{ flexGrow: early }}><b>{clock(flight - early)}</b>Airport</li><li><b>{clock(flight)}</b>Take-off</li>
      </ol>
      <Slide label="Take-off" min={0} max={1425} step={15} value={flight} says={clock(flight)} onChange={setFlight} />
      <Slide label="Time at the airport" min={60} max={240} step={15} value={early} says={long(early)} onChange={setEarly} />
      <Slide label="Time on the road" min={15} max={240} step={5} value={drive} says={long(drive)} onChange={setDrive} />
      <p role="status" className="sr-only">Pick-up at {clock(pickup)}{pickup < 0 && ', the night before'}</p>
    </>
  )
}

const PLACES = {
  Beach: { src: 'horizon-hero', alt: 'Concept campaign image of a quiet beach at sunrise' },
  Mountains: { src: 'horizon-maldives', alt: 'Concept campaign image of mountain tops above the clouds' },
  Santorini: { src: 'horizon-santorini', alt: 'Concept campaign image of white steps leading to the sea in Santorini' },
} as const

/** Horizon Travel: an aircraft window with a blind */
export function WindowBlind() {
  const [place, setPlace] = useState<keyof typeof PLACES>('Beach')
  const [up, setUp] = useState(12)
  const open = up > 85
  return (
    <div className="grid gap-7 sm:grid-cols-[minmax(0,17rem)_1fr] sm:items-center">
      <div className="cabin-window">
        <Image key={place} src={`/images/portfolio/concepts/${PLACES[place].src}.webp`} alt={PLACES[place].alt} fill sizes="280px" className="object-cover" />
        <span className="blind" style={{ height: `${100 - up}%` }} aria-hidden="true" />
      </div>
      <div className="grid content-center gap-5">
        <Slide label="Blind" max={100} value={up} says={open ? 'Open' : up < 5 ? 'Closed' : `${up}% open`} onChange={setUp} />
        <Pick label="Destination" options={['Beach', 'Mountains', 'Santorini'] as const} value={place} onChange={(p) => { setPlace(p); setUp(12) }} />
        <Result>{open ? `${{ Beach: 'The sea', Mountains: 'Mountains', Santorini: 'Santorini' }[place]}. One picture, one offer, one button. That’s the whole campaign.` : 'Something’s out there. Push the blind up.'}</Result>
      </div>
    </div>
  )
}
