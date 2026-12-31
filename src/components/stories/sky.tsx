'use client'

import { useState } from 'react'
import Image from 'next/image'
import { Result, Slide } from './controls'

const DAY = [
  { time: 'Morning', img: 'glass-terminal', says: 'An aircraft charges outside the glass terminal while small drones come and go.' },
  { time: 'Midday', img: 'cabin-render', says: 'On board, a robot works its way down a cabin with a screen at every seat.' },
  { time: 'Sunset', img: 'drone-flight', says: 'A passenger drone crosses the countryside. For a short trip, there may be no runway at all.' },
  { time: 'Night', img: 'night-airport', says: 'The last flight has gone, and the airport keeps its lights on.' },
]

/** AeroNexa: four renders, one day */
export function AirportDay() {
  const [at, setAt] = useState(0)
  return (
    <>
      <div className="day">
        {DAY.map((d, i) => <Image key={d.img} src={`/images/portfolio/aeronexa-${d.img}-1440.webp`} alt={i === at ? `AeroNexa concept, ${d.time.toLowerCase()}: ${d.says}` : ''} aria-hidden={i !== at} fill sizes="(min-width: 1024px) 700px, 92vw" className="object-cover" data-on={i === at || undefined} />)}
      </div>
      <Slide label="Time of day" max={3} value={at} says={DAY[at].time} onChange={setAt} />
      <Result>{DAY[at].says}</Result>
    </>
  )
}

const NIGHTS: [number, string, string][] = [
  [1, 'The first night', 'The countdown reaches zero. Clear notes explain why the date can depend on the moon being seen.'],
  [2, 'Finding a rhythm', 'The day now turns around dawn and sunset, so local prayer times come first.'],
  [9, 'The children have questions', 'The Kids Zone answers with games, and nobody has to make an account.'],
  [14, 'A full moon', 'Halfway. A good night to see how Ramadan is kept around the world.'],
  [17, 'Further from home', 'The mosque finder and Qibla direction help wherever you are.'],
  [21, 'The last ten nights', 'Quieter now. The Quran and dua libraries give a reference for what they share.'],
  [29, 'Watching the sky again', 'The moon is nearly gone. When the next one appears, it’s Eid.'],
]

/** Ramadan 2027: the moon across the month */
export function ThirtyNights() {
  const [night, setNight] = useState(1)
  const [, title, text] = NIGHTS.findLast(([from]) => night >= from)!
  // The edge between light and dark is half an ellipse. Its width follows the moon's age.
  const turn = (night / 29.53) * 2 * Math.PI
  const waxing = turn < Math.PI
  const edge = Math.cos(turn) * 90
  const lit = `M100 10 A90 90 0 0 ${waxing ? 1 : 0} 100 190 A${Math.abs(edge).toFixed(2)} 90 0 0 ${(edge > 0) === waxing ? 0 : 1} 100 10 Z`
  return (
    <>
      <div className="night">
        <svg viewBox="0 0 200 200" role="img" aria-label={`The moon on night ${night}`}><circle cx="100" cy="100" r="90" fill="currentColor" opacity="0.08" /><path d={lit} fill="var(--accent)" /></svg>
        <p><b>{night}</b><span>of 30 nights</span></p>
      </div>
      <Slide label="Night" min={1} max={30} value={night} says={String(night)} onChange={setNight} />
      <Result><strong className="block font-display text-xl">{title}</strong>{text}</Result>
    </>
  )
}

const STARS = [
  { eid: 'Eid al-Fitr', fact: 'It falls on the 1st of Shawwal, the tenth Islamic month.', x: 16, y: 26 },
  { eid: 'Eid al-Adha', fact: 'It falls on the 10th of Dhul Hijjah, the twelfth Islamic month.', x: 38, y: 62 },
  { eid: 'Eid al-Fitr', fact: 'It marks the end of Ramadan, the month of fasting.', x: 58, y: 18 },
  { eid: 'Eid al-Adha', fact: 'It coincides with the Hajj pilgrimage to Mecca.', x: 84, y: 40 },
  { eid: 'Eid al-Fitr', fact: 'In 2026 the website dated it 20 March.', x: 70, y: 74 },
  { eid: 'Eid al-Adha', fact: 'In 2026 the website dated it 27 May. Both Eids move about 10 to 11 days earlier each year.', x: 12, y: 78 },
]

/** Eid 2026: facts hidden in the sky */
export function SixStars() {
  const [found, setFound] = useState<number[]>([])
  const last = found.at(-1)
  const which = last === undefined ? null : STARS[last]
  const line = found.map((i) => `${STARS[i].x},${STARS[i].y}`).join(' ')
  return (
    <>
      <div className="heaven" role="group" aria-label="Night sky with six stars to find">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><polyline points={line} fill="none" stroke="var(--accent)" strokeWidth="1.5" vectorEffect="non-scaling-stroke" opacity="0.55" /></svg>
        {STARS.map((s, i) => (
          <button key={i} type="button" className="star" style={{ left: `${s.x}%`, top: `${s.y}%` }} data-on={found.includes(i) || undefined} aria-label={`Star ${i + 1}${found.includes(i) ? `, found: ${s.eid}` : ''}`} onClick={() => setFound((f) => [...f.filter((x) => x !== i), i])}>
            <svg viewBox="-12 -12 24 24" aria-hidden="true"><path d="M0 -11 L2.7 -3.4 L10.6 -3.4 L4.3 1.5 L6.6 9 L0 4.5 L-6.6 9 L-4.3 1.5 L-10.6 -3.4 L-2.7 -3.4 Z" fill="currentColor" /></svg>
          </button>
        ))}
      </div>
      <Result>{which ? <><strong className="block font-display text-xl">{which.eid}</strong>{which.fact} {found.length === 6 ? 'That’s all six. The quiz on the website is next.' : `${found.length} of 6 found.`}</> : 'Pick any star to begin.'}</Result>
      {found.length === 6 && <button type="button" className="act" onClick={() => setFound([])}>Clear the sky</button>}
    </>
  )
}
