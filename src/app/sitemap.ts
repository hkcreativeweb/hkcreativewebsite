import { readdirSync, existsSync } from 'node:fs'
import { join } from 'node:path'
import type { MetadataRoute } from 'next'
import { allProjects } from '@/data/projects'
import { SITE_URL } from '@/lib/seo'

// Change a date when that page's content changes. A page without one is listed without a date.
const updated: Record<string, string> = {
  '/': '2026-12-29',
  '/about': '2026-12-25',
  '/contact': '2026-12-25',
  '/portfolio': '2026-12-25',
  '/pricing': '2026-12-25',
  '/privacy': '2026-12-25',
  '/services': '2026-12-25',
  '/social-media': '2026-12-25',
  '/work': '2026-12-25', // every case study
  '/work/aeronexa': '2026-12-28',
  '/work/great-british-rail': '2026-12-30',
  '/work/sky-empire': '2026-12-30',
}

// Every folder in src/app with its own page.tsx is listed, so new pages appear without editing this file.
// To keep a page out of search, add its path here and give it `robots: { index: false }`.
const hidden: string[] = []

export default function sitemap(): MetadataRoute.Sitemap {
  const app = join(process.cwd(), 'src', 'app')
  const pages = readdirSync(app, { withFileTypes: true })
    .filter((d) => d.isDirectory() && existsSync(join(app, d.name, 'page.tsx')))
    .map((d) => `/${d.name}`)
  const entry = (path: string, date = updated[path]) => ({
    url: path === '/' ? SITE_URL : `${SITE_URL}${path}`,
    ...(date && { lastModified: date }),
  })
  return [
    ...['/', ...pages].filter((p) => !hidden.includes(p)).map((p) => entry(p)),
    ...allProjects.map((p) => entry(`/work/${p.slug}`, updated[`/work/${p.slug}`] ?? updated['/work'])),
  ]
}
