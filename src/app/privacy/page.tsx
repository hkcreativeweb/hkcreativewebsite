import type { Metadata } from 'next'
import Link from 'next/link'
import { PageShell } from '@/components/PageShell'
import { email, location, phone } from '@/data/contact'
import { pageMetadata } from '@/lib/seo'

export const metadata: Metadata = pageMetadata({ title: 'Privacy Policy | HKCreative', description: 'How HKCreative collects, uses and protects your personal information, your rights, and how to raise a concern.', path: '/privacy' })

// Keep this in step with what the site really does: the enquiry form, src/app/api/contact/route.ts and /cookies.
// Open decisions are listed in docs/data-protection.md.
const uses: [what: string, why: string, basis: string][] = [
  ['Your name, email address, the service you choose and your message', 'To reply, arrange a consultation and prepare a quote', 'Taking steps you ask for before a contract. For other messages, my legitimate interest in answering you'],
  ['Anything optional you add: who you are enquiring as, business or brand name, phone number, budget and timeline', 'To make my reply and quote fit what you need', 'The same as above'],
  ['The project or package you were looking at when you opened the form', 'To know what you are asking about', 'The same as above'],
  ['Your IP address, when you send the form', 'To limit repeated submissions and block abuse', 'My legitimate interest in keeping the form secure and usable'],
  ['Technical details your browser sends to load pages, such as IP address and browser type', 'To deliver the website and keep it secure', 'My legitimate interest in running a working, secure website'],
  ['If you become a client: project, contract and payment records', 'To do the work and keep proper accounts', 'Our contract, and legal obligations such as tax record keeping'],
  ['A privacy request or complaint', 'To deal with it and keep a record of the outcome', 'Legal obligation'],
]

const recipients: [who: string, what: string][] = [
  ['Formspree', 'delivers enquiry form submissions to me. It is based in the United States.'],
  ['Vercel', 'hosts this website and processes technical request data.'],
  ['Google', 'provides the Gmail account where I receive email and enquiries.'],
  ['WhatsApp', 'if you choose to message me there. Its own privacy policy applies.'],
  ['Spline and unpkg', 'supply the interactive 3D robot. Your browser contacts them only if you move onto the robot on a large screen.'],
  ['Websites shown in my portfolio', 'load from their own addresses when you open a live preview.'],
]

const h2 = 'h3 mt-12'
const p = 'mt-3 leading-relaxed text-body'
const list = 'mt-3 list-disc space-y-2 pl-5 leading-relaxed text-body marker:text-violet'

export default function PrivacyPage() {
  return (
    <PageShell crumbs={[{ name: 'Privacy', path: '/privacy' }]}>
      <div className="wrap max-w-3xl py-12 lg:py-16">
        <h1 className="h1">Privacy Policy</h1>
        <p className="mt-4 text-sm text-body">Last updated: 1 January 2027</p>

        <h2 className={h2}>Who is responsible</h2>
        <p className={p}>HKCreative is run by Hamza Khalid, based in {location.split(' · ')[0]}, who is the data controller for the personal information described here. Contact me at <a href={`mailto:${email}`} className="text-link">{email}</a> or <a href={phone.href} className="text-link">{phone.display}</a>.</p>

        <h2 className={h2}>What I collect, why, and my lawful basis</h2>
        <ul className="mt-4 border-t border-line">
          {uses.map(([what, why, basis]) => (
            <li key={what} className="border-b border-line py-4">
              <p className="font-semibold">{what}</p>
              <dl className="mt-2 space-y-1 text-sm leading-relaxed text-body">
                <div><dt className="inline font-semibold text-ink">Why: </dt><dd className="inline">{why}.</dd></div>
                <div><dt className="inline font-semibold text-ink">Lawful basis: </dt><dd className="inline">{basis}.</dd></div>
              </dl>
            </li>
          ))}
        </ul>
        <p className={p}>You do not have to give me any of this. Without a name, email address, service and message the form cannot be sent, because I could not reply. Please do not include sensitive information, such as health details, or passwords.</p>
        <p className={p}>If you email, call or message me directly, I receive what you send and use it in the same way.</p>

        <h2 className={h2}>Marketing</h2>
        <p className={p}>Sending an enquiry does not sign you up to marketing. This website has no mailing list, and I do not sell your information.</p>

        <h2 className={h2}>Who receives your information</h2>
        <ul className={list}>{recipients.map(([who, what]) => <li key={who}><strong className="text-ink">{who}</strong> {what}</li>)}</ul>
        <p className={p}>I may also share information with an accountant or adviser, or where the law requires it.</p>
        <p className={p}>Some of these providers process information outside the UK, including in the United States. Contact me if you would like to know about the safeguards that apply.</p>

        <h2 className={h2}>How long I keep it</h2>
        <ul className={list}>
          <li>Enquiries that do not become projects: for as long as needed to reply, quote and follow up with you.</li>
          <li>Client records: for the length of the project and any support, then as long as needed for tax, accounting or legal claims.</li>
          <li>Privacy requests and complaints: as long as needed to show how they were handled.</li>
          <li>IP addresses used to limit form submissions: held only in the server’s memory for a 10-minute limit, then discarded.</li>
        </ul>
        <p className={p}>You can ask me to delete your information sooner.</p>

        <h2 className={h2}>Your rights</h2>
        <p className={p}>Depending on the circumstances, you can ask me to:</p>
        <ul className={list}>
          <li>give you a copy of your information</li>
          <li>correct it</li>
          <li>delete it</li>
          <li>limit how I use it</li>
          <li>provide it in a form you can take elsewhere</li>
        </ul>
        <p className="mt-5 rounded-xl border border-violet/30 bg-lilac p-4 leading-relaxed"><strong>Your right to object.</strong> Where I rely on legitimate interests, you can object to that use of your information at any time.</p>
        <p className={p}>To use a right, email <a href={`mailto:${email}`} className="text-link">{email}</a>. I will normally respond within one month. I make no decisions about you by automated means alone.</p>

        <h2 className={h2}>Concerns and complaints</h2>
        <p className={p}>If you are unhappy with how I have used your information, please tell me first: <Link href="/contact?service=privacy" className="text-link">use the enquiry form and choose “Privacy request or complaint”</Link>, email or call. I will acknowledge a data protection complaint within 30 days, look into it and tell you the outcome without undue delay.</p>
        <p className={p}>You can also complain to the Information Commissioner’s Office (ICO), the UK’s data protection regulator, at <a href="https://ico.org.uk/make-a-complaint/" target="_blank" rel="noopener noreferrer" className="text-link">ico.org.uk/make-a-complaint<span className="sr-only"> (opens in a new tab)</span></a> or on <a href="tel:+443031231113" className="text-link">0303 123 1113</a>.</p>

        <h2 className={h2}>Cookies and similar technologies</h2>
        <p className={p}>This website sets no cookies of its own. The <Link href="/cookies" className="text-link">Cookie Policy</Link> explains what else may happen in your browser.</p>
      </div>
    </PageShell>
  )
}
