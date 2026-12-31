import type { Metadata } from 'next'
import { Red_Hat_Display } from 'next/font/google'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import '@/app/portfolio/showroom.css'
import '@/components/hq/hq.css'
import { PageShell } from '@/components/PageShell'
import { RobotHero } from '@/components/RobotHero'
import { FaqList, SectionHeading } from '@/components/blocks'
import { PlatformPreview } from '@/components/PlatformPreview'
import { Tabs } from '@/components/Tabs'
import { ContactForm } from '@/components/ContactForm'
import { InstagramFeed } from '@/components/InstagramFeed'
import { Headquarters, OpenProject, ServiceList } from '@/components/hq/Headquarters'
import { Status } from '@/components/showroom/Display'
import { ViewerProvider } from '@/components/showroom/Viewer'
import { costFaq, monthlyFaq, techFaq, timeFaq } from '@/data/faqs'
import { hallProjects, hqServices } from '@/data/headquarters'
import { processSteps } from '@/data/services'
import { showProjects } from '@/data/showroom'
import { testimonials } from '@/data/testimonials'
import { tiktokCampaign } from '@/data/projects'
import { phone } from '@/data/contact'
import { embeddableProjects } from '@/lib/embeds'
import { pageMetadata } from '@/lib/seo'

const heading = Red_Hat_Display({ variable: '--font-heading', subsets: ['latin'], display: 'swap' })

export const metadata: Metadata = pageMetadata({
  title: 'Web Design, Shopify, WordPress & Social Media | HKCreative',
  description: 'Web design, Shopify and WordPress websites, branding and social media marketing for small businesses. Founder-led in Surrey, working across the UK.',
  path: '/',
})

const worries = [
  ['“I don’t know where to start.”', 'Tell me what your business does. I’ll suggest one sensible first step.'],
  ['“The jargon loses me.”', 'I talk like a person. Ask anything.'],
  ['“I haven’t got time for this.”', 'I do the planning and the making. You check it and say yes or no.'],
]

export default async function Home() {
  const embeds = await embeddableProjects()
  const list = hallProjects.map((p) => p.slug)
  return (
    <PageShell className={`hq ${heading.variable} flex flex-1 flex-col`}>
      <ViewerProvider projects={showProjects} embeds={embeds}>
        <Headquarters projects={hallProjects} services={hqServices}>
          <section data-stop="hero" className="hq-hero">
            <div className="wrap hq-hero-grid">
              <div>
              <h1 className="hq-title"><span><span>WE BUILD </span></span><span><span>THE DIGITAL </span></span><span><span>FUTURE.</span></span></h1>
              <p className="mt-6 max-w-md text-lg leading-relaxed text-[#dedbea] sm:text-xl">Creative technology. Intelligent websites. Extraordinary digital experiences.</p>
              <div className="mt-8 flex flex-col gap-3 min-[420px]:flex-row">
                <a href="#work" className="btn btn-primary">EXPLORE OUR WORK</a>
                <Link href="/contact" className="btn btn-secondary">START A PROJECT</Link>
              </div>
              </div>
              <div data-stop="door" className="hq-robot"><RobotHero /></div>
            </div>
          </section>

          <section id="work" aria-labelledby="work-h">
            <div data-stop="work" className="wrap flex min-h-[80svh] flex-col items-center justify-center text-center">
              <h2 id="work-h" className="h1 hq-set max-w-3xl lg:!text-7xl">Come in and look around.</h2>
              <p className="lead mt-5 max-w-xl !text-[#dedbea]">Eight projects hang in this hall. Select a screen to open one, use the live website and see how it was made.</p>
            </div>
            <div>
              {hallProjects.map((p, i) => (
                <article key={p.slug} data-stop={`project-${i}`} className="hq-bay" aria-labelledby={`p-${p.slug}`}>
                  <div className="wrap">
                    <div className="hq-shot lg:hidden"><Image src={p.image} alt={`${p.title} on a desktop screen`} fill sizes="92vw" className="object-cover object-top" /></div>
                    <div className="hq-caption" data-solid>
                      <p className="text-sm text-body"><Status kind={p.kind} /></p>
                      <h3 id={`p-${p.slug}`} className="mt-2 font-display text-3xl font-bold tracking-tight">{p.name}</h3>
                      <p className="mt-3 leading-relaxed text-body">{p.description}</p>
                      <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
                        <OpenProject slug={p.slug} name={p.name} list={list} />
                        <Link href={`/work/${p.slug}#story`} className="text-link py-2 text-sm">{p.action}</Link>
                      </div>
                    </div>
                    <div className="hq-shot max-lg:hidden"><Image src={p.image} alt={`${p.title} on a desktop screen`} fill sizes="700px" className="object-cover object-top" /></div>
                  </div>
                </article>
              ))}
            </div>
            <p className="wrap py-20 text-center"><Link href="/portfolio" className="btn btn-secondary">See all {showProjects.length} projects <ArrowRight size={16} aria-hidden="true" /></Link></p>
          </section>

          <section id="services" data-stop="services" className="hq-ring" aria-labelledby="services-h">
            <div className="hq-ring-hold">
              <div className="wrap">
                <div className="lg:max-w-[27rem]">
                  <h2 id="services-h" className="h2">What I can build for you</h2>
                  <ServiceList />
                </div>
              </div>
            </div>
          </section>

          <section data-stop="rise" className="section" aria-labelledby="social-h">
            <div className="wrap"><div className="hq-floor">
              <SectionHeading id="social-h" eyebrow="Social media marketing" title="Build a Social Presence People Remember.">I agree a strategy with you, make the content, schedule it, answer your community and report back on what worked.</SectionHeading>
          <PlatformPreview />
          <h3 className="h3 mt-16">Short videos I’ve published</h3>
          <p className="mt-1 text-body">Real TikToks for local food businesses, March 2025.</p>
          <ul className="mt-6 grid max-w-2xl grid-cols-3 gap-3 sm:gap-5">
            {tiktokCampaign.gallery!.map((v, i) => (
              <li key={v.src}>
                <div className="relative aspect-[9/16] overflow-hidden rounded-lg"><Image src={v.src} alt={v.alt} fill sizes="(min-width: 768px) 220px, 30vw" className="object-cover" /></div>
                <p className="mt-2 text-sm font-semibold">{tiktokCampaign.results![i].name}</p>
              </li>
            ))}
          </ul>
          <div className="mt-10 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
            <Link href="/contact?service=social" className="btn btn-primary">Discuss Your Social Media <ArrowRight size={16} aria-hidden="true" /></Link>
            <Link href="/portfolio#social" className="text-link text-sm">See more content and concepts</Link>
          </div>
            </div></div>
          </section>

          <section className="section" aria-labelledby="partner-h">
            <div className="wrap grid gap-12 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <h2 id="partner-h" className="h1 hq-set">Your Creative Partner.</h2>
                <p className="mt-6 max-w-lg text-xl leading-relaxed text-white/85">You know your business better than anyone. I ask about it, listen, then make the website and content that show it off. You see the work as it goes and nothing is published without your yes.</p>
                <p className="mt-8 text-lg">I’m Hamza Khalid, the founder. You’ll deal with me directly.</p>
                <p className="mt-3"><Link href="/about" className="text-link">Read why I started HKCreative</Link></p>
              </div>
              <dl className="hq-floor !py-2 lg:col-span-5 lg:col-start-8">
                {worries.map(([q, a]) => <div key={q} className="border-b border-line py-6 last:border-0"><dt className="font-display text-xl font-bold">{q}</dt><dd className="mt-2 text-body">{a}</dd></div>)}
              </dl>
            </div>
          </section>

          <section id="process" data-stop="climb" className="section" aria-labelledby="process-h">
            <div className="wrap"><div className="hq-floor">
              <h2 id="process-h" className="h2 mb-8">How a project goes</h2>
          <Tabs label="Project steps" tabs={processSteps.map((s, i) => ({
            name: `0${i + 1} ${s.title}`,
            panel: (
              <div className="grid gap-8 lg:grid-cols-12">
                <p className="h2 lg:col-span-6">{s.text}</p>
                <dl className="grid gap-6 sm:grid-cols-2 lg:col-span-6">
                  <div><dt className="text-xs font-bold tracking-[0.18em] text-violet uppercase">What I do</dt><dd className="mt-2">{s.we}</dd></div>
                  <div><dt className="text-xs font-bold tracking-[0.18em] text-violet uppercase">Your part</dt><dd className="mt-2">{s.you}</dd></div>
                </dl>
              </div>
            ),
          }))} />
            </div></div>
          </section>

      {testimonials.length > 0 && (
        <section className="section" aria-labelledby="quotes-h">
          <div className="wrap">
            <SectionHeading id="quotes-h" eyebrow="Testimonials" title="What clients say" />
            <ul className="grid gap-5 md:grid-cols-3">{testimonials.map((t) => <li key={t.name} className="card"><blockquote>“{t.quote}”</blockquote><p className="mt-4 text-sm font-semibold">{t.name}, {t.business}</p></li>)}</ul>
          </div>
        </section>
      )}

          <div className="wrap"><div className="hq-floor !p-0"><FaqList faqs={[costFaq, timeFaq, monthlyFaq, techFaq]} /></div></div>

          {/* id keeps older /#contact links working */}
          <section id="contact" data-stop="contact" className="section" aria-labelledby="enquire-h">
            <div className="wrap grid gap-10 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <h2 id="enquire-h" className="h1 hq-set">Ready to start? Send me a few lines.</h2>
                <p className="mt-5 text-lg text-[#dedbea]">No jargon needed. I’ll reply by email and arrange a free consultation.</p>
                <p className="mt-5">Rather chat? <a href={`https://wa.me/${phone.whatsapp}`} target="_blank" rel="noopener noreferrer" className="text-link">Message me on WhatsApp<span className="sr-only"> (opens in a new tab)</span></a></p>
              </div>
              <div className="lg:col-span-7"><ContactForm compact /></div>
            </div>
          </section>
          <InstagramFeed />
        </Headquarters>
      </ViewerProvider>
    </PageShell>
  )
}
