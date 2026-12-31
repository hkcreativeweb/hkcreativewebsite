import type { ReactNode } from 'react'
import { Navbar } from '@/components/Navbar'
import { Footer } from '@/components/Footer'
import { WhatsAppButton } from '@/components/WhatsAppButton'
import { JsonLd } from '@/components/JsonLd'
import { breadcrumbJsonLd } from '@/lib/seo'

/** `className` puts the whole page in a wrapper, for a page with its own colours */
export function PageShell({ children, crumbs, className }: { children: ReactNode; crumbs?: { name: string; path: string }[]; className?: string }) {
  const page = (
    <>
      {crumbs && <JsonLd data={breadcrumbJsonLd([{ name: 'Home', path: '/' }, ...crumbs])} />}
      <Navbar />
      <main id="main" tabIndex={-1} className="flex-1 outline-none">{children}</main>
      <Footer />
      <WhatsAppButton />
    </>
  )
  return className ? <div className={className}>{page}</div> : page
}
