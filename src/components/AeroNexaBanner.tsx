import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { aeroNexa } from '@/data/projects'

/** Wide cinematic feature for the flagship concept. */
export function AeroNexaBanner() {
  const { url } = aeroNexa
  return (
    <section aria-labelledby="aeronexa-h" className="on-dark relative isolate overflow-hidden bg-[#10141b]">
      <Image src="/images/portfolio/aeronexa-glass-terminal-1440.webp" alt="Concept render: a blended-wing aircraft charging outside a glass airport terminal at dusk" fill sizes="100vw" className="-z-10 object-cover object-center" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#0b0e13] via-[#0b0e13]/80 to-transparent" />
      <div className="wrap py-20 lg:py-32">
        <div className="max-w-xl">
          <p className="text-xs font-bold tracking-[0.2em] text-[#8fb6f5] uppercase">AeroNexa · A HKcreative aviation concept</p>
          <h2 id="aeronexa-h" className="h1 mt-4">Explore the Future of Aviation.</h2>
          <p className="mt-5 text-lg leading-relaxed text-white/85">An immersive aviation concept combining interactive 3D environments, future aircraft and sustainable airport design.</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            {url
              ? <a href={url} target="_blank" rel="noopener noreferrer" className="btn btn-light">Explore AeroNexa <ArrowUpRight size={16} aria-hidden="true" /><span className="sr-only"> (opens in a new tab)</span></a>
              : <Link href="/work/aeronexa#explore-3d" className="btn btn-light">Explore AeroNexa <ArrowRight size={16} aria-hidden="true" /></Link>}
            <Link href="/work/aeronexa" className="btn btn-ghost">View Case Study</Link>
          </div>
        </div>
      </div>
    </section>
  )
}
