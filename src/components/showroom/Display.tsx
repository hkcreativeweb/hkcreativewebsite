import Image from 'next/image'
import type { CSSProperties } from 'react'
import type { ShowProject } from '@/data/showroom'
import { DesktopScreen, MobileScreen } from '@/components/Mockups'

export const lit = (p: ShowProject) => ({ '--light': p.light }) as CSSProperties

/** A project's real screens as objects in the room: a monitor with depth and a phone standing in front, or three phones for social videos. */
export function Display({ p, sizes, phoneSizes = '180px', priority }: { p: ShowProject; sizes: string; phoneSizes?: string; priority?: boolean }) {
  if (p.kind === 'Social content') {
    return (
      <div className="display display-trio">
        {p.gallery!.map((g) => <div key={g.src} className="phone"><div className="phone-screen"><Image src={g.src} alt={g.alt} fill sizes={phoneSizes} className="object-cover" /></div></div>)}
      </div>
    )
  }
  return (
    <div className="display">
      <div className="monitor"><div className="monitor-screen"><DesktopScreen p={p} sizes={sizes} priority={priority} /></div></div>
      <div className="phone"><div className="phone-screen"><MobileScreen p={p} sizes={phoneSizes} /></div></div>
    </div>
  )
}

/** Live, demo, concept or social: always in words, with a mark that differs in shape as well as colour. */
export function Status({ kind }: { kind: ShowProject['kind'] }) {
  return <span className="status" data-kind={kind}>{kind}</span>
}
