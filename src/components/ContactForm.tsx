'use client'

import { useEffect, useRef, useState, type FormEvent } from 'react'
import Link from 'next/link'
import { AlertCircle, CheckCircle2, Send } from 'lucide-react'
import { FORM_ENDPOINT, email, phone } from '@/data/contact'
import { getProject } from '@/data/projects'

const services = [
  ['website', 'New website'], ['redesign', 'Website redesign'], ['ecommerce', 'Online shop'], ['landing', 'Landing page'], ['seo', 'Search engine optimisation'], ['support', 'Maintenance and support'],
  ['social', 'Social media marketing'], ['branding', 'Branding'], ['partnership', 'Full digital partnership'], ['unsure', 'Not sure yet'],
]
const budgets = ['Under £500', '£500–£1,500', '£1,500–£3,000', '£3,000–£6,000', 'Over £6,000', 'A monthly budget', 'Not sure yet']
const timelines = ['As soon as possible', 'Within 1 month', '1–3 months', '3–6 months', 'No fixed date']

const messages: Record<string, string> = {
  name: 'Please enter your name.',
  email: 'Please enter a valid email address, such as name@example.com.',
  business: 'Please enter your business name, or “Not yet named”.',
  phone: 'Please use numbers only, with optional +, spaces or brackets.',
  service: 'Please choose the service you need.',
  budget: 'Please choose a budget, or “Not sure yet”.',
  timeline: 'Please choose a timeline.',
  message: 'Please tell me a little more (at least 20 characters).',
}

type Control = HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement

/** compact keeps only name, email, service and message (home page). */
export function ContactForm({ compact }: { compact?: boolean }) {
  const form = useRef<HTMLFormElement>(null)
  const done = useRef<HTMLDivElement>(null)
  const [errors, setErrors] = useState<Record<string, string>>({})
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'failed'>('idle')

  // Set when the visitor arrives from a “Start a Project Like This” button
  const [inspiredBy, setInspiredBy] = useState('')

  // /contact?service=social preselects the dropdown
  useEffect(() => {
    const wanted = new URLSearchParams(window.location.search).get('service')
    const select = form.current?.elements.namedItem('service') as HTMLSelectElement | null
    if (select && wanted) select.value = services.find(([v]) => v === wanted)?.[1] ?? ''
    const project = getProject(new URLSearchParams(window.location.search).get('project') ?? '')
    // eslint-disable-next-line react-hooks/set-state-in-effect -- the address is only readable in the browser
    if (project) setInspiredBy(project.title)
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
    if (first) return first.focus()

    setStatus('sending')
    try {
      const res = await fetch(FORM_ENDPOINT, { method: 'POST', body: new FormData(el), headers: { Accept: 'application/json' }, signal: AbortSignal.timeout(20000) })
      // Success is shown only when the form service confirms it accepted the enquiry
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
    <form ref={form} action={FORM_ENDPOINT} method="POST" noValidate onSubmit={submit} onInput={revalidate} className="card space-y-5 !p-6 sm:!p-8">
      <input type="hidden" name="_subject" value="New consultation enquiry from hkcreativeweb.com" />
      {inspiredBy && (
        <p className="rounded-xl bg-lilac p-4 text-sm text-violet-dark">Enquiring about a project like <strong>{inspiredBy}</strong>.<input type="hidden" name="inspired_by" value={inspiredBy} /></p>
      )}
      <div className="absolute -left-[9999px]" aria-hidden="true"><label>Leave this empty<input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" /></label></div>
      <div className="grid gap-5 sm:grid-cols-2">
        {field('name', 'Name', <input {...props('name')} autoComplete="name" />)}
        {field('email', 'Email', <input {...props('email')} type="email" autoComplete="email" />)}
        {!compact && <>
        {field('business', 'Business name', <input {...props('business')} autoComplete="organization" />)}
        {field('phone', 'Phone number', <input {...props('phone', false)} type="tel" autoComplete="tel" />, true)}
        {field('service', 'Service required', <select {...props('service')}>{options(services.map(([, l]) => l))}</select>)}
        {field('budget', 'Estimated budget', <select {...props('budget')}>{options(budgets)}</select>)}
        </>}
        {compact && field('service', 'What do you need?', <select {...props('service')}>{options(services.map(([, l]) => l))}</select>)}
      </div>
      {!compact && field('timeline', 'Preferred timeline', <select {...props('timeline')}>{options(timelines)}</select>)}
      {field('message', compact ? 'Tell me about your project' : 'Project description', <textarea {...props('message')} rows={5} placeholder="What does your business do, and what would you like to achieve?" />)}

      {status === 'failed' && (
        <div role="alert" className="rounded-xl border border-red-300 bg-red-50 p-4 text-sm text-red-900">
          <strong>Your enquiry was not sent.</strong> Your details are still in the form, so please try again. You can also email <a className="font-semibold underline" href={`mailto:${email}`}>{email}</a> or <a className="font-semibold underline" href={`https://wa.me/${phone.whatsapp}`} target="_blank" rel="noopener noreferrer">message me on WhatsApp</a>.
        </div>
      )}

      <button type="submit" disabled={status === 'sending'} className="btn btn-primary w-full disabled:opacity-60">
        <Send size={16} aria-hidden="true" /> {status === 'sending' ? 'Sending…' : 'Send my enquiry'}
      </button>
      <p className="text-center text-xs text-body">I use your details only to reply to you. <Link href="/privacy" className="underline">How I handle them</Link>.</p>
    </form>
  )
}
