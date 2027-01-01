import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, Building2, ClipboardCheck, HeartHandshake, MapPin, MessagesSquare, Sparkles, ThumbsUp, User } from 'lucide-react'
import { PageShell } from '@/components/PageShell'
import { FaqList, SectionHeading } from '@/components/blocks'
import { RobotHero } from '@/components/RobotHero'
import { ServiceCompare } from '@/components/ServiceCompare'
import { FeaturedProjects } from '@/components/FeaturedProjects'
import { Tabs } from '@/components/Tabs'
import { ContactForm } from '@/components/ContactForm'
import { InstagramFeed } from '@/components/InstagramFeed'
import { audienceFaq, costFaq, monthlyFaq, techFaq, timeFaq } from '@/data/faqs'
import { processSteps } from '@/data/services'
import { testimonials } from '@/data/testimonials'
import { tiktokCampaign } from '@/data/projects'
import { email, phone } from '@/data/contact'
import { pageMetadata } from '@/lib/seo'
import { founder } from '@/data/founder'
import { FounderSocials } from '@/components/FounderSocials'

export const metadata: Metadata = pageMetadata({
  title: 'Websites, Branding & Social Media Built Around You | HKCreative',
  description: 'Professional websites, online shops, branding and social media content for individuals, creators, startups, charities and organisations. Based in Surrey.',
  path: '/',
})

const trust = [
  { icon: MessagesSquare, title: 'Direct communication', text: 'You deal with me, the person doing the work.' },
  { icon: ClipboardCheck, title: 'Clear deliverables', text: 'A written quote before any work starts.' },
  { icon: ThumbsUp, title: 'You stay in control', text: 'Nothing is published without your yes.' },
  { icon: MapPin, title: 'Surrey and UK-wide', text: 'Founder-led, working remotely or locally.' },
]

// Who the site speaks to. `id` preselects the enquiry form.
const audienceCards = [
  { id: 'individual', icon: User, title: 'Individuals and freelancers', text: 'Personal websites and professional portfolios that show who you are and what you can do.' },
  { id: 'creator', icon: Sparkles, title: 'Creators and personal brands', text: 'Creator and influencer websites, personal branding and content that sound like you.' },
  { id: 'company', icon: Building2, title: 'Startups and companies', text: 'Business and corporate websites and online stores, whatever your size.' },
  { id: 'charity', icon: HeartHandshake, title: 'Charities and organisations', text: 'Clear websites that explain your purpose and make it easy to get involved.' },
]

const worries = [
  ['“I don’t know where to start.”', 'Tell me what you do. I’ll suggest one sensible first step.'],
  ['“The jargon loses me.”', 'I talk like a person. Ask anything.'],
  ['“I haven’t got time for this.”', 'I do the planning and the making. You check it and say yes or no.'],
]

export default function Home() {
  return (
    <PageShell>
      <section className="overflow-hidden border-b border-line [background-image:radial-gradient(60rem_32rem_at_12%_0%,var(--color-lilac),transparent_70%)]">
        <div className="wrap grid items-center gap-8 py-10 lg:grid-cols-12 lg:gap-12 lg:py-14">
          <div className="lg:col-span-7">
            <p className="eyebrow">Web design, online shops and social media</p>
            <h1 className="h1 lg:text-[4.25rem]">Digital Experiences Built <span className="text-violet">Around You.</span></h1>
            <p className="lead mt-5 max-w-xl sm:text-xl">HKCreative creates professional websites, online shops, branding and social media content for individuals, creators, startups and organisations.</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/contact" className="btn btn-primary">Book a Free Consultation <ArrowRight size={16} aria-hidden="true" /></Link>
              <Link href="/portfolio" className="btn btn-secondary">View My Work</Link>
            </div>
          </div>
          <div className="lg:col-span-5"><RobotHero /></div>
        </div>
      </section>

      <section aria-label="Why work with HKCreative" className="border-b border-line bg-white">
        <ul className="wrap grid gap-5 py-6 sm:grid-cols-2 lg:grid-cols-4">
          {trust.map(({ icon: Icon, title, text }) => (
            <li key={title} className="flex gap-3">
              <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-lilac text-violet"><Icon size={18} aria-hidden="true" /></span>
              <p className="text-sm leading-snug"><strong className="block">{title}</strong><span className="text-body">{text}</span></p>
            </li>
          ))}
        </ul>
      </section>

      <section className="section" aria-labelledby="who-h">
        <div className="wrap">
          <SectionHeading id="who-h" eyebrow="Who I work with" title="Whoever you are, it starts with you.">From one person with an idea to an established organisation.</SectionHeading>
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {audienceCards.map(({ id, icon: Icon, title, text }) => (
              <li key={id} className="card flex flex-col !p-6">
                <Icon size={24} aria-hidden="true" className="text-violet" />
                <h3 className="mt-3 text-lg font-bold">{title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-body">{text}</p>
                <Link href={`/contact?for=${id}`} className="text-link mt-3 inline-block py-1 text-sm">Start a conversation<span className="sr-only">: {title}</span></Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section border-t border-line" aria-labelledby="work-h">
        <div className="wrap">
          <SectionHeading id="work-h" eyebrow="Portfolio" title="Recent work">Client websites come first. Every project is labelled.</SectionHeading>
          <FeaturedProjects />
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <Link href="/contact" className="btn btn-primary">Start a project like these <ArrowRight size={16} aria-hidden="true" /></Link>
            <Link href="/portfolio" className="btn btn-secondary">View all projects</Link>
          </div>
        </div>
      </section>

      <section className="section border-t border-line bg-white" aria-labelledby="services-h">
        <div className="wrap">
          <SectionHeading id="services-h" eyebrow="Services" title="What do you need help with?">Four services, side by side. Not sure? <Link href="/contact?service=unsure" className="text-link">Ask me and I’ll suggest a first step</Link>.</SectionHeading>
          <ServiceCompare />
          <p className="mt-6 text-center"><Link href="/pricing" className="text-link">Compare packages and prices</Link></p>
        </div>
      </section>

      <section className="section" aria-labelledby="social-h">
        <div className="wrap grid items-center gap-10 lg:grid-cols-2">
          <div>
            <p className="eyebrow">Social media marketing</p>
            <h2 id="social-h" className="h2">Short videos I’ve published</h2>
            <p className="lead mt-4">Real TikToks for local food businesses, March 2025. I agree a strategy with you, make the content, schedule it and report back on what worked.</p>
            <div className="mt-7 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
              <Link href="/contact?service=social" className="btn btn-primary">Discuss Your Social Media <ArrowRight size={16} aria-hidden="true" /></Link>
              <Link href={`/work/${tiktokCampaign.slug}`} className="text-link text-sm">See the figures</Link>
            </div>
          </div>
          <ul className="grid grid-cols-3 gap-3">
            {tiktokCampaign.gallery!.map((v, i) => (
              <li key={v.src}>
                <div className="relative aspect-[9/16] overflow-hidden rounded-xl"><Image src={v.src} alt={v.alt} fill sizes="(min-width: 1024px) 190px, 30vw" className="object-cover" /></div>
                <p className="mt-2 text-sm font-semibold">{tiktokCampaign.results![i].name}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="on-dark section" aria-labelledby="founder-h">
        <div className="wrap grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <Image src={founder.photo} alt={founder.photoAlt} width={1000} height={1000} sizes="(min-width: 1024px) 300px, 240px" className="h-auto w-60 rounded-2xl lg:w-full" />
            <FounderSocials className="font-semibold text-white underline underline-offset-4" />
          </div>
          <div className="lg:col-span-5">
            <p className="mb-4 text-xs font-bold tracking-[0.18em] text-violet-light uppercase">Meet the creator and founder</p>
            <h2 id="founder-h" className="h2">I’m Hamza Khalid, creator and founder of HKCreative.</h2>
            <p className="mt-5 max-w-lg text-lg leading-relaxed text-white/85">Before building websites I spent years in business management, customer service and financial services, then trained in web development at Le Wagon in London. You know your own story better than anyone: I ask, listen, then build the website and content that show it off.</p>
            <p className="mt-4 text-lg font-semibold">You deal with me directly, from first message to launch.</p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Link href="/contact" className="btn btn-light">Book a Free Consultation <ArrowRight size={16} aria-hidden="true" /></Link>
              <Link href="/about" className="btn btn-ghost">Read my story</Link>
            </div>
          </div>
          <dl className="lg:col-span-4">
            {worries.map(([q, a]) => <div key={q} className="border-t border-white/20 py-5"><dt className="font-display text-lg font-bold">{q}</dt><dd className="mt-1.5 text-white/75">{a}</dd></div>)}
          </dl>
        </div>
      </section>

      <section className="section" aria-labelledby="process-h">
        <div className="wrap">
          <SectionHeading id="process-h" eyebrow="How a project goes" title="Four clear steps." />
          <Tabs label="Project steps" tabs={processSteps.map((s, i) => ({
            name: `0${i + 1} ${s.title}`,
            panel: (
              <div className="grid gap-8 lg:grid-cols-12">
                <p className="h3 lg:col-span-4">{s.text}</p>
                <dl className="grid gap-6 sm:grid-cols-2 lg:col-span-8">
                  <div><dt className="text-xs font-bold tracking-[0.18em] text-violet uppercase">What I do</dt><dd className="mt-2">{s.we}</dd></div>
                  <div><dt className="text-xs font-bold tracking-[0.18em] text-violet uppercase">Your part</dt><dd className="mt-2">{s.you}</dd></div>
                </dl>
              </div>
            ),
          }))} />
        </div>
      </section>

      {testimonials.length > 0 && (
        <section className="section" aria-labelledby="quotes-h">
          <div className="wrap">
            <SectionHeading id="quotes-h" eyebrow="Testimonials" title="What clients say" />
            <ul className="grid gap-5 md:grid-cols-3">{testimonials.map((t) => <li key={t.name} className="card"><blockquote>“{t.quote}”</blockquote><p className="mt-4 text-sm font-semibold">{t.name}, {t.business}</p></li>)}</ul>
          </div>
        </section>
      )}

      <div className="border-t border-line"><FaqList faqs={[audienceFaq, costFaq, timeFaq, monthlyFaq, techFaq]} /></div>

      {/* id keeps older /#contact links working */}
      <section id="contact" className="section border-t border-line bg-white" aria-labelledby="enquire-h">
        <div className="wrap grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 id="enquire-h" className="h2">Ready to start? Send me a few lines.</h2>
            <p className="lead mt-4">No jargon needed. I’ll reply by email and arrange a free consultation.</p>
            <p className="mt-6">Rather chat? <a href={`https://wa.me/${phone.whatsapp}`} target="_blank" rel="noopener noreferrer" className="text-link">Message me on WhatsApp<span className="sr-only"> (opens in a new tab)</span></a></p>
            <p className="mt-2 break-words">Or email <a href={`mailto:${email}`} className="text-link">{email}</a></p>
          </div>
          <div className="lg:col-span-7"><ContactForm compact /></div>
        </div>
      </section>
      <InstagramFeed />
    </PageShell>
  )
}
