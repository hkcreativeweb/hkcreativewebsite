'use client'

import { useEffect, useState, type CSSProperties } from 'react'
import { Pick, Result, Slide } from './controls'

/** Minutes past twelve in the UK, by this device's clock */
function ukMinutes() {
  const [h, m] = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/London', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).format(new Date()).split(':').map(Number)
  return { h, m, dial: (h % 12) * 60 + m }
}

/** Set Your Watch UK: turn the crown until the hands are right */
export function StoppedWatch() {
  const [time, setTime] = useState(428) // stopped at eight minutes past seven
  const [now, setNow] = useState<ReturnType<typeof ukMinutes> | null>(null)
  const [turned, setTurned] = useState(false)
  useEffect(() => {
    const read = () => setNow(ukMinutes())
    const first = setTimeout(read)
    const every = setInterval(read, 1000)
    return () => { clearTimeout(first); clearInterval(every) }
  }, [])
  const turn = (by: number) => { setTime((t) => (t + by + 720) % 720); setTurned(true) }
  const gap = now ? ((now.dial - time + 1080) % 720) - 360 : 0
  const right = turned && !!now && gap === 0
  const shown = `${Math.floor(time / 60) || 12}:${String(time % 60).padStart(2, '0')}`
  return (
    <div className="grid gap-8 sm:grid-cols-[minmax(0,19rem)_1fr] sm:items-center">
      <svg viewBox="-110 -110 236 220" className="watch" data-right={right || undefined} role="img" aria-label={`Watch showing ${shown}`}>
        <rect x="100" y="-9" width="18" height="18" rx="3" fill="var(--accent)" />
        <circle r="104" fill="var(--accent)" /><circle r="95" fill="#fff" />
        {Array.from({ length: 60 }, (_, i) => <line key={i} y1="-90" y2={i % 5 ? -86 : -76} transform={`rotate(${i * 6})`} stroke="currentColor" strokeWidth={i % 5 ? 1 : 3} />)}
        <line y1="14" y2="-48" transform={`rotate(${time / 2})`} stroke="currentColor" strokeWidth="7" strokeLinecap="round" />
        <line y1="18" y2="-76" transform={`rotate(${time * 6})`} stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
        {right && <line className="sweep" y1="20" y2="-82" stroke="#1d6b3a" strokeWidth="1.8" />}
        <circle r="5" fill="var(--accent)" />
      </svg>
      <div className="grid gap-4">
        <p className="text-lg">The time in the UK is <strong className="tabular-nums">{now ? `${String(now.h).padStart(2, '0')}:${String(now.m).padStart(2, '0')}` : '--:--'}</strong></p>
        <div role="group" aria-label="Turn the crown" className="grid grid-cols-2 gap-2">
          <button type="button" className="pick" onClick={() => turn(-60)}>Back an hour</button><button type="button" className="pick" onClick={() => turn(60)}>On an hour</button>
          <button type="button" className="pick" onClick={() => turn(-1)}>Back a minute</button><button type="button" className="pick" onClick={() => turn(1)}>On a minute</button>
        </div>
        <Slide label="Or wind the crown" max={719} value={time} says={shown} onChange={(t) => { setTime(t); setTurned(true) }} />
        <Result>{right ? 'It’s ticking again. You’ve just learned it by doing it, which is the idea behind the whole website.' : !turned ? 'It stopped at 7:08.' : Math.abs(gap) < 6 ? 'Nearly. A minute at a time now.' : gap > 0 ? 'It’s slow. Keep going forward.' : 'It’s fast. Bring it back.'}</Result>
      </div>
    </div>
  )
}

const DEPTHS: [number, string][] = [
  [0, 'At the surface, any watch looks waterproof.'],
  [40, 'Past the usual limit for recreational scuba divers.'],
  [200, 'Daylight has almost gone. Several watches in the catalogue are listed to here.'],
  [500, 'Halfway, and very cold. Every 10 metres added about one more atmosphere of pressure.'],
  [1000, 'No sunlight reaches this far down. The AD2526 is listed to exactly here.'],
]

/** Addiesdive: what a depth rating means */
export function DeepDive() {
  const [depth, setDepth] = useState(0)
  const [dial, setDial] = useState<'Orange' | 'Blue'>('Orange')
  const [, says] = DEPTHS.findLast(([d]) => depth >= d)!
  return (
    <>
      <div className="sea" style={{ '--deep': depth / 1000, '--dial': dial === 'Orange' ? '#c9451a' : '#1d4f8f' } as CSSProperties}>
        <span className="sea-scale" aria-hidden="true">{[0, 200, 400, 600, 800, 1000].map((d) => <i key={d} data-past={depth >= d || undefined}>{d}</i>)}</span>
        <svg viewBox="-100 -130 200 260" aria-hidden="true">
          <rect x="-38" y="-130" width="76" height="260" fill="#1a1c1f" /><circle r="86" fill="#4b5157" /><circle r="74" fill="#0c0d0f" /><circle r="58" fill="var(--dial)" />
          {Array.from({ length: 12 }, (_, i) => <circle key={i} cy="-47" r={i % 3 ? 4 : 6.5} transform={`rotate(${i * 30})`} className="lume" />)}
          <line y1="8" y2="-26" transform="rotate(305)" className="lume-line" style={{ strokeWidth: 8 }} /><line y1="10" y2="-42" transform="rotate(60)" className="lume-line" style={{ strokeWidth: 5 }} />
        </svg>
        <b className="sea-depth" aria-hidden="true">{depth.toLocaleString('en-GB')} m</b>
      </div>
      <Slide label="Depth" max={1000} step={10} value={depth} says={`${depth.toLocaleString('en-GB')} m`} onChange={setDepth} />
      <Pick label="Dial colour" options={['Orange', 'Blue'] as const} value={dial} onChange={setDial} />
      <Result>{says}</Result>
    </>
  )
}
