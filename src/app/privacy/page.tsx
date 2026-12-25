import type { Metadata } from 'next'
import { PageShell } from '@/components/PageShell'
import { email } from '@/data/contact'
import { pageMetadata } from '@/lib/seo'

export const metadata: Metadata = pageMetadata({ title: 'Privacy | HKCreative', description: 'What happens to the details you send through the HKCreative enquiry form.', path: '/privacy' })

const sections = [
  ['What I collect', 'The details you type into the enquiry form: name, email, business name, optional phone number, the service, budget and timeline you choose, and your project description. If you email, call or message me, I receive what you send.'],
  ['Why I use it', 'To reply to your enquiry, arrange a consultation and prepare a quote. I do not sell your details or add you to a marketing list because you enquired.'],
  ['Who processes it', 'Form submissions are delivered to my inbox by Formspree, a third-party form service. The website is hosted on Vercel. Links to WhatsApp and Instagram take you to services with their own privacy policies.'],
  ['Your choices', 'You can ask to see, correct or delete the information I hold about you. You also have the right to complain to the Information Commissioner’s Office (ico.org.uk).'],
]

export default function PrivacyPage() {
  return (
    <PageShell crumbs={[{ name: 'Privacy', path: '/privacy' }]}>
      <div className="wrap max-w-3xl py-16 lg:py-24">
        <h1 className="h1">Privacy</h1>
        {sections.map(([t, d]) => <section key={t} className="mt-10"><h2 className="h3">{t}</h2><p className="mt-3 leading-relaxed text-body">{d}</p></section>)}
        <p className="mt-10">To make a request, email <a href={`mailto:${email}`} className="text-link">{email}</a>.</p>
      </div>
    </PageShell>
  )
}
