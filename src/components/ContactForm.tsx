'use client'

import { useEffect, useRef, useState, type FormEvent } from 'react'
import Link from 'next/link'
import { AlertCircle, CheckCircle2, Send } from 'lucide-react'
import { audiences, budgets, email, phone, services, timelines } from '@/data/contact'
import { getProject } from '@/data/projects'
import { monthlyPlans, oneOffs, packages } from '@/data/packages'

const messages: Record<string, string> = {
  name: 'Please enter your name.',
  email: 'Please enter a valid email address, such as name@example.com.',
  audience: 'Please check who you are enquiring as.',
  business: 'Please check the name.',
  phone: 'Please use numbers only, with optional +, spaces or brackets.',
  service: 'Please choose the service you need.',
  budget: 'Please check the budget.',
  timeline: 'Please check the timeline.',
  message: 'Please tell me a little more (at least 20 characters).',
}

type Control = HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement

// Only names from our own price list are ever shown, never text taken from the address
const plans = [...packages, ...monthlyPlans, ...oneOffs]

/** compact keeps only name, email, service and message (home page). */
export function ContactForm({ compact }: { compact?: boolean }) {
  const form = useRef<HTMLFormElement>(null)
  const done = useRef<HTMLDivElement>(null)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'failed'>('idle')

  // Set when the visitor arrives from a project or a package
  const [about, setAbout] = useState<{ lead: string; name: string }>()

  // /contact?service=social preselects the dropdown
  useEffect(() => {
    const query = new URLSearchParams(window.location.search)
    const wanted = query.get('service')
    const select = form.current?.elements.namedItem('service') as HTMLSelectElement | null
    if (select && wanted) select.value = services.find(([v]) => v === wanted)?.[1] ?? ''
    const who = form.current?.elements.namedItem('audience') as HTMLSelectElement | null
    if (who) who.value = audiences.find(([v]) => v === query.get('for'))?.[1] ?? ''
    const project = getProject(query.get('project') ?? '')
    const plan = plans.find((p) => p.id === query.get('plan'))
    // eslint-disable-next-line react-hooks/set-state-in-effect -- the address is only readable in the browser
    if (project) setAbout({ lead: 'Enquiring about a project like', name: project.title })
    else if (plan) setAbout({ lead: 'Enquiring about', name: plan.name })
  }, [])

  useEffect(() => {
    if (status === 'sent') done.current?.focus()
  }, [status])

  const check = (el: Control) => {
    const value = el.value.trim()
    let ok = el.validity.valid && (!el.required || value !== '')
    if (el.name === 'email' && ok) ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
    if (el.name === 'message' && ok) ok = value.length >= 20
    if (el.name === 'phone' && value) ok = /^[+()\d\s-]{7,20}$/.test(value)
    return ok ? '' : messages[el.name]
  }

  const revalidate = (e: FormEvent<HTMLFormElement>) => {
    const el = e.target as Control
    if (errors[el.name]) setErrors({ ...errors, [el.name]: check(el) })
  }

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const el = e.currentTarget
    const controls = [...el.elements].filter((c): c is Control => 'name' in c && (c as Control).name in messages)
    const found = Object.fromEntries(controls.map((c) => [c.name, check(c)]).filter(([, m]) => m))
    setErrors(found)
    const first = controls.find((c) => found[c.name])
    if (first) {
      first.closest('details')?.setAttribute('open', '')
      return first.focus()
    }

    setStatus('sending')
    try {
      const res = await fetch('/api/contact', { method: 'POST', body: new FormData(el), headers: { Accept: 'application/json' }, signal: AbortSignal.timeout(20000) })
      // Success is shown only when the server confirms the enquiry was accepted
      if (!res.ok) throw new Error(String(res.status))
      setStatus('sent')
    } catch {
      setStatus('failed')
    }
  }

  if (status === 'sent') {
    return (
      <div ref={done} tabIndex={-1} role="status" className="card fade-in !p-10 text-center">
        <CheckCircle2 size={48} className="mx-auto text-teal-dark" aria-hidden="true" />
        <h2 className="h2 mt-4">Thank you. Your enquiry has been sent.</h2>
        <p className="lead mt-4">I will reply by email, usually within one working day, to arrange your free consultation.</p>
        <Link href="/portfolio" className="btn btn-secondary mt-8">Browse my work meanwhile</Link>
      </div>
    )
  }

  const props = (name: string, required = true) => ({
    id: `f-${name}`, name, required,
    'aria-invalid': Boolean(errors[name]),
    'aria-describedby': errors[name] ? `e-${name}` : undefined,
    className: 'field',
  })
  const field = (name: string, label: string, control: React.ReactNode, optional = false) => (
    <div>
      <label htmlFor={`f-${name}`} className="text-sm font-semibold">{label} {optional && <span className="font-normal text-body">(optional)</span>}</label>
      {control}
      {errors[name] && <p id={`e-${name}`} className="mt-1.5 flex gap-1.5 text-sm text-red-700"><AlertCircle size={16} className="mt-0.5 shrink-0" aria-hidden="true" />{errors[name]}</p>}
    </div>
  )
  const options = (list: string[]) => <><option value="">Please choose…</option>{list.map((o) => <option key={o}>{o}</option>)}</>

  return (
    <form ref={form} action="/api/contact" method="POST" encType="multipart/form-data" noValidate onSubmit={submit} onInput={revalidate} className="card space-y-5 !p-6 sm:!p-8">
      {about && (
        <p className="rounded-xl bg-lilac p-4 text-sm text-violet-dark">{about.lead} <strong>{about.name}</strong>.<input type="hidden" name="inspired_by" value={about.name} /></p>
      )}
      {Object.values(errors).some(Boolean) && (
        <p role="alert" className="rounded-xl border border-red-300 bg-red-50 p-4 text-sm text-red-900">Please check the highlighted {Object.values(errors).filter(Boolean).length === 1 ? 'field' : 'fields'} below.</p>
      )}
      <div className="absolute -left-[9999px]" aria-hidden="true"><label>Leave this empty<input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" /></label></div>
      <div className="grid gap-5 sm:grid-cols-2">
        {field('name', 'Name', <input {...props('name')} autoComplete="name" maxLength={100} />)}
        {field('email', 'Email', <input {...props('email')} type="email" autoComplete="email" maxLength={200} />)}
        {field('service', 'What do you need?', <select {...props('service')}>{options(services.map(([, l]) => l))}</select>)}
        {!compact && field('audience', 'I’m enquiring as', <select {...props('audience', false)}>{options(audiences.map(([, l]) => l))}</select>, true)}
        {!compact && field('business', 'Business, brand or organisation', <input {...props('business', false)} autoComplete="organization" maxLength={100} />, true)}
      </div>
      {!compact && (
        <details className="rounded-xl border border-line bg-cream px-4">
          <summary className="cursor-pointer py-3 text-sm font-semibold">Add a phone number, budget or timeline (optional)</summary>
          <div className="grid gap-5 pb-4 sm:grid-cols-3">
            {field('phone', 'Phone number', <input {...props('phone', false)} type="tel" autoComplete="tel" maxLength={20} />)}
            {field('budget', 'Estimated budget', <select {...props('budget', false)}>{options(budgets)}</select>)}
            {field('timeline', 'Preferred timeline', <select {...props('timeline', false)}>{options(timelines)}</select>)}
          </div>
        </details>
      )}
      {field('message', 'Tell me about your project', <textarea {...props('message')} rows={5} maxLength={5000} placeholder="Tell me about you or your organisation, and what you would like to achieve." />)}

      {status === 'failed' && (
        <div role="alert" className="rounded-xl border border-red-300 bg-red-50 p-4 text-sm text-red-900">
          <strong>Your enquiry was not sent.</strong> Your details are still in the form, so please try again. You can also email <a className="font-semibold underline" href={`mailto:${email}`}>{email}</a> or <a className="font-semibold underline" href={`https://wa.me/${phone.whatsapp}`} target="_blank" rel="noopener noreferrer">message me on WhatsApp</a>.
        </div>
      )}

      <button type="submit" disabled={status === 'sending'} className="btn btn-primary w-full disabled:opacity-60">
        <Send size={16} aria-hidden="true" /> {status === 'sending' ? 'Sending…' : 'Send my enquiry'}
      </button>
      <p className="text-center text-xs leading-relaxed text-body">I use these details to reply to you and prepare a quote, not for marketing. They are delivered to me by Formspree. Please leave out sensitive information. Read the <Link href="/privacy" className="font-semibold underline">Privacy Policy</Link>.</p>
    </form>
  )
}
