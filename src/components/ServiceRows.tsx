'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, Minus, Plus } from 'lucide-react'
import { DesktopFrame, DesktopScreen, MobileScreen, PhoneFrame } from '@/components/Mockups'
import { getProject } from '@/data/projects'

const example = getProject('set-your-watch')!

const rows = [
  { id: 'web', title: 'Website design and development', text: 'A site that explains what you do and makes it easy to get in touch.', gets: ['Pages designed for your business, phone first', 'Enquiry form, call and WhatsApp buttons', 'Basic search setup and a walkthrough at launch'], href: '/services', link: 'More on websites', image: '', alt: `${example.title}, shown on desktop and phone` },
  { id: 'social', title: 'Social media marketing', text: 'Planned, filmed, written and scheduled, so your pages don’t go quiet.', gets: ['A content plan you approve in advance', 'Short videos, posts and captions', 'Replies to comments, and a plain report'], href: '/social-media', link: 'More on social media', image: '/images/social-adore.jpeg', alt: 'A published restaurant TikTok video' },
  { id: 'brand', title: 'Branding and creative design', text: 'A look people recognise, used the same way everywhere.', gets: ['Logo, colours and type', 'Templates for posts and offers', 'Graphics for your website and pages'], href: '/portfolio?filter=branding', link: 'See brand work', image: '/images/portfolio/rizqshop-desktop-800.webp', alt: 'RizqShop brand on its website' },
  { id: 'growth', title: 'Digital growth', text: 'Website and content working towards the same enquiries.', gets: ['Search engine improvements', 'Landing pages for offers and adverts', 'A regular look at what’s working'], href: '/pricing#business-growth', link: 'See the growth package', image: '/images/portfolio/fuel-crisis-england-desktop-800.webp', alt: 'Fuel Crisis England website' },
]

/** An index of services; one is open at a time and shows real work beside it. */
export function ServiceRows() {
  const [open, setOpen] = useState(0)
  const row = rows[open]
  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
      <ul className="border-t border-ink lg:col-span-7">
        {rows.map((r, i) => (
          <li key={r.id} className="border-b border-line">
            <h3>
              <button type="button" aria-expanded={open === i} aria-controls={`svc-${r.id}`} onClick={() => setOpen(i)} className="flex w-full items-baseline gap-4 py-6 text-left">
                <span aria-hidden="true" className="text-sm font-semibold text-violet">0{i + 1}</span>
                <span className="flex-1 font-display text-2xl font-bold sm:text-3xl">{r.title}</span>
                {open === i ? <Minus size={20} aria-hidden="true" /> : <Plus size={20} aria-hidden="true" />}
              </button>
            </h3>
            <div id={`svc-${r.id}`} hidden={open !== i} className="fade-in pb-7 sm:pl-9">
              <p className="text-lg">{r.text}</p>
              <p className="mt-4 text-xs font-bold tracking-[0.18em] text-body uppercase">What you get</p>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-body marker:text-violet">{r.gets.map((g) => <li key={g}>{g}</li>)}</ul>
              <Link href={r.href} className="text-link mt-5 inline-flex items-center gap-1.5">{r.link} <ArrowRight size={16} aria-hidden="true" /></Link>
            </div>
          </li>
        ))}
      </ul>
      <figure className="hidden self-start lg:sticky lg:top-28 lg:col-span-5 lg:block">
        <div className="relative aspect-[4/5] overflow-hidden rounded-lg bg-lilac">
          {row.image ? (
            <Image key={row.id} src={row.image} alt={row.alt} fill sizes="480px" className={`fade-in ${row.id === 'social' ? 'object-cover' : 'object-contain p-6'}`} />
          ) : (
            <div className="fade-in flex h-full items-center px-6">
              <div className="relative w-full pr-6 pb-8">
                <DesktopFrame><DesktopScreen p={example} sizes="440px" /></DesktopFrame>
                <div className="absolute right-0 bottom-0 w-[30%]"><PhoneFrame><MobileScreen p={example} /></PhoneFrame></div>
              </div>
            </div>
          )}
        </div>
        <figcaption className="mt-3 text-sm text-body">{row.alt}</figcaption>
      </figure>
    </div>
  )
}
