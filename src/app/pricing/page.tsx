import type { Metadata } from 'next'
import Link from 'next/link'
import { Check } from 'lucide-react'
import { PageShell } from '@/components/PageShell'
import { CtaBand, FaqList, PageHero, SectionHeading } from '@/components/blocks'
import { monthlyPlans, oneOffs, packages } from '@/data/packages'
import { costFaq, monthlyFaq, timeFaq, afterFaq } from '@/data/faqs'
import { pageMetadata } from '@/lib/seo'

export const metadata: Metadata = pageMetadata({
  title: 'Website & Social Media Packages and Pricing | HKCreative',
  description: 'Website and social media packages for individuals, creators, startups and organisations, with published monthly and one-off prices.',
  path: '/pricing',
})

// Rows of the at-a-glance table, one column per package in the order of `packages`
const compare: [string, boolean[]][] = [
  ['Website design and build', [true, true, false, false]],
  ['Website improvements', [false, true, true, false]],
  ['Search engine setup or optimisation', [true, true, true, false]],
  ['Social media content', [false, true, true, true]],
  ['Content strategy', [false, false, true, true]],
  ['Ongoing monthly service', [false, false, true, true]],
]

export default function PricingPage() {
  return (
    <PageShell crumbs={[{ name: 'Packages', path: '/pricing' }]}>
      <PageHero eyebrow="Services and packages" title="Clear packages and pricing." intro="For individuals, creators and organisations of any size. Website projects are quoted individually because no two need the same thing. Ongoing content has published monthly prices." secondary={{ label: 'Compare packages', href: '#packages' }} />

      <section id="packages" className="section" aria-labelledby="pk-h">
        <div className="wrap">
          <h2 id="pk-h" className="sr-only">Packages</h2>
          <ul className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {packages.map((p) => (
              <li key={p.id} id={p.id} className={`card card-hover flex flex-col ${p.featured ? '!border-2 !border-violet' : ''}`}>
                {p.featured && <p className="mb-3 self-start rounded-full bg-violet px-3 py-1 text-xs font-bold text-white">Built for growth</p>}
                <h3 className="h3">{p.name}</h3>
                <p className="mt-3 font-display text-3xl font-bold">{p.price}</p>
                <p className="text-sm text-body">{p.priceNote}</p>
                <p className="mt-4 rounded-xl bg-cream p-3 text-sm"><strong>Ideal for:</strong> {p.ideal}</p>
                <ul className="mt-4 flex-1 space-y-2 text-sm">{p.deliverables.map((d) => <li key={d} className="flex gap-2.5"><Check size={17} className="shrink-0 text-teal-dark" aria-hidden="true" />{d}</li>)}</ul>
                <Link href={`/contact?service=${p.service}&plan=${p.id}`} className={`btn mt-6 ${p.featured ? 'btn-primary' : 'btn-secondary'}`}>Request a Quote<span className="sr-only"> for {p.name}</span></Link>
              </li>
            ))}
          </ul>

          <h3 className="h3 mt-12 mb-4">Compare the differences</h3>
          <div className="relative overflow-x-auto rounded-2xl border border-line bg-white" tabIndex={0} role="region" aria-label="Package comparison table">
            <table className="w-full min-w-[40rem] text-sm">
              <thead><tr className="border-b border-line"><th scope="col" className="sticky left-0 bg-white p-4 text-left">Includes</th>{packages.map((p) => <th key={p.id} scope="col" className="p-4">{p.name}</th>)}</tr></thead>
              <tbody>
                <tr className="border-b border-line">
                  <th scope="row" className="sticky left-0 bg-white p-4 text-left font-medium">Price</th>
                  {packages.map((p) => <td key={p.id} className="p-4 text-center font-semibold">{p.price}{p.priceNote === 'per month' && <span className="font-normal text-body"> /month</span>}</td>)}
                </tr>
                {compare.map(([row, values]) => (
                  <tr key={row} className="border-b border-line last:border-0">
                    <th scope="row" className="sticky left-0 bg-white p-4 text-left font-medium">{row}</th>
                    {values.map((v, i) => <td key={packages[i].id} className="p-4 text-center">{v ? <><Check size={18} className="mx-auto text-teal-dark" aria-hidden="true" /><span className="sr-only">Included</span></> : <><span aria-hidden="true" className="text-body">–</span><span className="sr-only">Not included</span></>}</td>)}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="section bg-white" aria-labelledby="monthly-h">
        <div className="wrap">
          <SectionHeading id="monthly-h" eyebrow="Social media management" title="Monthly content plans" />
          <ul className="grid gap-5 md:grid-cols-3">
            {monthlyPlans.map((p) => (
              <li key={p.name} className={`card flex flex-col !bg-cream ${p.featured ? '!border-2 !border-violet' : ''}`}>
                <h3 className="h3">{p.name}</h3>
                <p className="text-sm text-body">{p.desc}</p>
                <p className="mt-3"><span className="font-display text-4xl font-bold">{p.price}</span> <span className="text-sm text-body">/month</span></p>
                <ul className="mt-4 flex-1 list-disc space-y-1.5 pl-5 text-sm marker:text-violet">{p.features.map((f) => <li key={f}>{f}</li>)}</ul>
                <Link href={`/contact?service=social&plan=${p.id}`} className={`btn mt-6 ${p.featured ? 'btn-primary' : 'btn-secondary'}`}>Enquire<span className="sr-only"> about the {p.name}</span></Link>
              </li>
            ))}
          </ul>

          <h3 className="h3 mt-14 mb-5">One-off options</h3>
          <ul className="grid gap-4 sm:grid-cols-2">
            {oneOffs.map((o) => (
              <li key={o.name} className="card !p-6">
                <div className="flex flex-wrap items-baseline justify-between gap-2"><h4 className="text-lg font-bold">{o.name}</h4><p><span className="font-display text-2xl font-bold text-violet">{o.price}</span> <span className="text-xs text-body">{o.unit}</span></p></div>
                <p className="mt-2 text-sm leading-relaxed text-body">{o.text}</p>
                <Link href={`/contact?service=${o.service}&plan=${o.id}`} className="text-link mt-3 inline-block py-1 text-sm">Enquire<span className="sr-only"> about the {o.name}</span></Link>
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm text-body">AI and automation work (auto-replies, enquiry handling and follow-up) is quoted to scope. <Link href="/contact" className="text-link">Ask me about it</Link>.</p>
        </div>
      </section>
      <FaqList faqs={[costFaq, timeFaq, monthlyFaq, afterFaq]} />
      <CtaBand title="Not sure which package fits?" text="Tell me your goals and budget and I will recommend the smallest option that does the job." />
    </PageShell>
  )
}
