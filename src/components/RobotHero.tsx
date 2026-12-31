'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, ChevronLeft, ChevronRight, Globe, Palette, RotateCcw, Share2 } from 'lucide-react'
import { Robot } from '@/components/Robot'
import { DesktopFrame, DesktopScreen, MobileScreen, PhoneFrame } from '@/components/Mockups'
import { getProject } from '@/data/projects'

// Shown in turn in the small preview box
const sites = ['ramadan-2027', 'rizqshop', 'fuel-crisis-england', 'sultan-and-grove', 'set-your-watch', 'sterling-transfers', 'renovation-resolution'].map((slug) => getProject(slug)!)

// Each service has a follow-up question, so the visitor can narrow down what they need
const topics = [
  {
    id: 'website', icon: Globe, name: 'Website Design', backdrop: '#f3ecfb', href: '/services', link: 'See website services',
    say: 'What do you need?',
    options: [
      { label: 'New website', reply: 'We can build one that explains what you do and makes it easy to get in touch.' },
      { label: 'Online shop', reply: 'We can set up an online shop, with Shopify or a site built around you.' },
      { label: 'Redesign', reply: 'We can redesign it, keeping what works and fixing what doesn’t.' },
    ],
  },
  {
    id: 'social', icon: Share2, name: 'Social Media', backdrop: '#e4f5f3', href: '/social-media', link: 'See social media',
    say: 'Where could you use a hand?',
    options: [
      { label: 'Planning', reply: 'We can plan what to post and when, so you are not deciding on the day.' },
      { label: 'Content', reply: 'We can make the posts, so your business looks like itself every time.' },
      { label: 'Scheduling', reply: 'We can schedule it all, so your business keeps showing up.' },
    ],
  },
  {
    id: 'branding', icon: Palette, name: 'Branding', backdrop: '#f3ecfb', href: '/portfolio?filter=branding', link: 'See branding work',
    say: 'Where are you starting from? Try a palette in the picture too.',
    options: [
      { label: 'From scratch', reply: 'We can shape your colours, type and look from the beginning.' },
      { label: 'Refresh', reply: 'We can freshen up your look while keeping what people already recognise.' },
      { label: 'Use it everywhere', reply: 'We can carry your colours and type across your website and social posts.' },
    ],
  },
]

const palettes = [
  { name: 'Violet', colours: ['#7b22c3', '#13142b', '#159a9c', '#f3ecfb'] },
  { name: 'Coast', colours: ['#0e6f71', '#12343b', '#e2a33b', '#e4f5f3'] },
  { name: 'Clay', colours: ['#b0492f', '#2b1d19', '#6d7f4b', '#f8ebe4'] },
]

// What the robot says, in turn, until a service is chosen. Each one opens the matching answer.
const prompts = [
  { title: 'Hello, I’m the HKCreative robot.', say: 'Pick a service below and I’ll show you how we can help.' },
  { title: 'Need a business website?', say: 'Let me show you what we can build.', topic: 0, option: 0 },
  { title: 'Want to sell online?', say: 'Let me show you how a shop could work.', topic: 0, option: 1 },
  { title: 'Is your website looking dated?', say: 'Let me show you what a redesign can do.', topic: 0, option: 2 },
  { title: 'No time to post?', say: 'Let me show you how we can take it off your hands.', topic: 1, option: 2 },
  { title: 'Starting something new?', say: 'Let me show you how a brand takes shape.', topic: 2, option: 0 },
]

/** Cross-fades through the prompts. All share one grid cell, so the bubble never changes height. Holds still on hover, focus or reduced motion. */
function Prompts({ onChoose }: { onChoose: (topic: number, option: number) => void }) {
  const [at, setAt] = useState(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const timer = window.setInterval(() => setAt((i) => (i + 1) % prompts.length), 5000)
    return () => window.clearInterval(timer)
  }, [paused])

  return (
    <div onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}>
      <div className="grid">
        {prompts.map((m, i) => (
          <div key={m.title} className={`col-start-1 row-start-1 text-sm leading-relaxed transition-[opacity,visibility] duration-500 ${i === at ? 'visible opacity-100' : 'invisible opacity-0'}`}>
            <p><strong className="mb-1 block font-display text-lg leading-snug">{m.title}</strong>{m.say}</p>
            {m.topic !== undefined && (
              <button type="button" onClick={() => onChoose(m.topic, m.option)} className="mt-2 inline-flex min-h-8 items-center gap-1 font-semibold text-violet">Show me <ArrowRight size={14} aria-hidden="true" /></button>
            )}
          </div>
        ))}
      </div>
      <div className="mt-2 flex">
        {prompts.map((m, i) => (
          <button key={m.title} type="button" aria-label={m.title} aria-current={i === at} onClick={() => setAt(i)} className="group grid h-6 w-6 place-items-center">
            <span className="h-1.5 w-1.5 rounded-full bg-ink/20 transition-[width,background-color] group-aria-[current=true]:w-4 group-aria-[current=true]:bg-violet" />
          </button>
        ))}
      </div>
    </div>
  )
}

function SocialPreview() {
  const [front, setFront] = useState(1)
  const posts = ['social-pathaans', 'social-adore', 'social-cookiejar']
  return (
    <div className="rounded-lg bg-ink p-3">
      <div className="flex items-center justify-center gap-2">
        {posts.map((s, i) => (
          <button key={s} type="button" aria-label={`Show post ${i + 1}`} aria-pressed={front === i} onClick={() => setFront(i)} className={`relative aspect-[9/16] w-1/3 overflow-hidden rounded-lg transition-[scale,opacity] duration-300 ${front === i ? 'scale-105 opacity-100' : 'scale-90 opacity-55 hover:opacity-90'}`}>
            <Image src={`/images/${s}.jpeg`} alt="" fill sizes="120px" className="object-cover" />
          </button>
        ))}
      </div>
      <p className="mt-2 text-center text-xs font-semibold text-white">Tap a post</p>
    </div>
  )
}

function BrandPreview({ palette, onPalette }: { palette: number; onPalette: (i: number) => void }) {
  const [main, dark, accent, soft] = palettes[palette].colours
  return (
    <div className="rounded-lg border border-line bg-white p-3">
      <div className="rounded-md p-3 transition-colors duration-300" style={{ backgroundColor: soft }}>
        <p className="font-display text-4xl font-bold transition-colors duration-300" style={{ color: main }}>Aa</p>
        <div className="mt-2 flex gap-1.5" aria-hidden="true">{[main, dark, accent].map((c, i) => <span key={i} className="h-7 flex-1 rounded-md transition-colors duration-300" style={{ backgroundColor: c }} />)}</div>
      </div>
      <div role="group" aria-label="Try a sample palette" className="mt-2 flex gap-1">
        {palettes.map((p, i) => (
          <button key={p.name} type="button" aria-pressed={palette === i} onClick={() => onPalette(i)} className="min-h-9 flex-1 rounded-md border border-ink/20 text-xs font-semibold aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-white">{p.name}</button>
        ))}
      </div>
    </div>
  )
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
      <div className="mt-1 flex items-center rounded-md border border-line bg-white text-xs font-semibold">
        <button type="button" aria-label="Previous website" onClick={() => setAt((at + sites.length - 1) % sites.length)} className="grid size-9 shrink-0 place-items-center hover:text-violet"><ChevronLeft size={16} aria-hidden="true" /></button>
        <p className="min-w-0 flex-1 truncate text-center">{current.title}</p>
        <button type="button" aria-label="Next website" onClick={() => setAt((at + 1) % sites.length)} className="grid size-9 shrink-0 place-items-center hover:text-violet"><ChevronRight size={16} aria-hidden="true" /></button>
      </div>
    </div>
  )
}

/** Robot, speech bubble and matching preview. Choosing a service changes all three. */
export function RobotHero() {
  const [picked, setPicked] = useState(-1)
  const [option, setOption] = useState(-1)
  const [palette, setPalette] = useState(0)
  const [nods, setNods] = useState(0)
  const t = topics[picked]
  const shown = t ?? topics[0]
  const answer = t?.options[option]

  const nod = () => setNods((n) => n + 1)
  const choose = (topic: number, chosen = -1) => {
    setPicked(topic)
    setOption(chosen)
    nod()
  }
  const backdrop = shown.id === 'branding' ? palettes[palette].colours[3] : shown.backdrop

  return (
    <div className="relative">
      <div className="relative mx-auto grid max-w-xl items-end gap-4 sm:block sm:h-[35rem] lg:max-w-none">
        <div aria-hidden="true" className="absolute inset-y-0 right-0 -z-10 hidden w-[72%] rounded-lg transition-colors duration-500 sm:block" style={{ backgroundColor: backdrop }} />
        <div className="relative mx-auto h-64 w-full sm:absolute sm:inset-y-0 sm:right-0 sm:h-full sm:w-[72%]">
          <Robot nod={nods} />
        </div>
        <div aria-live="polite" className="relative z-10 rounded-lg border border-ink bg-white p-4 sm:absolute sm:top-4 sm:left-0 sm:w-64">
          {/* Speech bubble tail, pointing at the robot */}
          <span aria-hidden="true" className="absolute -top-[7px] left-1/2 size-3 rotate-45 border-t border-l border-ink bg-white sm:top-10 sm:-right-[7px] sm:left-auto sm:border-l-0 sm:border-r" />
          {t ? (
            <div key={`${t.id}-${option}`} className="fade-in">
              <p className="text-sm leading-relaxed">
                <strong className="mb-1 block font-display text-lg leading-snug">{answer ? answer.label : t.name}</strong>
                {answer ? answer.reply : t.say}
              </p>
              <div role="group" aria-label={t.say} className="mt-3 flex flex-wrap gap-1.5">
                {t.options.map((o, i) => (
                  <button key={o.label} type="button" aria-pressed={option === i} onClick={() => { setOption(i); nod() }} className="min-h-9 rounded-full border border-violet/40 px-3 text-xs font-semibold text-violet transition-colors hover:border-violet aria-pressed:bg-violet aria-pressed:text-white">{o.label}</button>
                ))}
              </div>
              <p className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-sm">
                <Link href={`/contact?service=${t.id}`} className="inline-flex items-center gap-1 font-semibold text-violet">Ask about this <ArrowRight size={14} aria-hidden="true" /></Link>
                <Link href={t.href} className="text-link">{t.link}</Link>
              </p>
              <button type="button" onClick={() => choose(-1)} className="mt-2 inline-flex min-h-8 items-center gap-1 text-xs font-semibold text-body hover:text-ink"><RotateCcw size={12} aria-hidden="true" /> Start again</button>
            </div>
          ) : (
            <Prompts onChoose={choose} />
          )}
        </div>
        {/* On phones the preview appears once a service is picked, to keep the first screen short */}
        <div key={shown.id} className={`fade-in relative z-10 mx-auto w-full max-w-64 sm:absolute sm:bottom-4 sm:left-0 sm:block sm:w-56 ${t ? '' : 'hidden'}`}>
          {shown.id === 'social' ? <SocialPreview /> : shown.id === 'branding' ? <BrandPreview palette={palette} onPalette={setPalette} /> : <SiteCycle />}
        </div>
      </div>
      <div role="group" aria-label="Meet the robot: choose a service" className="mt-4 grid grid-cols-3 gap-2">
        {topics.map(({ id, icon: Icon, name }, i) => (
          <button key={id} type="button" aria-pressed={picked === i} onClick={() => choose(i)} className="group flex min-h-20 flex-col items-center justify-center gap-2 rounded-lg border border-ink/20 bg-white px-2 py-3 text-center text-xs font-semibold transition-[translate,border-color,background-color] duration-200 hover:-translate-y-1 hover:border-ink aria-pressed:border-violet aria-pressed:bg-violet aria-pressed:text-white sm:text-sm">
            <span className="grid size-9 place-items-center rounded-full bg-lilac text-violet transition-transform duration-200 group-hover:scale-110 group-aria-pressed:bg-white"><Icon size={18} aria-hidden="true" /></span>
            {name}
          </button>
        ))}
      </div>
    </div>
  )
}
