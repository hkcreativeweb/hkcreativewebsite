import Image from 'next/image'
import type { ReactNode } from 'react'
import type { WebsiteProject } from '@/data/projects'
import { brands } from '@/data/brands'

/** The parts of a project the mockups need, so client components can be given less data */
export type Screens = Pick<WebsiteProject, 'slug' | 'title' | 'kind' | 'image' | 'gallery'>

const SHOT = /-desktop-1600\.webp$/
const concept = '/images/portfolio/concepts'

/** The captured phone screenshot, where one exists */
export const mobileShot = (p: Screens) => (p.image && SHOT.test(p.image) ? p.image.replace(SHOT, '-mobile-780.webp') : undefined)

export function DesktopFrame({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div className={`overflow-hidden rounded-xl border border-black/10 bg-white shadow-2xl shadow-black/25 ${className}`}>
      <div className="flex h-6 items-center gap-1.5 bg-[#f1eff4] px-3" aria-hidden="true">
        <span className="size-2 rounded-full bg-black/15" /><span className="size-2 rounded-full bg-black/15" /><span className="size-2 rounded-full bg-black/15" />
      </div>
      <div className="relative aspect-[16/10] overflow-hidden">{children}</div>
    </div>
  )
}

export function PhoneFrame({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <div className={`rounded-[14%/6.5%] bg-[#0c0c12] p-[3%] shadow-2xl shadow-black/40 ${className}`}>
      <div className="relative aspect-[390/844] overflow-hidden rounded-[12%/5.5%] bg-white">{children}</div>
    </div>
  )
}

/** Concept homepages drawn in HTML. Sizes use container units, so they scale like a screenshot. */
function ConceptScreen({ slug, mobile }: { slug: string; mobile?: boolean }) {
  const travel = slug === 'horizon-travel'
  const tiles = travel ? ['horizon-maldives', 'horizon-santorini'] : ['modest-luxe-abaya', 'modest-luxe-kaftan', 'modest-luxe-dress']
  const u = (desktop: number, phone: number) => `${mobile ? phone : desktop}cqw`
  return (
    <div className="absolute inset-0 [container-type:inline-size]" role="img" aria-label={`${travel ? 'Horizon Travel' : 'Modest Luxe'} concept homepage, ${mobile ? 'phone' : 'desktop'} layout`}>
      <div className={`flex h-full flex-col ${travel ? 'bg-white text-[#08122a]' : 'bg-[#fdf9f5] text-[#1a1410]'}`}>
        <p className="text-center font-bold tracking-[0.3em]" style={{ padding: u(2, 6), fontSize: u(2, 5) }}>{travel ? 'HORIZON' : 'MODEST LUXE'}</p>
        <div className="relative shrink-0" style={{ height: mobile ? '52%' : '62%' }}>
          <Image src={`${concept}/${travel ? 'horizon-hero' : 'modest-luxe-hero'}.webp`} alt="" fill sizes={mobile ? '200px' : '(min-width: 1024px) 700px, 90vw'} className="object-cover object-[center_25%]" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
          <div className="absolute bottom-0 left-0 font-serif text-white" style={{ padding: u(3, 7) }}>
            <p className="leading-tight font-bold" style={{ fontSize: u(4.5, 10) }}>{travel ? 'Escape to paradise' : 'Effortlessly modest'}</p>
            <p className="mt-[0.6em] inline-block rounded-full bg-white font-sans font-bold text-black" style={{ fontSize: u(1.5, 4), padding: '0.6em 1.4em' }}>{travel ? 'Plan my trip' : 'Shop the collection'}</p>
          </div>
        </div>
        <div className={`grid min-h-0 flex-1 ${mobile || travel ? 'grid-cols-2' : 'grid-cols-3'}`} style={{ gap: u(1.5, 3), padding: u(2, 5) }}>
          {tiles.slice(0, mobile ? 2 : 3).map((t) => <div key={t} className="relative overflow-hidden rounded-sm"><Image src={`${concept}/${t}.webp`} alt="" fill sizes="240px" className="object-cover" /></div>)}
        </div>
      </div>
    </div>
  )
}

const shot = 'object-cover object-top'

export function DesktopScreen({ p, sizes, priority }: { p: Screens; sizes: string; priority?: boolean }) {
  if (p.kind === 'Concept' && p.gallery && !SHOT.test(p.image ?? '')) return <ConceptScreen slug={p.slug} />
  return <Image src={p.image!} alt={`${p.title} on a desktop screen`} fill sizes={sizes} priority={priority} className={shot} />
}

export function MobileScreen({ p, sizes = '220px' }: { p: Screens; sizes?: string }) {
  const src = mobileShot(p)
  if (!src) return <ConceptScreen slug={p.slug} mobile />
  return <Image src={src} alt={`${p.title} on a phone`} fill sizes={sizes} className={shot} />
}

/** Cover artwork: the project on a desktop and a phone, or its videos, on a brand-coloured backdrop. */
export function ProjectCover({ p, sizes, priority }: { p: Screens; sizes: string; priority?: boolean }) {
  const [main, accent] = brands[p.slug].colours
  return (
    <div className="relative aspect-[4/3] overflow-hidden" style={{ background: `linear-gradient(140deg, ${main} 20%, color-mix(in srgb, ${accent} 75%, ${main}))` }}>
      <div className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-105">
        {p.kind === 'Social content' ? (
          <div className="flex h-full items-center justify-center gap-[4%] px-[7%]">
            {p.gallery!.map((g, i) => (
              <PhoneFrame key={g.src} className={`w-[27%] ${i === 1 ? '-translate-y-[5%]' : 'translate-y-[5%]'}`}>
                <Image src={g.src} alt={g.alt} fill sizes="180px" className="object-cover" />
              </PhoneFrame>
            ))}
          </div>
        ) : (
          <>
            <DesktopFrame className="absolute top-[11%] left-[6%] w-[80%]"><DesktopScreen p={p} sizes={sizes} priority={priority} /></DesktopFrame>
            <PhoneFrame className="absolute right-[5%] bottom-[5%] w-[22%]"><MobileScreen p={p} /></PhoneFrame>
          </>
        )}
      </div>
    </div>
  )
}
