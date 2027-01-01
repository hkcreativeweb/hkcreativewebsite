'use client'

import { useEffect, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Menu, X } from 'lucide-react'

const links = [
  { label: 'Home', href: '/' },
  { label: 'Services', href: '/services' },
  { label: 'Portfolio', href: '/portfolio' },
  { label: 'Pricing', href: '/pricing' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
]

export function Navbar() {
  const pathname = usePathname()
  // Remember which page the menu was opened on, so navigating closes it
  const [openOn, setOpenOn] = useState<string | null>(null)
  const open = openOn === pathname

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpenOn(null)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const current = (href: string) => (pathname === href || (href === '/portfolio' && pathname.startsWith('/work/')) ? 'page' : undefined)

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-cream/90 backdrop-blur-md">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-10 focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-white">
        Skip to content
      </a>
      <nav aria-label="Main" className="wrap flex h-18 items-center justify-between gap-4">
        {/* A plain link, so the logo loads the homepage afresh, even when already on it */}
        {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- a full load is wanted here */}
        <a href="/" className="flex shrink-0 items-center gap-2.5" aria-label="HKCreative, home">
          <Image src="/images/logo-icon.png" alt="" width={105} height={36} priority className="h-8 w-auto max-[359px]:hidden" />
          <span className="font-display text-lg font-bold tracking-tight">HK<span className="text-violet">Creative</span></span>
        </a>

        <ul className="hidden items-center gap-5 lg:flex xl:gap-7">
          {links.map((l) => (
            <li key={l.href}>
              <Link href={l.href} aria-current={current(l.href)} className="py-2 text-sm font-medium text-body transition-colors hover:text-ink aria-[current=page]:font-semibold aria-[current=page]:text-violet">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2">
          <Link href="/contact" className="btn btn-primary !px-4 sm:!px-5">
            <span className="sm:hidden lg:inline xl:hidden">Book<span className="sr-only"> a Free Consultation</span></span>
            <span className="hidden sm:inline lg:hidden xl:inline">Book a Free Consultation</span>
          </Link>
          <button type="button" className="grid size-12 place-items-center rounded-full border border-line bg-white lg:hidden" aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpenOn(open ? null : pathname)}>
            {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
      </nav>

      {open && (
        <div id="mobile-menu" className="max-h-[calc(100dvh-4.5rem)] overflow-y-auto border-t border-line bg-cream lg:hidden">
          <ul className="wrap py-3">
            {links.map((l) => (
              <li key={l.href}>
                <Link href={l.href} aria-current={current(l.href)} onClick={() => setOpenOn(null)} className="block border-b border-line py-3.5 text-base font-medium aria-[current=page]:text-violet">
                  {l.label}
                </Link>
              </li>
            ))}
            <li className="pt-5 pb-3">
              <Link href="/contact" onClick={() => setOpenOn(null)} className="btn btn-primary w-full">Book a Free Consultation</Link>
            </li>
          </ul>
        </div>
      )}
    </header>
  )
}
