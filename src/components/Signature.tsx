'use client'

import { useEffect, useRef, useState } from 'react'
import { Mrs_Saint_Delafield } from 'next/font/google'

const script = Mrs_Saint_Delafield({ weight: '400', subsets: ['latin'], display: 'swap' })

/** Founder's signature. "Writes" itself once when scrolled into view; shown as is without motion. */
export function Signature() {
  const ref = useRef<HTMLDivElement>(null)
  const [state, setState] = useState<'still' | 'waiting' | 'writing'>('still')

  useEffect(() => {
    const el = ref.current
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const seen = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return setState((s) => (s === 'still' ? 'waiting' : s))
      setState('writing')
      seen.disconnect()
    }, { threshold: 0.6 })
    seen.observe(el)
    return () => seen.disconnect()
  }, [])

  return (
    <div ref={ref} className={`signature pt-4 ${state === 'waiting' ? 'signature-waiting' : state === 'writing' ? 'signature-writing' : ''}`}>
      {/* The drawn name is decoration: screen readers get the typed name underneath */}
      <div aria-hidden="true" className="w-fit max-w-full text-violet-dark">
        <p className={`${script.className} signature-ink px-3 text-[3.5rem] leading-[1.15] whitespace-nowrap min-[360px]:text-[4.25rem] sm:text-[5.5rem]`}>Hamza Khalid</p>
        <svg viewBox="0 0 300 24" preserveAspectRatio="none" className="-mt-4 h-5 w-full" fill="none">
          <path className="signature-line" pathLength="1" d="M4 17 C 70 9, 165 5, 262 8 C 288 9, 298 13, 281 15 C 258 18, 232 16, 241 11" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      </div>
      <p className="mt-3 px-3 text-base font-bold">Hamza Khalid</p>
      <p className="px-3 text-sm text-body">Founder, HKCreative</p>
    </div>
  )
}
