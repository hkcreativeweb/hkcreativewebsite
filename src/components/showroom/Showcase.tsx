import Link from 'next/link'
import { Box, Expand } from 'lucide-react'
import { showcase } from '@/data/showroom'
import { Display, Status, lit } from './Display'
import { OpenButton } from './OpenButton'
import { Tilt } from './Tilt'

/** The large displays: screens angled like exhibits on either wall of a gallery. On phones they become a row to swipe. */
export function Showcase() {
  const list = showcase.map(({ p }) => p.slug)
  return (
    <ul className="walk">
      {showcase.map(({ p, what, why }) => (
        <li key={p.slug} className="bay" style={lit(p)}>
          <div className="bay-inner">
            <Tilt className="bay-display">
              <OpenButton slug={p.slug} list={list} label={`Open preview of ${p.name}`} className="bay-screen">
                <Display p={p} sizes="(min-width: 1024px) 760px, 80vw" phoneSizes="200px" />
              </OpenButton>
            </Tilt>
            <div className="bay-text">
              <h3 className="font-display text-3xl leading-tight font-semibold lg:text-[2.75rem]">{p.name}</h3>
              <p className="mt-3"><Status kind={p.kind} /></p>
              <p className="mt-5 text-lg leading-snug lg:text-xl">{what}</p>
              <p className="mt-3 leading-relaxed text-(--fog)">{why}</p>
              <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
                <OpenButton slug={p.slug} list={list} className="btn btn-champagne">{p.preview3d ? <Box size={16} aria-hidden="true" /> : <Expand size={16} aria-hidden="true" />} Open preview<span className="sr-only"> of {p.name}</span></OpenButton>
                <Link href={`/work/${p.slug}#story`} className="quiet-link">{p.story.action}<span className="sr-only">: the {p.name} story</span></Link>
              </div>
            </div>
          </div>
        </li>
      ))}
    </ul>
  )
}
