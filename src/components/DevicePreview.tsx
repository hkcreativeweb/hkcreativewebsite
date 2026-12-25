'use client'

import { useState } from 'react'
import { Expand } from 'lucide-react'
import type { WebsiteProject } from '@/data/projects'
import { DesktopFrame, DesktopScreen, MobileScreen, PhoneFrame } from '@/components/Mockups'
import { Lightbox } from '@/components/Lightbox'

/** Desktop and phone previews, each of which opens full screen. */
export function DevicePreview({ p }: { p: WebsiteProject }) {
  const [open, setOpen] = useState<'desktop' | 'phone' | null>(null)
  const button = 'group relative block w-full cursor-zoom-in text-left'
  const badge = <span className="absolute right-3 bottom-3 grid size-11 place-items-center rounded-full bg-ink text-white opacity-80 transition group-hover:scale-110 group-hover:opacity-100"><Expand size={17} aria-hidden="true" /></span>
  return (
    <>
      <div className="grid items-end gap-8 md:grid-cols-[1fr_16rem]">
        <button type="button" onClick={() => setOpen('desktop')} aria-label={`Enlarge the desktop preview of ${p.title}`} className={button}>
          <DesktopFrame><DesktopScreen p={p} sizes="(min-width: 1280px) 900px, 92vw" /></DesktopFrame>{badge}
        </button>
        <button type="button" onClick={() => setOpen('phone')} aria-label={`Enlarge the phone preview of ${p.title}`} className={`${button} mx-auto max-w-52 md:max-w-none`}>
          <PhoneFrame><MobileScreen p={p} sizes="256px" /></PhoneFrame>{badge}
        </button>
      </div>
      {open && (
        <Lightbox label={`${p.title} ${open} preview`} onClose={() => setOpen(null)}>
          <div className="flex min-h-full items-center justify-center px-4 py-20">
            {open === 'desktop'
              ? <DesktopFrame className="w-full max-w-[min(100%,120vh)]"><DesktopScreen p={p} sizes="100vw" /></DesktopFrame>
              : <PhoneFrame className="w-full max-w-[min(22rem,38vh)]"><MobileScreen p={p} sizes="380px" /></PhoneFrame>}
          </div>
        </Lightbox>
      )}
    </>
  )
}
