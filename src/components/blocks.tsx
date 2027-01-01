import type { ReactNode } from 'react'
import Link from 'next/link'
import { ArrowRight, Plus } from 'lucide-react'
import type { Faq } from '@/data/faqs'
import { JsonLd } from '@/components/JsonLd'
import { phone } from '@/data/contact'

export function SectionHeading({ eyebrow, title, children, center, id }: { eyebrow: string; title: string; children?: ReactNode; center?: boolean; id?: string }) {
  return (
    <div className={`mb-8 max-w-2xl lg:mb-10 ${center ? 'mx-auto text-center' : ''}`}>
      <p className="eyebrow">{eyebrow}</p>
      <h2 id={id} className="h2">{title}</h2>
      {children && <p className="lead mt-4">{children}</p>}
    </div>
  )
}

export function PageHero({ eyebrow, title, intro, cta = 'Book a Free Consultation', href = '/contact', secondary }: { eyebrow: string; title: ReactNode; intro: string; cta?: ReactNode; href?: string; secondary?: { label: string; href: string } }) {
  return (
    <header className="glow border-b border-line">
      <div className="wrap py-12 lg:py-16">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="h1 max-w-4xl">{title}</h1>
        <p className="lead mt-6 max-w-2xl">{intro}</p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link href={href} className="btn btn-primary">{cta} <ArrowRight size={16} aria-hidden="true" /></Link>
          {secondary && <a href={secondary.href} className="btn btn-secondary">{secondary.label}</a>}
        </div>
      </div>
    </header>
  )
}

/** Native <details>, so it works with keyboard and without JavaScript. */
export function FaqList({ faqs, title = 'Good questions.', schema = true }: { faqs: Faq[]; title?: string; schema?: boolean }) {
  return (
    <section aria-labelledby="faq-heading" id="faq" className="section">
      {schema && <JsonLd data={{ '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) }} />}
      <div className="wrap grid gap-8 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-4">
          <p className="eyebrow">FAQ</p>
          <h2 id="faq-heading" className="h2">{title}</h2>
          <p className="mt-4 text-body">Something else on your mind? <Link href="/contact" className="text-link">Ask me directly</Link>.</p>
        </div>
        <div className="border-t border-line lg:col-span-8">
          {faqs.map((f) => (
            <details key={f.q} className="group border-b border-line">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 text-lg font-semibold [&::-webkit-details-marker]:hidden">
                {f.q}
                <Plus size={20} aria-hidden="true" className="shrink-0 text-violet transition-transform group-open:rotate-45" />
              </summary>
              <p className="fade-in max-w-2xl pb-6 leading-relaxed text-body">{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

export function CtaBand({ title = 'Tell me what you’re working on.', text = 'Send a few lines about you or your organisation. I’ll reply with what I’d do first, and what it would cost.', cta = 'Book a Free Consultation', href = '/contact', id }: { title?: string; text?: string; cta?: ReactNode; href?: string; id?: string }) {
  return (
    <section id={id} className="wrap pb-14 lg:pb-20">
      <div className="on-dark reveal rounded-lg px-4 py-14 min-[360px]:px-6 sm:px-12 lg:py-20">
        <h2 className="h2 max-w-2xl">{title}</h2>
        <p className="mt-4 max-w-xl text-lg text-white/80">{text}</p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link href={href} className="btn btn-light">{cta} <ArrowRight size={16} aria-hidden="true" /></Link>
          <a href={`https://wa.me/${phone.whatsapp}`} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">Message me on WhatsApp<span className="sr-only"> (opens in a new tab)</span></a>
        </div>
      </div>
    </section>
  )
}

export function Steps({ steps }: { steps: { title: string; text: string }[] }) {
  return (
    <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-[repeat(auto-fit,minmax(15rem,1fr))]">
      {steps.map((s, i) => (
        <li key={s.title} className="reveal border-t-2 border-ink pt-5">
          <span className="gradient-text font-display text-4xl font-bold" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
          <h3 className="h3 mt-3">{s.title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-body">{s.text}</p>
        </li>
      ))}
    </ol>
  )
}
