import type { Metadata } from 'next'
import Link from 'next/link'
import { PageShell } from '@/components/PageShell'

export const metadata: Metadata = { title: 'Page not found | HKCreative', robots: { index: false } }

export default function NotFound() {
  return (
    <PageShell>
      <div className="wrap py-28">
        <p className="eyebrow">404</p>
        <h1 className="h1">Looks like this page took a wrong turn.</h1>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row"><Link href="/" className="btn btn-primary">Back to the home page</Link><Link href="/portfolio" className="btn btn-secondary">See my work</Link></div>
      </div>
    </PageShell>
  )
}
