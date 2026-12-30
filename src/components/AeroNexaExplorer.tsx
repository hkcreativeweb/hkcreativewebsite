'use client'

import { useRef, useState } from 'react'
import Image from 'next/image'
import { Maximize, Play, RotateCcw } from 'lucide-react'

const dir = '/images/portfolio/aeronexa-'
const MODELS = [
  { id: 'walkin', name: 'Walk the terminal', poster: 'walkin', note: 'Look around one open floor, pick a place or take the tour.' },
  { id: 'airport', name: 'Airport masterplan', poster: 'airport-3d', note: 'Runways, gates, electric vehicles, charging bays, robots and wind turbines.' },
  { id: 'terminal', name: 'Glass terminal', poster: 'terminal-cutaway', note: 'Open the floors, pick a feature and follow a passenger.' },
  { id: 'seat', name: 'Future seat', poster: 'seat', note: 'Recline it, change modes and take it apart.' },
]

/** A still picture until the visitor asks for 3D, then one viewer at a time. */
export function AeroNexaExplorer() {
  const [model, setModel] = useState(MODELS[0])
  const [loaded, setLoaded] = useState(false)
  const [run, setRun] = useState(0)
  const stage = useRef<HTMLDivElement>(null)
  const control = 'inline-flex min-h-11 items-center gap-2 rounded-md border border-ink/25 bg-white px-4 text-sm font-semibold transition-colors hover:border-ink aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-white disabled:opacity-40'

  return (
    <div>
      <div role="group" aria-label="Choose a 3D model" className="mb-3 flex flex-wrap gap-2">
        {MODELS.map((m) => <button key={m.id} type="button" aria-pressed={m.id === model.id} onClick={() => setModel(m)} className={control}>{m.name}</button>)}
        <span className="flex gap-2 sm:ml-auto">
          <button type="button" disabled={!loaded} onClick={() => setRun(run + 1)} className={control}><RotateCcw size={15} aria-hidden="true" /> Reset view</button>
          <button type="button" disabled={!loaded} onClick={() => stage.current?.requestFullscreen?.()} className={control}><Maximize size={15} aria-hidden="true" /> Full screen</button>
        </span>
      </div>
      <div ref={stage} className="relative h-[75vh] min-h-[30rem] overflow-hidden rounded-2xl border border-line bg-[#f7f8f9]">
        {loaded
          ? <iframe key={`${model.id}-${run}`} src={`/aeronexa-3d/explore.html?model=${model.id}`} title={`AeroNexa ${model.name}, interactive 3D`} allow="fullscreen" className="size-full border-0" />
          : (
            <>
              <Image src={`${dir}${model.poster}-1440.webp`} alt={`Still picture of the AeroNexa ${model.name.toLowerCase()}`} fill sizes="(min-width: 1280px) 1216px, 92vw" className="object-cover object-top" />
              <div className="absolute inset-0 grid place-items-center bg-ink/25">
                <button type="button" onClick={() => setLoaded(true)} className="btn btn-primary shadow-xl"><Play size={16} aria-hidden="true" /> Explore in 3D</button>
              </div>
            </>
          )}
      </div>
      <p className="mt-3 text-sm text-body">{model.note} Drag to rotate, and scroll or pinch to zoom. The aircraft and cabin are shown as rendered pictures below.</p>
    </div>
  )
}
