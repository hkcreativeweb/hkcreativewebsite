import Link from 'next/link'
import { ArrowRight, Check, Globe, Palette, Share2, ShoppingBag } from 'lucide-react'
import { mainServices } from '@/data/services'

const icons = { website: Globe, ecommerce: ShoppingBag, branding: Palette, social: Share2 }

/** The four main services side by side, in the same order of facts so they are easy to compare. */
export function ServiceCompare() {
  return (
    <ul className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
      {mainServices.map((s) => {
        const Icon = icons[s.id]
        return (
          <li key={s.id} className="card card-hover flex flex-col !p-6">
            <span className="grid size-11 place-items-center rounded-xl bg-lilac text-violet"><Icon size={20} aria-hidden="true" /></span>
            <h3 className="h3 mt-4">{s.name}</h3>
            <p className="mt-2 text-sm leading-relaxed text-body">{s.benefit}</p>
            <ul className="mt-4 flex-1 space-y-2 text-sm">{s.gets.map((g) => <li key={g} className="flex gap-2.5"><Check size={17} className="shrink-0 text-teal-dark" aria-hidden="true" />{g}</li>)}</ul>
            <p className="mt-5 border-t border-line pt-4"><span className="block font-display text-xl font-bold">{s.price}</span><span className="text-sm text-body">{s.priceNote}</span></p>
            <Link href={`/contact?service=${s.id}`} className="btn btn-primary mt-4">Enquire<span className="sr-only"> about {s.name}</span> <ArrowRight size={16} aria-hidden="true" /></Link>
            <Link href={s.href} className="text-link mt-3 self-center py-1 text-sm">{s.link}</Link>
          </li>
        )
      })}
    </ul>
  )
}
