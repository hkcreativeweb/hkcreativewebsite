import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { PageShell } from '@/components/PageShell'
import { FaqList, SectionHeading } from '@/components/blocks'
import { RobotHero } from '@/components/RobotHero'
import { ServiceRows } from '@/components/ServiceRows'
import { FeaturedProjects } from '@/components/FeaturedProjects'
import { PlatformPreview } from '@/components/PlatformPreview'
import { Tabs } from '@/components/Tabs'
import { ContactForm } from '@/components/ContactForm'
import { InstagramFeed } from '@/components/InstagramFeed'
import { costFaq, monthlyFaq, techFaq, timeFaq } from '@/data/faqs'
import { processSteps } from '@/data/services'
import { testimonials } from '@/data/testimonials'
import { tiktokCampaign } from '@/data/projects'
import { phone } from '@/data/contact'
import { pageMetadata } from '@/lib/seo'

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

export default function Home() {
  return (
    <PageShell>
      <section className="overflow-hidden border-b border-line">
        <div className="wrap grid items-center gap-10 py-12 lg:grid-cols-12 lg:py-20">
          <div className="lg:col-span-5">
            <p className="eyebrow">Web, social and branding, from Surrey</p>
            <h1 className="h1 lg:text-[4rem]">Digital Creativity That Moves Your Business Forward.</h1>
            <p className="lead mt-6">HKCreative builds standout websites, distinctive brands and social media campaigns designed to help your business get noticed and grow.</p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link href="/contact" className="btn btn-primary">Book a Free Consultation <ArrowRight size={16} aria-hidden="true" /></Link>
              <Link href="/portfolio" className="btn btn-secondary">Explore My Work</Link>
            </div>
          </div>
          <div className="lg:col-span-7"><RobotHero /></div>
        </div>
      </section>

      <section className="section" aria-labelledby="services-h">
        <div className="wrap">
          <SectionHeading id="services-h" eyebrow="Services" title="Four things, done properly." />
          <ServiceRows />
        </div>
      </section>

      <section className="section bg-white" aria-labelledby="work-h">
        <div className="wrap">
          <SectionHeading id="work-h" eyebrow="Portfolio" title="Featured Projects">A curated selection of our most ambitious websites, immersive experiences and creative digital projects.</SectionHeading>
          <FeaturedProjects />
          <p className="mt-10 text-center"><Link href="/portfolio" className="btn btn-primary">View All Projects <ArrowRight size={16} aria-hidden="true" /></Link></p>
        </div>
      </section>


      <section className="section" aria-labelledby="social-h">
        <div className="wrap">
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
        </div>
      </section>

      <section className="on-dark section" aria-labelledby="partner-h">
        <div className="wrap grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <h2 id="partner-h" className="h1">Your Creative Partner.</h2>
            <p className="mt-6 max-w-lg text-xl leading-relaxed text-white/85">You know your business better than anyone. I ask about it, listen, then make the website and content that show it off. You see the work as it goes and nothing is published without your yes.</p>
            <p className="mt-8 text-lg">I’m Hamza Khalid, the founder. You’ll deal with me directly.</p>
            <p className="mt-3"><Link href="/about" className="font-semibold text-teal-light underline underline-offset-4">Read why I started HKCreative</Link></p>
          </div>
          <dl className="lg:col-span-5 lg:col-start-8">
            {worries.map(([q, a]) => <div key={q} className="border-t border-white/20 py-6"><dt className="font-display text-xl font-bold">{q}</dt><dd className="mt-2 text-white/75">{a}</dd></div>)}
          </dl>
        </div>
      </section>

      <section className="section" aria-labelledby="process-h">
        <div className="wrap">
          <SectionHeading id="process-h" eyebrow="How a project goes" title="Four steps." />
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
        </div>
      </section>

      {testimonials.length > 0 && (
        <section className="section" aria-labelledby="quotes-h">
          <div className="wrap">
            <SectionHeading id="quotes-h" eyebrow="Testimonials" title="What clients say" />
            <ul className="grid gap-5 md:grid-cols-3">{testimonials.map((t) => <li key={t.name} className="card"><blockquote>“{t.quote}”</blockquote><p className="mt-4 text-sm font-semibold">{t.name}, {t.business}</p></li>)}</ul>
          </div>
        </section>
      )}

      <FaqList faqs={[costFaq, timeFaq, monthlyFaq, techFaq]} />

      {/* id keeps older /#contact links working */}
      <section id="contact" className="section border-t border-line bg-white" aria-labelledby="enquire-h">
        <div className="wrap grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 id="enquire-h" className="h2">Ready to start? Send me a few lines.</h2>
            <p className="lead mt-4">No jargon needed. I’ll reply by email and arrange a free consultation.</p>
            <p className="mt-6">Rather chat? <a href={`https://wa.me/${phone.whatsapp}`} target="_blank" rel="noopener noreferrer" className="text-link">Message me on WhatsApp<span className="sr-only"> (opens in a new tab)</span></a></p>
          </div>
          <div className="lg:col-span-7"><ContactForm compact /></div>
        </div>
      </section>
      <InstagramFeed />
    </PageShell>
  )
}
