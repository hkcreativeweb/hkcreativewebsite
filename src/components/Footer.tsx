import Link from 'next/link'
import { email, hours, location, phone } from '@/data/contact'
import { instagram } from '@/data/instagram'
import { socials } from '@/data/founder'

const columns = [
  { title: 'Services', links: [['Web development', '/services'], ['Social media marketing', '/social-media'], ['Packages and pricing', '/pricing']] },
  { title: 'Company', links: [['My work', '/portfolio'], ['About', '/about'], ['Contact', '/contact'], ['Privacy Policy', '/privacy'], ['Cookie Policy', '/cookies']] },
]

const linkClass = 'inline-block py-1.5 text-sm text-white/80 underline-offset-4 hover:text-white hover:underline'

export function Footer() {
  return (
    <footer className="on-dark">
      <div className="wrap grid gap-10 pt-16 pb-8 md:grid-cols-12">
        <div className="md:col-span-4">
          <p className="font-display text-2xl font-bold">HKCreative</p>
          <p className="mt-1 text-sm font-semibold tracking-[0.2em] text-violet-light uppercase">Design · Build · Grow</p>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/75">Websites, online shops, branding and social media for individuals, creators and organisations, run from Surrey by the person doing the work.</p>
        </div>
        {columns.map((c) => (
          <nav key={c.title} aria-label={c.title} className="md:col-span-2">
            <p className="mb-2 text-xs font-bold tracking-[0.2em] text-white/60 uppercase">{c.title}</p>
            <ul>{c.links.map(([label, href]) => <li key={href}><Link href={href} className={linkClass}>{label}</Link></li>)}</ul>
          </nav>
        ))}
        <div className="md:col-span-4">
          <p className="mb-2 text-xs font-bold tracking-[0.2em] text-white/60 uppercase">Get in touch</p>
          <ul>
            <li><a href={`mailto:${email}`} className={linkClass}>{email}</a></li>
            <li><a href={phone.href} className={linkClass}>{phone.display}</a></li>
            <li><a href={`https://wa.me/${phone.whatsapp}`} target="_blank" rel="noopener noreferrer" className={linkClass}>WhatsApp<span className="sr-only"> (opens in a new tab)</span></a></li>
            <li><a href={instagram.profileUrl} target="_blank" rel="noopener noreferrer" className={linkClass}>Instagram @{instagram.handle}<span className="sr-only"> (opens in a new tab)</span></a></li>
            {socials.filter((s) => s.label === 'TikTok').map((s) => <li key={s.label}><a href={s.url} target="_blank" rel="noopener noreferrer" className={linkClass}>TikTok<span className="sr-only"> (opens in a new tab)</span></a></li>)}
          </ul>
          <p className="mt-3 text-sm text-white/65">{location}<br />{hours}</p>
        </div>
      </div>
      <div className="wrap border-t border-white/15 pt-6 pb-24 sm:pb-6 text-xs text-white/65">© {new Date().getFullYear()} HKCreative. All rights reserved.</div>
    </footer>
  )
}
