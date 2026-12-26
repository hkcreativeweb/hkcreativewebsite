'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, Globe, Palette, Share2 } from 'lucide-react'
import { Robot } from '@/components/Robot'
import { DesktopFrame, DesktopScreen, MobileScreen, PhoneFrame } from '@/components/Mockups'
import { getProject } from '@/data/projects'

// Shown in turn in the small preview box
const sites = ['ramadan-2027', 'rizqshop', 'fuel-crisis-england', 'sultan-and-grove', 'set-your-watch', 'sterling-transfers', 'renovation-resolution'].map((slug) => getProject(slug)!)

const topics = [
  { id: 'website', icon: Globe, name: 'Website Design', say: 'I like websites that are quick, clear and easy to use on a phone. We design and build them around what your customers need to do.', href: '/services', link: 'See website services' },
  { id: 'social', icon: Share2, name: 'Social Media', say: 'Posting when you remember is hard work. We plan, create and schedule content, so your business keeps showing up.', href: '/social-media', link: 'See social media' },
  { id: 'branding', icon: Palette, name: 'Branding', say: 'A good brand is recognised before the name is read. We shape your colours, type and look, then use them everywhere.', href: '/portfolio?filter=branding', link: 'See branding work' },
]

// What the robot says, in turn, until a service is chosen
const prompts = [
  { title: 'Hello, I’m the HKCreative robot.', say: 'Choose a service below and I’ll show you how we can help.' },
  { title: 'Need a business website?', say: 'We can build one that explains what you do and makes it easy to get in touch.', href: '/contact?service=website' },
  { title: 'Want to sell online?', say: 'We can set up an online shop, with Shopify or a site built around you.', href: '/contact?service=website' },
  { title: 'Is your website looking dated?', say: 'We can redesign it, keeping what works and fixing what doesn’t.', href: '/contact?service=website' },
  { title: 'No time to post?', say: 'We can plan, make and schedule your social media for you.', href: '/contact?service=social' },
  { title: 'Starting something new?', say: 'We can shape your colours, type and look from the beginning.', href: '/contact?service=branding' },
]

/** Cross-fades through the prompts. All share one grid cell, so the bubble never changes height. Holds still on hover, focus or reduced motion. */
function Prompts() {
  const [at, setAt] = useState(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const timer = window.setInterval(() => setAt((i) => (i + 1) % prompts.length), 5000)
    return () => window.clearInterval(timer)
  }, [paused])

  return (
    <div className="grid" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}>
      {prompts.map((m, i) => (
        <div key={m.title} className={`col-start-1 row-start-1 text-sm leading-relaxed transition-[opacity,visibility] duration-500 ${i === at ? 'visible opacity-100' : 'invisible opacity-0'}`}>
          <p><strong className="mb-1 block font-display text-lg leading-snug">{m.title}</strong>{m.say}</p>
          {m.href && <Link href={m.href} className="mt-3 inline-flex items-center gap-1 font-semibold text-violet">Let’s talk <ArrowRight size={14} aria-hidden="true" /></Link>}
        </div>
      ))}
    </div>
  )
}

function Preview({ id }: { id: string }) {
  if (id === 'social') {
    return (
      <div className="flex justify-center gap-2 rounded-lg bg-ink p-3">
        {['social-pathaans', 'social-adore', 'social-cookiejar'].map((s) => <div key={s} className="relative aspect-[9/16] w-1/3 overflow-hidden rounded-lg"><Image src={`/images/${s}.jpeg`} alt="" fill sizes="80px" className="object-cover" /></div>)}
      </div>
    )
  }
  if (id === 'branding') {
    return (
      <div className="rounded-lg bg-white p-4">
        <p className="font-display text-4xl font-bold text-violet">Aa</p>
        <div className="mt-3 flex gap-1.5">{['bg-violet', 'bg-ink', 'bg-teal', 'bg-lilac'].map((c) => <span key={c} className={`h-8 flex-1 rounded-lg border border-line ${c}`} />)}</div>
        <p className="mt-3 text-xs font-semibold text-body">Sample palette and type</p>
      </div>
    )
  }
  return <SiteCycle />
}

/** A different website every few seconds. Holds still on hover or keyboard focus, and when motion is reduced. */
function SiteCycle() {
  const [at, setAt] = useState(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const timer = window.setInterval(() => setAt((i) => (i + 1) % sites.length), 3500)
    return () => window.clearInterval(timer)
  }, [paused])

  const current = sites[at]
  return (
    <div onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}>
      {/* All screenshots are stacked, so each change is a clean cross-fade with nothing left to load */}
      <Link href={`/work/${current.slug}`} aria-label={`View the ${current.title} project`} className="grid">
        {sites.map((p, i) => (
          <div key={p.slug} aria-hidden="true" className={`relative col-start-1 row-start-1 pr-6 pb-3 transition-opacity duration-700 ${i === at ? 'opacity-100' : 'opacity-0'}`}>
            <DesktopFrame><DesktopScreen p={p} sizes="300px" /></DesktopFrame>
            <div className="absolute right-0 bottom-0 w-[24%]"><PhoneFrame><MobileScreen p={p} /></PhoneFrame></div>
          </div>
        ))}
      </Link>
      <p className="mt-1 truncate rounded-md border border-line bg-white px-3 py-2 text-xs font-semibold">{current.title}</p>
    </div>
  )
}

/** Robot, speech bubble and matching preview. Choosing a service changes all three. */
export function RobotHero() {
  const [picked, setPicked] = useState(-1)
  const [nods, setNods] = useState(0)
  const t = topics[picked]
  const shown = t ?? topics[0]

  return (
    <div className="relative">
      <div className="relative mx-auto grid max-w-xl items-end gap-4 sm:block sm:h-[34rem] lg:max-w-none">
        <div aria-hidden="true" className="absolute inset-y-0 right-0 -z-10 hidden w-[72%] rounded-lg bg-lilac sm:block" />
        <div className="relative mx-auto h-64 w-full sm:absolute sm:inset-y-0 sm:right-0 sm:h-full sm:w-[72%]">
          <Robot nod={nods} />
        </div>
        <div aria-live="polite" className="relative z-10 rounded-lg border border-ink bg-white p-5 sm:absolute sm:top-4 sm:left-0 sm:w-64">
          {t ? (
            <div key={t.id} className="fade-in">
              <p className="text-sm leading-relaxed">
                <strong className="mb-1 block font-display text-lg">{t.name}</strong>
                {t.say}
              </p>
              <p className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-sm">
                <Link href={`/contact?service=${t.id}`} className="inline-flex items-center gap-1 font-semibold text-violet">Ask about this <ArrowRight size={14} aria-hidden="true" /></Link>
                <Link href={t.href} className="text-link">{t.link}</Link>
              </p>
            </div>
          ) : (
            <Prompts />
          )}
        </div>
        <div key={shown.id} className="fade-in absolute bottom-4 left-0 z-10 hidden w-56 sm:block">
          <Preview id={shown.id} />
        </div>
      </div>
      <div role="group" aria-label="Meet the robot: choose a service" className="mt-4 flex flex-wrap justify-center gap-2">
        {topics.map(({ id, icon: Icon, name }, i) => (
          <button key={id} type="button" aria-pressed={picked === i} onClick={() => { setPicked(i); setNods(nods + 1) }} className="inline-flex min-h-11 items-center gap-2 rounded-md border border-ink/25 bg-white px-4 text-sm font-semibold transition-colors hover:border-ink aria-pressed:border-violet aria-pressed:bg-violet aria-pressed:text-white">
            <Icon size={16} aria-hidden="true" /> {name}
          </button>
        ))}
      </div>
    </div>
  )
}
