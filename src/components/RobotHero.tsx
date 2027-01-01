'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowRight, Globe, Palette, Share2 } from 'lucide-react'
import { Robot } from '@/components/Robot'

const topics = [
  { id: 'website', icon: Globe, name: 'Websites', say: 'Quick, clear and easy to use on a phone, built around what your visitors need to do.', href: '/services', link: 'Website services' },
  { id: 'social', icon: Share2, name: 'Social media', say: 'Planned, made and scheduled, so you keep showing up.', href: '/social-media', link: 'Social media' },
  { id: 'branding', icon: Palette, name: 'Branding', say: 'Colours, type and a look that people recognise, used everywhere.', href: '/portfolio?filter=branding', link: 'Branding work' },
]

/** The robot beside the headline. It stays still until someone chooses a service, so it never competes with the message. */
export function RobotHero() {
  const [picked, setPicked] = useState(-1)
  const [nods, setNods] = useState(0)
  const t = topics[picked]

  return (
    <div data-robot-stage className="relative mx-auto w-full max-w-md overflow-hidden rounded-3xl border border-violet/15 bg-lilac [background-image:radial-gradient(circle_at_50%_35%,#fff_0%,transparent_65%)]">
      <div className="h-56 pt-4 sm:h-72">
        <Robot nod={nods} />
      </div>
      <div className="relative border-t border-violet/15 bg-white p-5">
        <div aria-live="polite" className="min-h-24 text-sm leading-relaxed">
          {t ? (
            <div key={t.id} className="fade-in">
              <p>{t.say}</p>
              <p className="mt-2 flex flex-wrap gap-x-4 gap-y-1">
                <Link href={`/contact?service=${t.id}`} className="inline-flex items-center gap-1 font-semibold text-violet">Ask about this <ArrowRight size={14} aria-hidden="true" /></Link>
                <Link href={t.href} className="text-link">{t.link}</Link>
              </p>
            </div>
          ) : (
            <p><strong className="block font-display text-base">Hello, I’m the HKCreative robot.</strong>What do you need? Choose one and I’ll explain how we can help.</p>
          )}
        </div>
        <div role="group" aria-label="Choose a service" className="mt-3 grid grid-cols-3 gap-2">
          {topics.map(({ id, icon: Icon, name }, i) => (
            <button key={id} type="button" aria-pressed={picked === i} onClick={() => { setPicked(i); setNods(nods + 1) }} className="flex min-h-11 flex-col items-center justify-center gap-1 rounded-lg border border-ink/20 bg-white px-1 py-2 text-xs font-semibold transition-colors hover:border-ink aria-pressed:border-violet aria-pressed:bg-violet aria-pressed:text-white">
              <Icon size={16} aria-hidden="true" /> {name}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
