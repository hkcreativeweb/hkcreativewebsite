import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowDown } from 'lucide-react'
import './showroom.css'
import { PageShell } from '@/components/PageShell'
import { SectionHeading } from '@/components/blocks'
import { SocialShowcase } from '@/components/SocialShowcase'
import { Collection } from '@/components/showroom/Collection'
import { HeroStage } from '@/components/showroom/HeroStage'
import { Screening } from '@/components/showroom/Screening'
import { Showcase } from '@/components/showroom/Showcase'
import { ViewerProvider } from '@/components/showroom/Viewer'
import { WhatsAppIcon } from '@/components/WhatsAppIcon'
import { phone } from '@/data/contact'
import { filters, heroProjects, showProjects } from '@/data/showroom'
import { embeddableProjects } from '@/lib/embeds'
import { pageMetadata } from '@/lib/seo'

export const metadata: Metadata = pageMetadata({
  title: 'Web Design, E-commerce & Social Media Portfolio | HKCreative',
  description: 'Websites, online shops, branding and social content by HKCreative. Client work, personal projects, demos and concepts are clearly labelled.',
  path: '/portfolio',
})

export default async function PortfolioPage() {
  const embeds = await embeddableProjects()
  return (
    <PageShell crumbs={[{ name: 'Work', path: '/portfolio' }]}>
      <ViewerProvider projects={showProjects} embeds={embeds}>
        <div className="hall">
          <header className="lobby">
            <div className="wrap relative z-10">
              <h1 className="lobby-title">Ideas brought to life.</h1>
              <div className="mt-5 flex flex-col gap-6 lg:mt-6 lg:flex-row lg:items-center lg:justify-between">
                <p className="max-w-xl leading-relaxed text-white/80 sm:text-lg">Explore websites, digital experiences, online shops and creative projects designed and developed by HKCreative. Client work comes first, and there are ideas here for people and organisations of all kinds.</p>
                <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
                  <a href="#projects" className="btn btn-champagne">Explore My Work <ArrowDown size={16} aria-hidden="true" /></a>
                  <Link href="/contact" className="btn btn-ghost">Book a Free Consultation</Link>
                </div>
              </div>
            </div>
            <HeroStage projects={heroProjects} />
            <p className="relative z-10 mt-3 text-center text-sm text-(--fog)">{showProjects.length} projects to explore</p>
          </header>

          <section aria-labelledby="featured-h" className="pt-20 lg:pt-28">
            <div className="wrap">
              <h2 id="featured-h" className="h2">Six projects up close</h2>
            </div>
            <Showcase />
          </section>

          <section id="projects" aria-labelledby="projects-h" className="-scroll-mt-2 pt-24 pb-24 lg:-scroll-mt-10 lg:pt-32">
            <div className="wrap pb-8">
              <h2 id="projects-h" className="h2">Every project</h2>
              <p className="mt-3 max-w-xl text-lg text-(--fog)">Choose any screen to open it here. Each one says whether it’s client work, a personal project, a demo, a concept or social content.</p>
            </div>
            <Collection projects={showProjects} filters={filters} />
            <p className="wrap mt-12 text-center"><Link href="/contact" className="btn btn-champagne">Book a Free Consultation</Link></p>
          </section>

          <section id="social" aria-labelledby="social-h" className="screening-room">
            <div className="wrap">
              <h2 id="social-h" className="h2">Short videos for local food businesses</h2>
              <p className="mt-3 mb-12 max-w-xl text-lg text-(--fog)">TikToks published in March 2025, with their recorded figures.</p>
              <Screening />
            </div>
          </section>
        </div>

        <section aria-labelledby="concepts-h" className="section bg-cream">
          <div className="wrap">
            <SectionHeading id="concepts-h" eyebrow="Concepts and templates" title="Ideas for your feed">Sample posts for fictional brands, and my own templates. None of these are published client work. Choose a platform.</SectionHeading>
            <SocialShowcase />
            <p className="mt-10 text-center"><Link href="/contact?service=social" className="btn btn-primary">Talk about social media</Link></p>
          </div>
        </section>

        <section aria-labelledby="closing-h" className="hall closing">
          <div className="closing-screen">
            <h2 id="closing-h" className="h1">Have an idea worth building?</h2>
            <p className="mt-5 text-lg text-white/80 lg:text-xl">Let’s turn it into something people can actually use.</p>
            <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row sm:flex-wrap">
              <Link href="/contact" className="btn btn-champagne">Book a Free Consultation</Link>
              <Link href="/contact?service=unsure" className="btn btn-ghost">Send an Enquiry</Link>
              <a href={`https://wa.me/${phone.whatsapp}`} target="_blank" rel="noopener noreferrer" className="btn btn-ghost"><WhatsAppIcon size={18} /> Message me on WhatsApp<span className="sr-only"> (opens in a new tab)</span></a>
            </div>
          </div>
        </section>
      </ViewerProvider>
    </PageShell>
  )
}
