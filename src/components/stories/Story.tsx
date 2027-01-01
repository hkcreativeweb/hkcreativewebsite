'use client'

import type { ComponentType, CSSProperties } from 'react'
import dynamic from 'next/dynamic'
import { stories } from '@/data/stories'

// Loaded by group, so a project page only downloads its own small part
const scenes: Record<string, ComponentType> = {
  'great-british-rail': dynamic(() => import('./travel').then((m) => m.JoinedJourney)),
  'sky-empire': dynamic(() => import('./travel').then((m) => m.FirstRoute)),
  'sterling-transfers': dynamic(() => import('./travel').then((m) => m.WorkBack)),
  'horizon-travel': dynamic(() => import('./travel').then((m) => m.WindowBlind)),
  aeronexa: dynamic(() => import('./sky').then((m) => m.AirportDay)),
  'ramadan-2027': dynamic(() => import('./sky').then((m) => m.ThirtyNights)),
  'eid-2026': dynamic(() => import('./sky').then((m) => m.SixStars)),
  'set-your-watch': dynamic(() => import('./watches').then((m) => m.StoppedWatch)),
  'addiesdive-catalogue': dynamic(() => import('./watches').then((m) => m.DeepDive)),
  rizqshop: dynamic(() => import('./shops').then((m) => m.TwoNames)),
  'sultan-and-grove': dynamic(() => import('./shops').then((m) => m.GiftBox)),
  'noor-and-co': dynamic(() => import('./shops').then((m) => m.GiftSentence)),
  'custom-wala': dynamic(() => import('./auto').then((m) => m.CabinReveal)),
  'modest-luxe': dynamic(() => import('./shops').then((m) => m.ClearNoise)),
  'pakora-restaurant': dynamic(() => import('./food').then((m) => m.LaidTable)),
  'hot-food-house': dynamic(() => import('./food').then((m) => m.BurgerStack)),
  'local-restaurant-tiktoks': dynamic(() => import('./food').then((m) => m.VideoWinner)),
  'fuel-crisis-england': dynamic(() => import('./home').then((m) => m.FuelTank)),
  'renovation-resolution': dynamic(() => import('./home').then((m) => m.WallOut)),
  'premium-business-template': dynamic(() => import('./home').then((m) => m.OneFile)),
}

export function Story({ slug }: { slug: string }) {
  const story = stories[slug]
  const Scene = scenes[slug]
  if (!story || !Scene) return null
  const [bg, fg, accent] = story.colours
  return (
    <section id="story" aria-labelledby="story-h" className="tale" style={{ '--bg': bg, '--fg': fg, '--accent': accent } as CSSProperties}>
      <div className="wrap tale-grid">
        <div className="tale-text">
          <h2 id="story-h" className="h2">{story.title}</h2>
          <p className="mt-5 text-lg leading-relaxed">{story.text}</p>
          {story.note && <p className="tale-note">{story.note}</p>}
        </div>
        <div className="tale-scene"><Scene /></div>
      </div>
    </section>
  )
}
