import Image from 'next/image'
import type { ReactNode } from 'react'

// Concept social artwork. Modest Luxe and Horizon Travel are fictional brands.
const dir = '/images/portfolio/concepts'

function Art({ src, alt, ratio, shade = 'from-black/75', children, className = '' }: { src?: string; alt?: string; ratio: string; shade?: string; children?: ReactNode; className?: string }) {
  return (
    <div className={`group relative overflow-hidden rounded-2xl [container-type:inline-size] ${ratio} ${className}`}>
      {src && <Image src={`${dir}/${src}.webp`} alt={alt ?? ''} fill sizes="(min-width: 768px) 380px, 90vw" className="object-cover transition-transform duration-700 group-hover:scale-105" />}
      {children && <div className={`absolute inset-0 flex flex-col justify-end bg-gradient-to-t p-[7cqw] text-white ${shade} to-transparent`}>{children}</div>}
    </div>
  )
}

/** On phones, a row to swipe instead of a grid */
const railClass = 'relative max-sm:-mx-5 max-sm:flex max-sm:snap-x max-sm:snap-mandatory max-sm:overflow-x-auto max-sm:scroll-px-5 max-sm:px-5 max-sm:pb-3 max-sm:*:w-[68vw] max-sm:*:shrink-0 max-sm:*:snap-start'

const headline = 'font-serif text-[9cqw] leading-tight font-bold'
const kicker = 'text-[3.6cqw] font-bold tracking-[0.25em] uppercase'

function Figure({ label, children }: { label: string; children: ReactNode }) {
  return <figure>{children}<figcaption className="mt-2 text-xs text-body">{label}</figcaption></figure>
}

export function InstagramFeed3x3() {
  const tiles: [string | null, string][] = [
    ['modest-luxe-abaya', ''], [null, 'New season'], ['modest-luxe-dress', ''],
    [null, 'Styled three ways'], ['modest-luxe-hero', ''], [null, 'Fabric notes'],
    ['modest-luxe-kaftan', ''], [null, 'Your questions'], ['modest-luxe-abaya', 'Back soon'],
  ]
  return (
    <div className="mx-auto max-w-lg overflow-hidden rounded-3xl border border-line bg-white shadow-xl">
      <div className="flex items-center gap-3 p-4">
        <span aria-hidden="true" className="grid size-12 place-items-center rounded-full bg-[#1a1410] font-serif font-bold text-white">ML</span>
        <p className="leading-tight"><span className="block font-bold">modestluxe.concept</span><span className="text-xs text-body">Modest fashion · concept brand</span></p>
      </div>
      <ul className="grid grid-cols-3 gap-0.5">
        {tiles.map(([src, text], i) => (
          <li key={i}>
            <Art src={src ?? undefined} alt={`Concept post: ${text || 'fashion photography'}`} ratio="aspect-square" className={`!rounded-none ${src ? '' : i % 4 === 1 ? 'bg-[#1a1410]' : 'bg-[#a09080]'}`} shade={src ? 'from-black/70' : 'from-transparent'}>
              {text && <p className="my-auto text-center font-serif text-[13cqw] leading-tight font-bold">{text}</p>}
            </Art>
          </li>
        ))}
      </ul>
    </div>
  )
}

export function FacebookCampaign() {
  return (
    <div className="grid gap-5 md:grid-cols-5">
      <div className="md:col-span-3">
        <Figure label="Horizon Travel concept: campaign header">
          <Art src="horizon-hero" alt="Concept Facebook campaign graphic with a beach at sunset" ratio="aspect-[4/3]" shade="from-[#08122a]">
            <p className={kicker}>Horizon Travel</p><p className={headline}>Escape to paradise</p>
            <p className="mt-[3cqw] self-start rounded-full bg-white px-[4cqw] py-[1.8cqw] text-[3.6cqw] font-bold text-[#08122a]">Plan my trip</p>
          </Art>
        </Figure>
      </div>
      <div className="md:col-span-2">
        <Figure label="Horizon Travel concept: destination post">
          <Art src="horizon-santorini" alt="Concept destination graphic for Santorini" ratio="aspect-[4/5]" shade="from-[#08122a]">
            <p className={kicker}>This month</p><p className={headline}>Santorini</p><p className="text-[4.5cqw]">Message the team to start planning.</p>
          </Art>
        </Figure>
      </div>
    </div>
  )
}

export function ReelConcepts({ rail }: { rail?: boolean }) {
  const reels = [['horizon-maldives', '3 things to pack for the Maldives'], ['modest-luxe-kaftan', 'One kaftan, three looks'], ['horizon-santorini', 'Where to watch the sunset']]
  return (
    <ul className={`grid grid-cols-2 gap-4 sm:grid-cols-3 ${rail ? railClass : ''}`}>
      {reels.map(([src, hook]) => (
        <li key={src}><Figure label="Concept reel cover"><Art src={src} alt={`Concept reel cover: ${hook}`} ratio="aspect-[9/16]"><p className="my-auto text-center text-[10cqw] leading-tight font-bold drop-shadow-lg">“{hook}”</p><p className="text-[5cqw] font-bold">▶ Reel · TikTok</p></Art></Figure></li>
      ))}
    </ul>
  )
}

export function LinkedInContent({ rail }: { rail?: boolean }) {
  const slides = ['5 questions to ask before redesigning your website', '1. What should a visitor do first?', '2. Does it work properly on a phone?']
  return (
    <div className="mx-auto max-w-3xl rounded-3xl border border-line bg-white p-5 shadow-xl sm:p-7">
      <p className="font-bold">HKCreative <span className="text-sm font-normal text-body">· sample carousel post</span></p>
      <p className="mt-2 text-sm text-body">Thinking about a new website? Swipe through before you spend anything.</p>
      <ul className={`mt-4 grid gap-3 sm:grid-cols-3 ${rail ? railClass : ''}`}>
        {slides.map((s, i) => <li key={s}><div className={`flex aspect-square flex-col justify-between rounded-2xl p-5 ${i === 0 ? 'on-dark' : 'bg-lilac text-violet-dark'}`}><span className="text-xs font-bold tracking-widest">HKCREATIVE</span><p className="font-display text-xl leading-tight font-bold">{s}</p><span aria-hidden="true" className="self-end text-xl">→</span></div></li>)}
      </ul>
    </div>
  )
}

export function BrandedTemplates({ rail }: { rail?: boolean }) {
  const base = 'flex flex-col justify-between rounded-2xl p-[8cqw]'
  const t: [string, string, ReactNode][] = [
    ['Announcement', 'on-dark', <><span className={kicker}>Now booking</span><p className="font-display text-[11cqw] leading-tight font-bold">New project slots are open</p><span className="text-[5cqw]">hkcreativeweb.com</span></>],
    ['Quick tip', 'bg-lilac text-violet-dark', <><span className={kicker}>Quick tip</span><p className="font-display text-[11cqw] leading-tight font-bold">Put your phone number where thumbs can reach it</p><span className="text-[5cqw] font-bold">Save this post</span></>],
    ['Service', 'bg-teal-dark text-white', <><span className={kicker}>What I do</span><p className="font-display text-[11cqw] leading-tight font-bold">Websites<br />Branding<br />Social media</p><span className="text-[5cqw] font-bold">Design · Build · Grow</span></>],
    ['Call to action', 'bg-violet text-white', <><span className={kicker}>Free consultation</span><p className="font-display text-[11cqw] leading-tight font-bold">Have a project in mind?</p><span className="text-[5cqw] font-bold">Send me a message</span></>],
  ]
  return (
    <ul className={`grid grid-cols-2 gap-4 lg:grid-cols-4 ${rail ? railClass : ''}`}>
      {t.map(([name, look, content]) => <li key={name}><Figure label={`HKCreative template: ${name.toLowerCase()}`}><div className="aspect-[4/5] [container-type:inline-size]"><div className={`h-full ${base} ${look}`}>{content}</div></div></Figure></li>)}
    </ul>
  )
}
