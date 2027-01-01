import type { Metadata } from 'next'
import { Clock, Mail, MapPin, Phone } from 'lucide-react'
import { PageShell } from '@/components/PageShell'
import { ContactForm } from '@/components/ContactForm'
import { FaqList } from '@/components/blocks'
import { costFaq, redesignFaq, timeFaq, monthlyFaq, afterFaq } from '@/data/faqs'
import { email, hours, location, phone } from '@/data/contact'
import { WhatsAppIcon } from '@/components/WhatsAppIcon'
import { pageMetadata } from '@/lib/seo'

export const metadata: Metadata = pageMetadata({
  title: 'Book a Free Consultation | Contact HKCreative',
  description: 'Individuals, creators, startups, charities and companies: book a free consultation about your website, branding or social media.',
  path: '/contact',
})

const details = [
  { icon: WhatsAppIcon, label: 'WhatsApp', value: 'Send me a message', href: `https://wa.me/${phone.whatsapp}` },
  { icon: Mail, label: 'Email', value: email, href: `mailto:${email}` },
  { icon: Phone, label: 'Phone', value: phone.display, href: phone.href },
  { icon: MapPin, label: 'Based in', value: location },
  { icon: Clock, label: 'Available', value: hours },
]

const next = ['I read your enquiry and reply by email.', 'I arrange a free consultation at a time that suits you.', 'You receive a clear quote. No obligation.']

export default function ContactPage() {
  return (
    <PageShell crumbs={[{ name: 'Contact', path: '/contact' }]}>
      <div className="glow">
        <div className="wrap grid gap-10 py-14 lg:grid-cols-12 lg:grid-rows-[auto_1fr] lg:py-20">
          <div className="lg:col-span-5">
            <p className="eyebrow">Contact</p>
            <h1 className="h1">Book a free consultation.</h1>
            <p className="lead mt-5">Tell me a little about you or your organisation. You do not need to know the technical terms; that part is my job.</p>
          </div>
          {/* The form comes second on phones, and fills the right column on desktop */}
          <div className="lg:col-span-7 lg:col-start-6 lg:row-span-2 lg:row-start-1"><h2 className="sr-only">Enquiry form</h2><ContactForm /></div>
          <div className="lg:col-span-5">
            <h2 className="h3">What happens next</h2>
            <ol className="mt-4 space-y-3">{next.map((n, i) => <li key={n} className="flex gap-3"><span aria-hidden="true" className="grid size-7 shrink-0 place-items-center rounded-full bg-violet text-xs font-bold text-white">{i + 1}</span>{n}</li>)}</ol>
            <ul className="mt-10 space-y-3">
              {details.map(({ icon: Icon, label, value, href }) => (
                <li key={label} className="flex items-center gap-4">
                  <span className={`grid size-11 shrink-0 place-items-center rounded-2xl ${label === 'WhatsApp' ? 'bg-[#25D366] text-white' : 'bg-lilac text-violet'}`}><Icon size={18} aria-hidden="true" /></span>
                  <p className="min-w-0 break-words"><span className="block text-xs font-bold tracking-widest text-body uppercase">{label}</span>
                    {href ? <a href={href} {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})} className="text-link">{value}</a> : value}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      <FaqList faqs={[costFaq, timeFaq, redesignFaq, monthlyFaq, afterFaq]} title="Before you ask." schema={false} />
    </PageShell>
  )
}
