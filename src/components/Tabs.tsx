'use client'

import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from 'react'

/** Accessible tabs: arrow keys, Home and End move between tabs. */
export function Tabs({ label, tabs, center }: { label: string; tabs: { name: string; panel: ReactNode }[]; center?: boolean }) {
  const [active, setActive] = useState(0)
  const id = useId()
  const refs = useRef<(HTMLButtonElement | null)[]>([])

  const onKey = (e: KeyboardEvent) => {
    const last = tabs.length - 1
    const next = { ArrowRight: active === last ? 0 : active + 1, ArrowLeft: active === 0 ? last : active - 1, Home: 0, End: last }[e.key]
    if (next === undefined) return
    e.preventDefault()
    setActive(next)
    refs.current[next]?.focus()
  }

  return (
    <div>
      <div role="tablist" aria-label={label} onKeyDown={onKey} className={`mb-8 flex flex-wrap gap-x-7 border-b border-line ${center ? 'justify-center' : ''}`}>
        {tabs.map((t, i) => (
          <button key={t.name} ref={(el) => { refs.current[i] = el }} type="button" role="tab" id={`${id}-tab-${i}`} aria-selected={i === active} aria-controls={`${id}-panel-${i}`} tabIndex={i === active ? 0 : -1} onClick={() => setActive(i)} className="-mb-px min-h-11 border-b-2 border-transparent text-sm font-semibold text-body transition-colors hover:text-ink aria-selected:border-violet aria-selected:text-ink">
            {t.name}
          </button>
        ))}
      </div>
      {tabs.map((t, i) => (
        <div key={t.name} role="tabpanel" id={`${id}-panel-${i}`} aria-labelledby={`${id}-tab-${i}`} hidden={i !== active} className="fade-in">
          {t.panel}
        </div>
      ))}
    </div>
  )
}
