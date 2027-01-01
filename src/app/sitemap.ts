import { readdirSync, existsSync } from 'node:fs'
import { join } from 'node:path'
import type { MetadataRoute } from 'next'
import { allProjects } from '@/data/projects'
import { SITE_URL } from '@/lib/seo'

// Change a date when that page's content changes. A page without one is listed without a date.
const updated: Record<string, string> = {
  '/': '2027-01-01',
  '/about': '2027-01-01',
  '/contact': '2027-01-01',
  '/cookies': '2027-01-01',
  '/portfolio': '2027-01-01',
  '/pricing': '2027-01-01',
  '/privacy': '2027-01-01',
  '/services': '2027-01-01',
  '/social-media': '2027-01-01',
  '/work': '2027-01-01', // every case study
  '/work/custom-wala': '2027-01-01',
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
