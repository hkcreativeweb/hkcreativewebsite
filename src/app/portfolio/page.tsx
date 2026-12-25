import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { PageShell } from '@/components/PageShell'
import { CtaBand, SectionHeading } from '@/components/blocks'
import { PortfolioGrid } from '@/components/PortfolioGrid'
import { SocialShowcase } from '@/components/SocialShowcase'
import { DesktopFrame, DesktopScreen, MobileScreen, PhoneFrame } from '@/components/Mockups'
import { getProject } from '@/data/projects'
import { pageMetadata } from '@/lib/seo'

export const metadata: Metadata = pageMetadata({
  title: 'Web Design, E-commerce & Social Media Portfolio | HKCreative',
  description: 'Websites, online shops, landing pages, branding and social media content by HKCreative, with demo builds and concepts clearly labelled.',
  path: '/portfolio',
})

export default function PortfolioPage() {
  const [a, b] = [getProject('sultan-and-grove')!, getProject('rizqshop')!]
  return (
    <PageShell crumbs={[{ name: 'Work', path: '/portfolio' }]}>
      <header className="on-dark overflow-hidden">
        <div className="wrap grid items-center gap-12 py-16 lg:grid-cols-2 lg:py-24">
          <div>
            <p className="mb-4 text-xs font-bold tracking-[0.2em] text-violet-light uppercase">Portfolio</p>
            <h1 className="h1 lg:text-7xl">Creative Work. <span className="text-teal-light">Real Business Impact.</span></h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/80">Websites, online shops, brand work and social videos. Each one is marked as live, a demo or a concept, so you know what you’re looking at.</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/contact" className="btn btn-light">Book a Free Consultation <ArrowRight size={16} aria-hidden="true" /></Link>
              <a href="#projects" className="btn btn-ghost">Explore the projects</a>
            </div>
          </div>
          <div className="relative pb-8 pr-[10%]">
            <DesktopFrame className="-rotate-2"><DesktopScreen p={a} sizes="(min-width: 1024px) 560px, 90vw" priority /></DesktopFrame>
            <PhoneFrame className="absolute right-0 bottom-0 w-[26%] rotate-3"><MobileScreen p={b} /></PhoneFrame>
          </div>
        </div>
      </header>

      <section id="projects" aria-label="Projects" className="wrap section"><PortfolioGrid /></section>

      <section id="social" className="section bg-lilac/60" aria-labelledby="social-h">
        <div className="wrap">
          <SectionHeading id="social-h" eyebrow="Social media showcase" title="Content that looks like one brand">Published videos, plus clearly marked concepts and templates. Choose a platform.</SectionHeading>
          <SocialShowcase />
          <p className="mt-10 text-center"><Link href="/contact?service=social" className="btn btn-primary">Book a Free Consultation <ArrowRight size={16} aria-hidden="true" /></Link></p>
        </div>
      </section>
      <div className="pt-20"><CtaBand title="Have a Project in Mind?" text="Tell me what you are planning. I will reply with sensible next steps and a clear quote." cta="Send an Enquiry" /></div>
    </PageShell>
  )
}
