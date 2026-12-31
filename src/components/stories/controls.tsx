import type { ReactNode } from 'react'

/** A labelled slider. `says` is what a screen reader hears for the current position. */
export function Slide({ label, value, min = 0, max, step = 1, says, onChange }: { label: string; value: number; min?: number; max: number; step?: number; says: string; onChange: (n: number) => void }) {
  return (
    <label className="slide">
      <span className="flex justify-between gap-4"><span>{label}</span><span aria-hidden="true" className="font-semibold tabular-nums">{says}</span></span>
      <input type="range" min={min} max={max} step={step} value={value} aria-valuetext={says} onChange={(e) => onChange(Number(e.target.value))} />
    </label>
  )
}

/** One choice from a few */
export function Pick<T extends string>({ label, options, value, onChange }: { label: string; options: readonly T[]; value: T; onChange: (v: T) => void }) {
  return (
    <div role="group" aria-label={label} className="picks">
      {options.map((o) => <button key={o} type="button" className="pick" aria-pressed={o === value} onClick={() => onChange(o)}>{o}</button>)}
    </div>
  )
}

/** The outcome of what the visitor just did */
export const Result = ({ children }: { children: ReactNode }) => <p role="status" className="result">{children}</p>

export const pounds = (n: number, digits = 2) => `${n < 0 ? '−' : ''}£${Math.abs(n).toLocaleString('en-GB', { minimumFractionDigits: digits, maximumFractionDigits: digits })}`
