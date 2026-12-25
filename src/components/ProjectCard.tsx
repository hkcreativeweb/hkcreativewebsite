import Link from 'next/link'
import { ArrowUpRight, Expand } from 'lucide-react'
import type { WebsiteProject } from '@/data/projects'
import { ProjectCover } from '@/components/Mockups'

export function ProjectCard({ p, large, as: Title = 'h3', priority, onPreview }: { p: WebsiteProject; large?: boolean; as?: 'h2' | 'h3'; priority?: boolean; onPreview?: () => void }) {
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-line bg-white transition duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-violet/15">
      <ProjectCover p={p} priority={priority} sizes={large ? '(min-width: 768px) 560px, 80vw' : '(min-width: 1024px) 320px, 80vw'} />
      <span className="absolute top-4 left-4 rounded-full bg-white px-3 py-1 text-xs font-bold text-ink shadow">{p.kind}</span>
      {onPreview && (
        <button type="button" onClick={onPreview} aria-label={`Full-screen preview of ${p.title}`} className="absolute top-3 right-3 z-10 grid size-11 place-items-center rounded-full bg-white text-ink shadow-lg transition hover:bg-violet hover:text-white">
          <Expand size={17} aria-hidden="true" />
        </button>
      )}
      <div className="flex flex-1 flex-col p-6 lg:p-7">
        <p className="text-xs font-bold tracking-widest text-violet uppercase">{p.categories.join(' · ')}</p>
        <Title className={`mt-2 font-bold tracking-tight ${large ? 'text-2xl lg:text-3xl' : 'text-xl'}`}>
          <Link href={`/work/${p.slug}`} className="after:absolute after:inset-0">{p.title}</Link>
        </Title>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-body">{p.description}</p>
        <p className="mt-4 flex items-center gap-1.5 text-sm font-semibold" aria-hidden="true">View case study <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-1" /></p>
      </div>
    </article>
  )
}
