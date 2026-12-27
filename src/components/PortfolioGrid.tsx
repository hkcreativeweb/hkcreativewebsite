'use client'

import { useState, useSyncExternalStore } from 'react'
import { flushSync } from 'react-dom'
import Link from 'next/link'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { allProjects, categories, type Category } from '@/data/projects'
import { enquiryService } from '@/data/brands'
import { ProjectCard } from '@/components/ProjectCard'
import { Lightbox } from '@/components/Lightbox'
import { DesktopFrame, DesktopScreen, MobileScreen, PhoneFrame, ProjectCover } from '@/components/Mockups'

const slugOf = (c: string) => c.toLowerCase().replace(/ /g, '-')
const subscribe = () => () => {}
type Filter = Category | 'All Projects'

/** With a limit (home page) only the first matches are shown and the address is ignored. */
export function PortfolioGrid({ limit }: { limit?: number }) {
  // Deep links such as /portfolio?filter=social-media preselect a filter
  const fromUrl = useSyncExternalStore(subscribe, () => new URLSearchParams(window.location.search).get('filter'), () => null)
  const [chosen, setChosen] = useState<Filter | null>(null)
  const [preview, setPreview] = useState<number | null>(null)
  const filter: Filter = chosen ?? (limit ? undefined : categories.find((c) => slugOf(c) === fromUrl)) ?? 'All Projects'
  const inFilter = (f: Filter) => (f === 'All Projects' ? allProjects : allProjects.filter((p) => p.categories.includes(f)))
  const matches = inFilter(filter)
  const shown = limit ? matches.slice(0, limit) : matches

  // Cards glide to their new places where the browser supports view transitions
  const choose = (f: Filter) => {
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (still || !document.startViewTransition) return setChosen(f)
    const transition = document.startViewTransition(() => flushSync(() => setChosen(f)))
    // Rejects when a second click interrupts the animation; the filter still applies
    transition.ready.catch(() => {})
  }

  const step = (by: number) => setPreview((i) => (i === null ? i : (i + by + shown.length) % shown.length))
  const p = preview === null ? null : shown[preview]

  return (
    <>
      <div role="group" aria-label="Filter projects" className="mb-4 flex flex-wrap gap-2">
        {(['All Projects', 'Web Design', 'E-commerce', 'Branding', 'Landing Pages', 'Social Media', 'Interactive 3D'] as const).map((f) => (
          <button key={f} type="button" aria-pressed={filter === f} onClick={() => choose(f)} className="min-h-11 rounded-md border border-ink/25 bg-white px-5 text-sm font-semibold text-body transition-colors hover:border-ink aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-white">
            {f} <span aria-hidden="true" className="ml-1 text-xs opacity-60">{inFilter(f).length}</span>
          </button>
        ))}
      </div>
      <p role="status" className="mb-8 text-sm text-body">Showing {shown.length}{shown.length < matches.length ? ` of ${matches.length}` : ''} {matches.length === 1 ? 'project' : 'projects'}</p>
      <ul className="grid gap-6 md:grid-cols-2 lg:gap-8">
        {shown.map((project, i) => (
          <li key={project.slug} style={{ viewTransitionName: `project-${project.slug}` }}>
            <ProjectCard p={project} as={limit ? 'h3' : 'h2'} large priority={!limit && i < 2} onPreview={() => setPreview(i)} />
          </li>
        ))}
      </ul>

      {p && (
        <Lightbox label={`${p.title} preview`} onClose={() => setPreview(null)} onKey={(k) => (k === 'ArrowRight' ? step(1) : k === 'ArrowLeft' ? step(-1) : null)}>
          <div className="wrap py-20">
            <p className="text-xs font-bold tracking-widest text-violet-light uppercase">{p.kind} · {p.categories.join(' · ')}</p>
            <h2 className="h2 mt-2">{p.title}</h2>
            <p className="mt-3 max-w-2xl text-white/80">{p.description}</p>
            <div key={p.slug} className="fade-in mt-8">
              {p.kind === 'Social content' ? (
                <div className="mx-auto max-w-3xl overflow-hidden rounded-3xl"><ProjectCover p={p} sizes="768px" /></div>
              ) : (
                <div className="grid items-end gap-6 md:grid-cols-[1fr_15rem]">
                  <DesktopFrame><DesktopScreen p={p} sizes="(min-width: 1280px) 960px, 92vw" /></DesktopFrame>
                  <PhoneFrame className="mx-auto w-44 md:w-full"><MobileScreen p={p} sizes="240px" /></PhoneFrame>
                </div>
              )}
            </div>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Link href={`/work/${p.slug}`} className="btn btn-light">Read the case study</Link>
              <Link href={`/contact?service=${enquiryService(p.categories)}&project=${p.slug}`} className="btn btn-primary">Start a Project Like This</Link>
              {shown.length > 1 && (
                <div className="flex justify-center gap-2 sm:ml-auto">
                  <button type="button" onClick={() => step(-1)} aria-label="Previous project" className="btn btn-ghost !px-4"><ArrowLeft size={18} aria-hidden="true" /></button>
                  <button type="button" onClick={() => step(1)} aria-label="Next project" className="btn btn-ghost !px-4"><ArrowRight size={18} aria-hidden="true" /></button>
                </div>
              )}
            </div>
          </div>
        </Lightbox>
      )}
    </>
  )
}
