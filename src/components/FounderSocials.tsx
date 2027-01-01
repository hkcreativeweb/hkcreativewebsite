import { ArrowUpRight } from 'lucide-react'
import { socials } from '@/data/founder'

export function FounderSocials({ className = 'text-link' }: { className?: string }) {
  return (
    <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
      {socials.map((s) => (
        <li key={s.label}>
          <a href={s.url} target="_blank" rel="noopener noreferrer" className={`inline-flex min-h-11 items-center gap-1 ${className}`}>{s.label} <ArrowUpRight size={15} aria-hidden="true" /><span className="sr-only"> (opens in a new tab)</span></a>
        </li>
      ))}
    </ul>
  )
}
