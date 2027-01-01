import type { Metadata } from 'next'
import Link from 'next/link'
import { Eye, HeartHandshake, MessagesSquare, Target } from 'lucide-react'
import { PageShell } from '@/components/PageShell'
import { CtaBand, FaqList, PageHero, SectionHeading, Steps } from '@/components/blocks'
import { PlatformPreview } from '@/components/PlatformPreview'
import { ContentCalendar } from '@/components/SocialSamples'
import { JsonLd } from '@/components/JsonLd'
import { growSteps, socialServices } from '@/data/services'
import { socialFaqs } from '@/data/faqs'
import { monthlyPlans } from '@/data/packages'
import { BUSINESS_ID, SITE_URL, pageMetadata } from '@/lib/seo'

export const metadata: Metadata = pageMetadata({
  title: 'Social Media Marketing & Management in Surrey | HKCreative',
  description: 'Social media management and content creation: strategy, reels, Instagram, Facebook, TikTok, LinkedIn, paid adverts and reporting for creators, brands, charities and businesses.',
  path: '/social-media',
})

const outcomes = [
  { icon: Eye, title: 'Brand awareness', text: 'People need to see you more than once before they remember you. A steady rhythm keeps you in view.' },
  { icon: HeartHandshake, title: 'Trust', text: 'Showing your work, your people and honest answers helps strangers feel they know you.' },
  { icon: MessagesSquare, title: 'Engagement', text: 'Content worth replying to starts conversations, and conversations are where interest grows.' },
  { icon: Target, title: 'Action', text: 'Clear calls to action invite the right people to follow, message, support or visit your website.' },
]

/* One element, so the button's flex gap doesn't split the words. Phones under 400px drop "Social Media". */
const consultation = <span>Book a <span className="max-[399px]:hidden">Social Media </span>Consultation</span>

export default function SocialMediaPage() {
  return (
    <PageShell crumbs={[{ name: 'Social media marketing', path: '/social-media' }]}>
      <JsonLd data={{ '@context': 'https://schema.org', '@type': 'Service', name: 'Social media marketing', serviceType: 'Social Media Marketing', url: `${SITE_URL}/social-media`, provider: { '@id': BUSINESS_ID }, areaServed: ['United Kingdom', 'Worldwide'] }} />
      <PageHero eyebrow="Social media marketing" title="Social media that gets done, every week." intro="I plan it, film it, write it and schedule it, so you’re not thinking about captions at ten at night." cta={consultation} href="/contact?service=social" secondary={{ label: 'Preview the content', href: '#preview' }} />

      <section className="section" aria-labelledby="why-h">
        <div className="wrap">
          <SectionHeading id="why-h" eyebrow="Why consistency matters" title="One good post is luck. A consistent presence is marketing." />
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {outcomes.map(({ icon: Icon, title, text }) => <li key={title} className="card reveal"><Icon size={28} className="text-violet" aria-hidden="true" /><h3 className="h3 mt-4">{title}</h3><p className="mt-2 text-sm leading-relaxed text-body">{text}</p></li>)}
          </ul>
        </div>
      </section>

      <section className="section bg-white" aria-labelledby="services-h">
        <div className="wrap">
          <SectionHeading id="services-h" eyebrow="Services" title="What I can take off your plate">All of it, or only the parts you don’t want to do.</SectionHeading>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {socialServices.map((s) => <li key={s.name} className="card card-hover !bg-cream !p-6"><h3 className="font-display text-lg font-bold">{s.name}</h3><p className="mt-2 text-sm leading-relaxed text-body">{s.text}</p></li>)}
          </ul>
        </div>
      </section>

      <section id="preview" className="section bg-lilac/60" aria-labelledby="preview-h">
        <div className="wrap">
          <SectionHeading id="preview-h" eyebrow="Content preview" title="What your content could look like">Choose a platform. Everything shown here is illustrative.</SectionHeading>
          <PlatformPreview />
          <h3 className="h3 mt-16 mb-5">A sample week from a content calendar <span className="text-sm font-normal text-body">(illustrative)</span></h3>
          <ContentCalendar />
        </div>
      </section>

      <section className="section" aria-labelledby="grow-h">
        <div className="wrap">
          <SectionHeading id="grow-h" eyebrow="Process" title="How I work through it" />
          <Steps steps={growSteps} />
          <p className="mt-8 text-body">See <Link href="/work/local-restaurant-tiktoks" className="text-link">recorded results from my restaurant TikTok videos</Link>.</p>
        </div>
      </section>

      <section className="section bg-white" aria-labelledby="plans-h">
        <div className="wrap">
          <SectionHeading id="plans-h" eyebrow="Monthly plans" title="Pick the pace that suits you" />
          <ul className="grid gap-5 md:grid-cols-3">
            {monthlyPlans.map((p) => (
              <li key={p.name} className={`card flex flex-col ${p.featured ? '!border-violet !border-2' : ''}`}>
                <h3 className="h3">{p.name}</h3>
                <p className="mt-3"><span className="font-display text-4xl font-bold">{p.price}</span> <span className="text-sm text-body">/month</span></p>
                <ul className="mt-4 flex-1 list-disc space-y-1.5 pl-5 text-sm text-body marker:text-violet">{p.features.map((f) => <li key={f}>{f}</li>)}</ul>
                <Link href="/contact?service=social" className={`btn mt-6 ${p.featured ? 'btn-primary' : 'btn-secondary'}`}>Enquire<span className="sr-only"> about {p.name}</span></Link>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm text-body">Advertising spend is separate. <Link href="/pricing" className="text-link">See all packages and one-off content options</Link>.</p>
        </div>
      </section>
      <FaqList faqs={socialFaqs} />
      <CtaBand title="Let’s plan your next month of posts." text="A free consultation to talk through your audience, your platforms and what is realistic." cta={consultation} href="/contact?service=social" />
    </PageShell>
  )
}
