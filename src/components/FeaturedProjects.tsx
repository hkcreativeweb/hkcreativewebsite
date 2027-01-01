import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { featuredProjects } from '@/data/projects'
import { Preview3D } from '@/components/Preview3D'

/** Client work first (it leads the list in data/projects.ts). Choose projects with the `featured` flag there. */
export function FeaturedProjects() {
  return (
    <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
      {featuredProjects.map((p) => {
        const cover = p.cover ?? { src: p.image!, alt: p.alt ?? p.title }
        return (
          <li key={p.slug} className={`${p.kind === 'Client work' ? 'flex' : 'hidden md:flex'} group flex-col overflow-hidden rounded-2xl border border-line bg-white transition duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-violet/15`}>
            <Link href={`/work/${p.slug}`} tabIndex={-1} aria-hidden="true" className="relative block aspect-[16/10] overflow-hidden">
              <Image src={cover.src} alt="" fill sizes="(min-width: 1024px) 400px, (min-width: 768px) 46vw, 92vw" className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105" />
            </Link>
            <div className="flex flex-1 flex-col items-start p-6">
              <p className={`rounded-full px-3 py-1 text-xs font-bold ${p.kind === 'Client work' ? 'bg-violet text-white' : 'bg-lilac text-violet-dark'}`}>{p.kind}</p>
              <h3 className="mt-3 text-xl font-bold tracking-tight">{p.title}</h3>
              <p className="mt-2 line-clamp-3 flex-1 text-sm leading-relaxed text-body">{p.description}</p>
              <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2">
                <Link href={`/work/${p.slug}`} className="text-link inline-flex min-h-11 items-center gap-1.5 text-sm">View case study<span className="sr-only">: {p.title}</span> <ArrowRight size={15} aria-hidden="true" /></Link>
                {p.preview3d && <Preview3D title={p.title} src={p.preview3d} />}
              </div>
            </div>
          </li>
        )
      })}
    </ul>
  )
}
