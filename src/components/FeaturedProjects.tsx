import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { featuredProjects, type WebsiteProject } from '@/data/projects'
import { Preview3D } from '@/components/Preview3D'

const coverOf = (p: WebsiteProject) => p.cover ?? { src: p.image!, alt: p.alt ?? p.title }
const label = 'text-xs font-bold tracking-[0.18em] uppercase'

/** The leading project large, the rest in a grid. Choose them with the `featured` flag in data/projects.ts. */
export function FeaturedProjects() {
  const [lead, ...rest] = featuredProjects
  if (!lead) return null
  const cover = coverOf(lead)

  return (
    <div className="space-y-6">
      <article className="group on-dark grid overflow-hidden rounded-3xl lg:grid-cols-12">
        <Link href={`/work/${lead.slug}`} tabIndex={-1} aria-hidden="true" className="relative block aspect-[16/10] overflow-hidden lg:col-span-8 lg:aspect-auto lg:min-h-[30rem]">
          <Image src={cover.src} alt={cover.alt} fill sizes="(min-width: 1280px) 820px, (min-width: 1024px) 65vw, 92vw" className="object-cover transition-transform duration-700 ease-out group-hover:scale-105" />
        </Link>
        <div className="flex flex-col justify-end p-6 sm:p-8 lg:col-span-4">
          <p className={`${label} text-violet-light`}>{lead.kind} · {lead.categories.join(', ')}</p>
          <h3 className="mt-3 text-3xl font-bold sm:text-4xl">{lead.title}</h3>
          <p className="mt-4 leading-relaxed text-white/80">{lead.description}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href={`/work/${lead.slug}`} className="btn btn-light">View Project<span className="sr-only">: {lead.title}</span> <ArrowRight size={16} aria-hidden="true" /></Link>
            {lead.preview3d && <Preview3D title={lead.title} src={lead.preview3d} />}
          </div>
        </div>
      </article>

      <ul className="grid gap-6 md:grid-cols-2">
        {rest.map((p) => {
          const c = coverOf(p)
          return (
            <li key={p.slug} className="group flex flex-col overflow-hidden rounded-3xl border border-line bg-white transition duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-violet/15">
              <Link href={`/work/${p.slug}`} tabIndex={-1} aria-hidden="true" className="relative block aspect-[16/10] overflow-hidden">
                <Image src={c.src} alt={c.alt} fill sizes="(min-width: 1280px) 596px, (min-width: 768px) 46vw, 92vw" className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105" />
              </Link>
              <div className="flex flex-1 flex-col items-start p-6 lg:p-7">
                <p className={`${label} text-violet`}>{p.kind} · {p.categories.join(', ')}</p>
                <h3 className="mt-2 text-2xl font-bold tracking-tight">{p.title}</h3>
                <p className="mt-2 flex-1 leading-relaxed text-body">{p.description}</p>
                <Link href={`/work/${p.slug}`} className="btn btn-secondary mt-5">View Project<span className="sr-only">: {p.title}</span> <ArrowRight size={16} aria-hidden="true" /></Link>
              </div>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
