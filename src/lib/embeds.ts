import { allProjects } from '@/data/projects'
import { SITE_URL } from '@/lib/seo'

// The sites name `SITE_URL` alone, so a browser would refuse them on a preview link or on localhost. Show their screenshots there.
const offSite = process.env.VERCEL_ENV === 'preview' || process.env.NODE_ENV === 'development'

/**
 * Which project websites may be shown in a frame on /portfolio, read from each site's own security headers
 * and refreshed hourly. A browser never tells a page that a frame was refused, so this has to be known in advance.
 * To let a site open in the portfolio, send `Content-Security-Policy: frame-ancestors 'self' https://www.hkcreativeweb.com`
 * from it and remove its X-Frame-Options header. No change is needed here.
 */
async function allowsFraming(url: string) {
  try {
    const res = await fetch(url, { next: { revalidate: 3600 }, signal: AbortSignal.timeout(8000) })
    if (!res.ok) return false
    const ancestors = res.headers.get('content-security-policy')?.match(/frame-ancestors([^;,]*)/i)?.[1].trim().split(/\s+/)
    // Browsers ignore X-Frame-Options when frame-ancestors is present
    if (ancestors) return ancestors.some((a) => a === '*' || a === 'https:' || (a === SITE_URL && !offSite))
    return !res.headers.has('x-frame-options')
  } catch {
    return false
  }
}

export async function embeddableProjects(): Promise<string[]> {
  const sites = allProjects.filter((p) => p.url)
  const allowed = await Promise.all(sites.map((p) => allowsFraming(p.url!)))
  return sites.filter((_, i) => allowed[i]).map((p) => p.slug)
}
