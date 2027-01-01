import type { Metadata } from 'next'
import Link from 'next/link'
import { PageShell } from '@/components/PageShell'
import { pageMetadata } from '@/lib/seo'

export const metadata: Metadata = pageMetadata({ title: 'Cookie Policy | HKCreative', description: 'HKCreative sets no cookies of its own. What loads from other services, and when.', path: '/cookies' })

// If analytics, adverts, social widgets or anything else that stores or reads data in the browser is added,
// this page must change first, and consent may be needed. See docs/data-protection.md.
const items: { name: string; provider: string; purpose: string; when: string; duration: string }[] = [
  { name: 'Cookies, local storage or session storage set by this website', provider: 'HKCreative', purpose: 'None are used', when: 'Never', duration: 'Not applicable' },
  { name: 'Interactive 3D robot (a download; no cookies or storage seen in testing)', provider: 'Spline (prod.spline.design) and unpkg', purpose: 'Shows the moving 3D version of the robot picture', when: 'Only on a large screen, if you move onto the robot and have not asked for reduced motion', duration: 'Nothing stored' },
  { name: 'Session storage: rizq-chat-v1', provider: 'RizqShop (rizqshop.co.uk), inside its preview', purpose: 'Keeps the shop’s chat assistant conversation while you browse', when: 'Only if you open the live RizqShop preview', duration: 'Until you close the tab' },
  { name: 'Session storage: fce:session-start', provider: 'Fuel Crisis England (fuelcrisisengland.co.uk), inside its preview', purpose: 'Notes when your visit began, to time an invitation to its petition', when: 'Only if you open the live Fuel Crisis England preview', duration: 'Until you close the tab' },
]

const p = 'mt-3 leading-relaxed text-body'

export default function CookiesPage() {
  return (
    <PageShell crumbs={[{ name: 'Cookies', path: '/cookies' }]}>
      <div className="wrap max-w-3xl py-12 lg:py-16">
        <h1 className="h1">Cookie Policy</h1>
        <p className="mt-4 text-sm text-body">Last checked: 1 January 2027</p>
        <p className="lead mt-6">This website does not set cookies, and uses no analytics, advertising or tracking technologies. There is nothing to accept or reject, so there is no cookie banner.</p>

        <h2 className="h3 mt-12">What can happen in your browser</h2>
        <ul className="mt-4 border-t border-line">
          {items.map((i) => (
            <li key={i.name} className="border-b border-line py-4">
              <h3 className="font-semibold">{i.name}</h3>
              <dl className="mt-2 space-y-1 text-sm leading-relaxed text-body">
                {([['Provider', i.provider], ['Purpose', i.purpose], ['When', i.when], ['Duration', i.duration]] as const).map(([k, v]) => <div key={k}><dt className="inline font-semibold text-ink">{k}: </dt><dd className="inline">{v}</dd></div>)}
              </dl>
            </li>
          ))}
        </ul>

        <h2 className="h3 mt-12">Live website previews</h2>
        <p className={p}>In my portfolio you can open some project websites inside this page. Each runs from its own address, and using it (for example adding to a demonstration basket) may save information in your browser under that website’s own policy. Nothing is loaded from it until you open the preview.</p>

        <h2 className="h3 mt-12">Links to other services</h2>
        <p className={p}>Links to WhatsApp, Instagram and project websites take you to services with their own cookie and privacy policies.</p>

        <h2 className="h3 mt-12">Your control</h2>
        <p className={p}>You can delete or block cookies and site storage in your browser settings. This website will still work.</p>
        <p className={p}>For how enquiry information is handled, see the <Link href="/privacy" className="text-link">Privacy Policy</Link>.</p>
      </div>
    </PageShell>
  )
}
