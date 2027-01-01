import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowDown, ArrowLeft, ArrowUpRight, Check } from 'lucide-react'
import { PageShell } from '@/components/PageShell'
import { CtaBand } from '@/components/blocks'
import { ProjectCard } from '@/components/ProjectCard'
import { ProjectCover } from '@/components/Mockups'
import { DevicePreview } from '@/components/DevicePreview'
import { FacebookCampaign, InstagramFeed3x3 } from '@/components/Campaigns'
import { JsonLd } from '@/components/JsonLd'
import { Story } from '@/components/stories/Story'
import { AeroNexaStudy } from '@/components/AeroNexaStudy'
import { allProjects, getProject } from '@/data/projects'
import { brands, enquiryService } from '@/data/brands'
import { stories } from '@/data/stories'
import { BUSINESS_ID, DEFAULT_OG_IMAGE, SITE_URL, pageMetadata } from '@/lib/seo'

import '@/components/stories/stories.css'

export const dynamicParams = false

export function generateStaticParams() {
  return allProjects.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = getProject((await params).slug)
  if (!p) return {}
  return pageMetadata({ title: p.slug === 'aeronexa' ? 'AeroNexa — Future Aviation by HKCreative' : `${p.title}: ${p.kind === 'Concept' ? 'Design Concept' : 'Case Study'} | HKCreative`, description: p.metaDescription ?? p.overview, path: `/work/${p.slug}`, image: p.image ?? DEFAULT_OG_IMAGE })
}

const label = 'text-xs font-bold tracking-widest text-violet uppercase'

export default async function CaseStudy({ params }: { params: Promise<{ slug: string }> }) {
  const p = getProject((await params).slug)
  if (!p) notFound()

  const social = p.kind === 'Social content'
  const concept = p.kind === 'Concept'
  const brand = brands[p.slug]
  const at = allProjects.indexOf(p)
  const others = [1, 2].map((n) => allProjects[(at + n) % allProjects.length])
  const start = `/contact?service=${enquiryService(p.categories)}&project=${p.slug}`
  // Only say what can be checked: no figures are claimed unless the project records them
  const outcome = concept
    ? 'This is a design concept, so there are no business results to report.'
    : p.kind === 'Demo build'
      ? 'A working demonstration rather than a trading business, so there are no business results to report.'
      : 'The website is live and you can visit it. No visitor or enquiry figures are published for this project.'

  return (
    <PageShell crumbs={[{ name: 'Work', path: '/portfolio' }, { name: p.title, path: `/work/${p.slug}` }]}>
      <JsonLd data={{ '@context': 'https://schema.org', '@type': 'CreativeWork', name: p.title, description: p.metaDescription ?? p.overview, url: `${SITE_URL}/work/${p.slug}`, image: `${SITE_URL}${p.image ?? DEFAULT_OG_IMAGE}`, creator: { '@id': BUSINESS_ID }, inLanguage: 'en-GB' }} />

      <header className="glow border-b border-line">
        <div className="wrap py-10 lg:py-14">
          <Link href="/portfolio" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-body hover:text-ink"><ArrowLeft size={15} aria-hidden="true" /> All work</Link>
          <div className="mt-6 grid items-center gap-10 lg:grid-cols-2">
            <div>
              <p className="eyebrow">{p.kind} · {p.categories.join(' · ')}</p>
              <h1 className="h1">{p.title}</h1>
              <p className="lead mt-5">{p.description}</p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                {stories[p.slug] && <a href="#story" className="btn btn-primary">{stories[p.slug].action} <ArrowDown size={16} aria-hidden="true" /></a>}
                {p.url && <a href={p.url} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">{p.visitLabel ?? 'Visit website'} <ArrowUpRight size={16} aria-hidden="true" /><span className="sr-only"> (opens in a new tab)</span></a>}
              </div>
            </div>
            <div className="group overflow-hidden rounded-3xl shadow-2xl shadow-violet/20"><ProjectCover p={p} sizes="(min-width: 1024px) 480px, 80vw" priority /></div>
          </div>
        </div>
      </header>

      <Story slug={p.slug} />

      <div className="wrap section space-y-20">
        {!social && (
          <section aria-labelledby="screens-h">
            <h2 id="screens-h" className="h2 mb-2">{concept ? 'Desktop and mobile design' : 'On desktop and mobile'}</h2>
            <p className="mb-8 text-body">{p.slug === 'aeronexa' ? 'Screens captured from the concept site. ' : concept ? 'Concept artwork, not a live website. ' : ''}Select a screen to view it full size.</p>
            <DevicePreview p={p} />
          </section>
        )}

        <section aria-labelledby="brief-h" className="grid gap-4 lg:grid-cols-3 lg:gap-8">
          <h2 id="brief-h" className="h2">The brief</h2>
          <p className="lead lg:col-span-2">{p.overview}</p>
        </section>

        <div className="grid gap-5 md:grid-cols-2">
          <section aria-labelledby="challenge-h" className="card !p-8"><h2 id="challenge-h" className={label}>The challenge</h2><p className="mt-4 font-display text-2xl leading-snug">{p.challenge}</p></section>
          <section aria-labelledby="solution-h" className="on-dark rounded-2xl p-8"><h2 id="solution-h" className="text-xs font-bold tracking-widest text-violet-light uppercase">The solution</h2><p className="mt-4 font-display text-2xl leading-snug">{p.approach}</p></section>
        </div>

        <section aria-labelledby="deliverables-h" className="grid gap-8 lg:grid-cols-3">
          <div>
            <h2 id="deliverables-h" className="h2">Deliverables</h2>
            <ul className="mt-4 flex flex-wrap gap-2">{p.services?.map((s) => <li key={s} className="rounded-full bg-lilac px-4 py-2 text-sm font-semibold text-violet-dark">{s}</li>)}</ul>
            {p.technologies.length > 0 && <p className="mt-4 text-sm text-body">Built with {p.technologies.join(', ')}.</p>}
          </div>
          <div className="lg:col-span-2">
            {p.built && <p className="leading-relaxed text-body">{p.built}</p>}
            {p.features.length > 0 && <ul className="mt-4 grid gap-2 sm:grid-cols-2">{p.features.map((f) => <li key={f} className="flex gap-2.5 text-sm"><Check size={17} className="shrink-0 text-teal-dark" aria-hidden="true" />{f}</li>)}</ul>}
          </div>
        </section>

        {p.slug === 'aeronexa' && <AeroNexaStudy />}

        {brand.heading && (
          <section aria-labelledby="brand-h">
            <h2 id="brand-h" className="h2 mb-8">Colour and type</h2>
            <div className="grid gap-5 lg:grid-cols-3">
              <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:col-span-2">
                {brand.colours.map((c) => <li key={c} className="overflow-hidden rounded-2xl border border-line bg-white"><span className="block h-28" style={{ background: c }} /><span className="block p-3 font-mono text-sm uppercase">{c}</span></li>)}
              </ul>
              <dl className="card !p-6"><dt className={label}>Headings</dt><dd className="mt-1 font-display text-2xl">{brand.heading}</dd><dt className={`${label} mt-5`}>Body text</dt><dd className="mt-1 text-lg">{brand.body}</dd></dl>
            </div>
          </section>
        )}

        {p.slug === 'modest-luxe' && <section aria-labelledby="social-h"><h2 id="social-h" className="h2 mb-2">Social content preview</h2><p className="mb-8 text-body">A concept Instagram feed for this fictional brand.</p><InstagramFeed3x3 /></section>}
        {p.slug === 'horizon-travel' && <section aria-labelledby="social-h"><h2 id="social-h" className="h2 mb-2">Social campaign preview</h2><p className="mb-8 text-body">Concept Facebook graphics for this fictional brand.</p><FacebookCampaign /></section>}

        {social && p.gallery && (
          <section aria-labelledby="videos-h">
            <h2 id="videos-h" className="h2 mb-8">The published videos</h2>
            <ul className="grid gap-5 sm:grid-cols-3">{p.gallery.map((g) => <li key={g.src} className="relative aspect-[9/16] overflow-hidden rounded-3xl bg-ink"><Image src={g.src} alt={g.alt} fill sizes="(min-width: 640px) 33vw, 92vw" className="object-cover" /></li>)}</ul>
          </section>
        )}

        {!social && !concept && p.gallery && (
          <section aria-labelledby="more-h">
            <h2 id="more-h" className="h2 mb-8">Inside the website</h2>
            <ul className="grid gap-6">{p.gallery.map((g) => <li key={g.src} className="overflow-hidden rounded-2xl border border-line bg-white shadow-xl"><Image src={g.src} alt={g.alt} width={1440} height={900} sizes="(min-width: 1280px) 1216px, 92vw" className="h-auto w-full" /></li>)}</ul>
          </section>
        )}

        <section aria-labelledby="results-h">
          <h2 id="results-h" className="h2 mb-5">{p.results ? 'Outcome: verified results' : 'Outcome'}</h2>
          {!p.results && <p className="lead max-w-3xl">{outcome}</p>}
          {p.results && (
            <div className="space-y-8">
              {p.results.map((r) => (
                <div key={r.name}>
                  <h3 className="font-bold">{r.name}{r.note && <span className="ml-2 text-sm font-normal text-body">{r.note}</span>}</h3>
                  <dl className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-5">{r.metrics.map((m) => <div key={m.label} className="rounded-2xl border border-line bg-white p-4"><dt className="text-xs tracking-widest text-body uppercase">{m.label}</dt><dd className="gradient-text mt-1 font-display text-3xl font-bold">{m.value}</dd></div>)}</dl>
                </div>
              ))}
              {p.resultsNote && <p className="text-sm text-body">{p.resultsNote}</p>}
            </div>
          )}
        </section>

        <nav aria-label="More projects" className="border-t border-line pt-10">
          <h2 className="h3 mb-5">More projects</h2>
          <ul className="grid gap-6 md:grid-cols-2">{others.map((o) => <li key={o.slug}><ProjectCard p={o} large /></li>)}</ul>
        </nav>
      </div>
      <CtaBand title="Have a Project in Mind?" text={`Tell me what you liked about ${p.title} and what your business needs.`} cta="Start a Project Like This" href={start} />
    </PageShell>
  )
}
