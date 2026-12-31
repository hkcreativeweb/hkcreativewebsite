'use client'

import type { PointerEvent, ReactNode } from 'react'

/** Leans its contents towards a mouse pointer. Does nothing for touch or when the visitor prefers less motion (see .tilt in showroom.css). */
export function Tilt({ children, className = '' }: { children: ReactNode; className?: string }) {
  const move = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') return
    const box = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--px', ((e.clientX - box.left) / box.width - 0.5).toFixed(3))
    e.currentTarget.style.setProperty('--py', ((e.clientY - box.top) / box.height - 0.5).toFixed(3))
  }
  const leave = (e: PointerEvent<HTMLDivElement>) => {
    e.currentTarget.style.setProperty('--px', '0')
    e.currentTarget.style.setProperty('--py', '0')
  }
  return <div className={`tilt ${className}`} onPointerMove={move} onPointerLeave={leave}><div className="tilt-body">{children}</div></div>
}
