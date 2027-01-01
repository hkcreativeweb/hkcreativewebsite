import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, Check } from 'lucide-react'
import { PageShell } from '@/components/PageShell'
import { CtaBand, FaqList, PageHero, SectionHeading, Steps } from '@/components/blocks'
import { JsonLd } from '@/components/JsonLd'
import { processSteps, webServices } from '@/data/services'
import { afterFaq, costFaq, redesignFaq, techFaq, timeFaq } from '@/data/faqs'
import { BUSINESS_ID, SITE_URL, pageMetadata } from '@/lib/seo'
import { ServiceCompare } from '@/components/ServiceCompare'

export const metadata: Metadata = pageMetadata({
  title: 'Personal, Creator & Corporate Websites, Branding | HKCreative',
  description: 'Personal and creator websites, portfolios, online stores, corporate websites, personal branding and social media for individuals and organisations.',
  path: '/services',
})

const enquiryType: Record<string, string> = { 'custom-design': 'website', 'business-websites': 'corporate', 'personal-websites': 'personal', 'professional-portfolios': 'personal', 'creator-websites': 'creator', 'personal-branding': 'personal-branding', ecommerce: 'ecommerce', 'landing-pages': 'landing', redesigns: 'redesign', mobile: 'redesign', seo: 'seo', support: 'support' }

export default function ServicesPage() {
  return (
    <PageShell crumbs={[{ name: 'Services', path: '/services' }]}>
      <JsonLd data={{ '@context': 'https://schema.org', '@graph': webServices.map((s) => ({ '@type': 'Service', name: s.name, description: s.short, url: `${SITE_URL}/services#${s.id}`, provider: { '@id': BUSINESS_ID }, areaServed: ['United Kingdom', 'Worldwide'] })) }} />
      <PageHero eyebrow="Services" title="Websites people can actually use." intro="Websites, online stores, branding and social media for individuals, creators, startups, charities and companies of any size. Compare them here, then see what each one includes." secondary={{ label: 'Services in detail', href: '#custom-design' }} />

      <section className="section border-b border-line bg-white" aria-labelledby="compare-h">
        <div className="wrap">
          <SectionHeading id="compare-h" eyebrow="Compare" title="Four ways I can help" />
          <ServiceCompare />
        </div>
      </section>

      <div className="wrap pt-14 lg:pt-20"><h2 className="h2">Services in detail</h2></div>
      <div className="wrap grid gap-10 pt-8 pb-14 lg:grid-cols-12 lg:pb-20">
        <nav aria-label="Services on this page" className="lg:col-span-3">
          <ul className="flex flex-wrap gap-2 lg:sticky lg:top-24 lg:flex-col lg:gap-1">
            {webServices.map((s) => <li key={s.id}><a href={`#${s.id}`} className="block rounded-full border border-line bg-white px-4 py-2.5 text-sm font-medium text-body transition hover:border-violet/50 hover:text-ink lg:rounded-xl lg:border-transparent lg:bg-transparent lg:py-2 lg:hover:bg-white">{s.name}</a></li>)}
          </ul>
        </nav>
        <div className="space-y-6 lg:col-span-9">
          {webServices.map((s) => (
            <section key={s.id} id={s.id} aria-labelledby={`${s.id}-h`} className="card !p-6 sm:!p-9">
              <h2 id={`${s.id}-h`} className="font-display text-2xl font-bold sm:text-3xl">{s.name}</h2>
              <p className="lead mt-2">{s.short}</p>
              <div className="mt-6 grid gap-6 md:grid-cols-2">
                <div>
                  <h3 className="text-xs font-bold tracking-widest text-violet uppercase">What you receive</h3>
                  <ul className="mt-3 space-y-2 text-sm">{s.gets.map((g) => <li key={g} className="flex gap-2.5"><Check size={17} className="shrink-0 text-teal-dark" aria-hidden="true" />{g}</li>)}</ul>
                </div>
                <div className="space-y-4 text-sm leading-relaxed">
                  <div><h3 className="text-xs font-bold tracking-widest text-violet uppercase">Why it matters</h3><p className="mt-2 text-body">{s.benefit}</p></div>
                  <div><h3 className="text-xs font-bold tracking-widest text-violet uppercase">How it brings enquiries</h3><p className="mt-2 text-body">{s.enquiries}</p></div>
                </div>
              </div>
              <Link href={`/contact?service=${enquiryType[s.id]}`} className="text-link mt-6 inline-flex items-center gap-1.5 text-sm">Ask about {s.name.toLowerCase()} <ArrowRight size={15} aria-hidden="true" /></Link>
            </section>
          ))}
        </div>
      </div>

      <section className="section bg-white" aria-labelledby="process-h">
        <div className="wrap">
          <SectionHeading id="process-h" eyebrow="How it works" title="Four steps, from first call to launch">I work with platforms such as Next.js, WordPress and Shopify, and pick whichever you’ll find easiest to live with.</SectionHeading>
          <Steps steps={processSteps} />
          <p className="mt-8 text-body">See it in practice in <Link href="/portfolio" className="text-link">my portfolio</Link>, or compare <Link href="/pricing" className="text-link">packages and pricing</Link>.</p>
        </div>
      </section>
      <FaqList faqs={[costFaq, timeFaq, redesignFaq, afterFaq, techFaq]} />
      <section className="wrap section" aria-labelledby="example-h">
        <div className="card flex flex-col items-start gap-4 !px-4 !py-8 min-[400px]:!px-8">
          <p className="text-xs font-bold tracking-widest text-violet uppercase">Creative technology</p>
          <h2 id="example-h" className="h2">Interactive 3D and immersive web design.</h2>
          <p className="lead max-w-3xl">AeroNexa, my own aviation concept, shows digital product design, creative development, architectural visualisation and responsive web experiences in one project.</p>
          <Link href="/work/aeronexa" className="btn btn-secondary">See the AeroNexa case study</Link>
        </div>
      </section>
      <CtaBand title="Not sure which of these you need?" text="Tell me what you have in mind and I will explain what I would do, and what I would leave out." />
    </PageShell>
  )
}
