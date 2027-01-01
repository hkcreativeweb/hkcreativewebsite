import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, Plus } from 'lucide-react'
import { PageShell } from '@/components/PageShell'
import { SectionHeading } from '@/components/blocks'
import { Tabs } from '@/components/Tabs'
import { Signature } from '@/components/Signature'
import { completedCourses } from '@/data/learning'
import { phone } from '@/data/contact'
import { founder } from '@/data/founder'
import { FounderSocials } from '@/components/FounderSocials'
import { pageMetadata } from '@/lib/seo'

export const metadata: Metadata = pageMetadata({
  title: 'About Hamza Khalid, Founder of HKCreative | Surrey',
  description: 'Meet Hamza Khalid, founder of HKCreative in Surrey, creating websites, branding and social media for individuals and organisations.',
  path: '/about',
})

// Only dates confirmed by the founder are shown
const journey = [
  { title: 'Business management and leadership', when: 'December 2015 to 2022', where: 'Management roles at Blue Arrow Gatwick Limited', did: ['Managing employer accounts in aviation and logistics', 'Supervising and training consultants', 'Workforce planning and operational reporting', 'Managing customer service standards', 'Working to contractual deadlines and service targets'], learned: 'I know what it is to manage people, deliver a service and keep a customer, all at once.' },
  { title: 'Customer service and systems support', where: 'Utility Warehouse and SAFE I.S.', did: ['Subject Matter Expert and Floorwalker at Utility Warehouse: supporting and coaching contact-centre agents', 'Helping resolve complex queries and improve processes', 'Remedial Sales Consultant at SAFE I.S.: assessing needs and resolving queries', 'Keeping accurate CRM records'], learned: 'Listen properly, explain clearly, and follow things through.' },
  { title: 'Financial services', where: 'Financial Support Advisor at Santander Consumer Finance', did: ['Supporting customers in complex and vulnerable financial circumstances', 'Keeping accurate case records and handling confidential information', 'Escalating sensitive cases appropriately', 'Supporting customers in line with FCA Consumer Duty and Treating Customers Fairly principles', 'Providing systems support and expertise'], learned: 'People deserve patience and plain answers, and their information deserves care.' },
  { title: 'Technology education at Le Wagon', when: 'July to October 2024', where: 'Nine-week intensive Web Development Bootcamp, London', did: ['HTML and CSS', 'JavaScript', 'Ruby and Ruby on Rails', 'SQL and databases', 'Git and GitHub'], learned: 'The technical grounding to build what I could previously only describe.' },
  { title: 'Freelance web development', when: 'Since March 2024', where: 'Freelance digital designer and web developer', did: ['Building responsive Shopify and WordPress websites for small businesses', 'This began before my bootcamp and continued alongside it'], learned: 'People need a website they understand and can keep up to date.' },
  { title: 'The HKCreative journey', when: 'Today', where: 'Founder of HKCreative', did: ['Website design and development', 'Branding and visual design', 'Social media marketing and content'], learned: 'Everything above, brought to one aim: helping people and organisations connect with their audience.' },
]

const education = [
  ['Web Development Bootcamp', 'Le Wagon, London', 'Intensive, hands-on training in full-stack development. It is the technical foundation for the websites I design and build.'],
  ['Extended Certificate in Law', 'BTEC Level 3', 'A disciplined, analytical approach: reading closely, reasoning carefully and paying attention to the detail.'],
  ['National Extended Certificate in Information Technology', 'BTEC Level 3', 'A grounding in information systems and how technology supports the way a business operates.'],
  ['Customer Service Qualification', 'NCFE Level 2', 'A structured understanding of client care, so your experience of the project matters as much as the result.'],
  ['Certificate in Counselling Skills', 'TQUK Level 2', 'Active listening and empathy: understanding what you need before recommending a solution.'],
]

const differences = [
  ['Understanding You', 'I consider your goals, your audience and your day-to-day challenges.'],
  ['Human Communication', 'I listen carefully and explain things clearly.'],
  ['Creative Design', 'I create distinctive digital experiences that reflect you.'],
  ['Practical Technology', 'I build responsive websites and digital content with usability in mind.'],
]

const services = [
  { title: 'Web Development', enquiry: 'website', image: '/images/portfolio/ramadan-2027-desktop-1200.webp', alt: 'Ramadan 2027, a website built by HKCreative', intro: 'Personal, creator, portfolio and corporate websites, and online stores, that explain who you are and make it easy to get in touch.', items: [['Website design and development', 'planned around what your customers need to do'], ['Shopify websites', 'sell online and manage products and orders yourself'], ['WordPress websites', 'edit your own pages and posts'], ['Responsive websites', 'comfortable to use on phone, tablet and desktop'], ['Updates and ongoing support', 'keep it accurate and working']] },
  { title: 'Social Media Marketing', enquiry: 'social', image: '', alt: '', intro: 'A plan for what you post and why, so your pages have direction.', items: [['Social media marketing', 'stay visible to the people you want to reach and invite them to enquire']] },
  { title: 'Branding', enquiry: 'branding', image: '/images/portfolio/rizqshop-desktop-1200.webp', alt: 'RizqShop brand and online shop', intro: 'Personal or organisation branding that reflects the quality of your work.', items: [['Branding and visual design', 'colours, type and graphics that look like you everywhere'], ['Digital brand development', 'the same voice across your website and social pages']] },
  { title: 'Digital Content', enquiry: 'social', image: '', alt: '', intro: 'Words, pictures and short video that show what you actually do.', items: [['Social media content creation', 'posts and videos made for you, so you are not starting from a blank screen']] },
]

const steps = [
  ['Discover', 'Understand the business, audience and goals.', 'I ask about what you do, who you serve and what is getting in the way.'],
  ['Plan', 'Agree on the direction, scope and priorities.', 'You know what will be made, what it costs and what comes first.'],
  ['Create', 'Design, develop and review the work together.', 'You see it as it takes shape and tell me what to change.'],
  ['Launch', 'Deliver the project and explain next steps and available support.', 'I publish, show you around and agree what help you would like afterwards.'],
]

export default function AboutPage() {
  return (
    <PageShell crumbs={[{ name: 'About', path: '/about' }]}>
      <header className="on-dark">
        <div className="wrap py-16 lg:py-28">
          <p className="mb-5 text-xs font-bold tracking-[0.18em] text-violet-light uppercase">About HKCreative</p>
          <h1 className="max-w-5xl font-display text-[2.75rem] leading-[1.02] font-bold tracking-tight sm:text-6xl lg:text-7xl">Built on Business Experience. Driven by Human Connection.</h1>
          <p className="mt-7 max-w-2xl text-lg leading-relaxed text-white/80">HKCreative is a digital creative business that brings together technology, business understanding and customer-focused thinking.</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a href="#founder" className="btn btn-light">Meet the Creator and Founder</a>
            <a href="#services" className="btn btn-ghost">Explore My Services</a>
            <Link href="/contact" className="btn btn-ghost">Start Your Project <ArrowRight size={16} aria-hidden="true" /></Link>
          </div>
        </div>
      </header>

      <section id="founder" className="wrap section grid gap-10 lg:grid-cols-12" aria-labelledby="hello-h">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <Image src={founder.photo} alt={founder.photoAlt} width={1000} height={1000} sizes="(min-width: 1024px) 400px, 92vw" className="mb-6 h-auto w-full max-w-md rounded-2xl" />
            <p className="eyebrow">Meet the creator and founder</p>
            <h2 id="hello-h" className="h2">I’m Hamza Khalid, the founder of HKCreative.</h2>
            <FounderSocials />
          </div>
        </div>
        <div className="space-y-5 text-lg leading-relaxed lg:col-span-7 lg:col-start-6">
          <p>My journey into web development began with a background in business management, customer service and financial services. Over almost a decade in customer-facing and operational roles, I learned how important communication, trust and understanding people are to the success of a business.</p>
          <p>Working in management taught me the value of leadership and understanding business needs. My experience in financial services strengthened my attention to detail and professional responsibility, while my studies in law and customer service shaped how I approach problems and relationships.</p>
          <p>I later developed my technical skills through Le Wagon’s intensive Web Development Bootcamp in London, bringing together my business experience and a growing passion for digital creativity.</p>
          <p className="border-l-2 border-violet pl-5 font-display text-2xl leading-snug font-bold sm:text-3xl">I founded HKCreative around a simple belief. People and organisations need to connect with their audience to grow.</p>
          <p>Today, I bring that understanding into website development, branding and social media marketing. My aim is to help individuals, creators, startups, charities and companies of any size communicate their value, present themselves confidently and build meaningful relationships with their audience.</p>
          <p>At HKCreative, I believe good digital work starts with listening. I take the time to understand you, your audience and your goals so that the work reflects who you are and where you want to go.</p>
          <Signature />
        </div>
      </section>

      <section className="section bg-white" aria-labelledby="journey-h">
        <div className="wrap grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4"><SectionHeading id="journey-h" eyebrow="My professional journey" title="How I got here">Select a chapter to read it. Some of these overlapped.</SectionHeading></div>
          <ol className="border-l-2 border-ink/15 lg:col-span-7 lg:col-start-6">
            {journey.map((j, i) => (
              <li key={j.title} className="relative pl-7 sm:pl-10">
                <details name="journey" open={i === 0} className="group border-b border-line">
                  <summary className="flex cursor-pointer list-none items-center gap-4 py-6 [&::-webkit-details-marker]:hidden">
                    <span aria-hidden="true" className="absolute top-8 -left-[7px] size-3 rounded-full border-2 border-violet bg-white group-has-[[open]]:bg-violet" />
                    <span className="flex-1">
                      {j.when && <span className="block text-xs font-bold tracking-[0.18em] text-violet uppercase">{j.when}</span>}
                      <span className="block font-display text-2xl font-bold">{j.title}</span>
                      <span className="block text-sm text-body">{j.where}</span>
                    </span>
                    <Plus size={20} aria-hidden="true" className="shrink-0 text-violet transition-transform group-open:rotate-45" />
                  </summary>
                  <div className="fade-in pb-7">
                    <ul className="list-disc space-y-1.5 pl-5 marker:text-violet">{j.did.map((d) => <li key={d}>{d}</li>)}</ul>
                    <p className="mt-4 text-body"><strong className="text-ink">What it gave me:</strong> {j.learned}</p>
                  </div>
                </details>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section" aria-labelledby="edu-h">
        <div className="wrap grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4"><SectionHeading id="edu-h" eyebrow="Education" title="Education and professional development" /></div>
          <dl className="lg:col-span-7 lg:col-start-6">
            {education.map(([title, level, value]) => <div key={title} className="grid gap-2 border-t border-line py-6 sm:grid-cols-2 sm:gap-6"><dt><span className="block text-xs font-bold tracking-[0.18em] text-violet uppercase">{level}</span><span className="mt-1 block font-display text-lg font-bold">{title}</span></dt><dd className="text-body">{value}</dd></div>)}
          </dl>
          {completedCourses.length > 0 && (
            <div className="lg:col-span-7 lg:col-start-6">
              <h3 className="h3">Continued learning</h3>
              <ul className="mt-3 space-y-2">{completedCourses.map((c) => <li key={c.title}><strong>{c.title}</strong>, {c.provider}, {c.completed}{c.url && <> · <a href={c.url} target="_blank" rel="noopener noreferrer" className="text-link">Certificate<span className="sr-only"> for {c.title} (opens in a new tab)</span></a></>}</li>)}</ul>
            </div>
          )}
        </div>
      </section>

      <section className="on-dark section" aria-labelledby="why-h">
        <div className="wrap grid gap-10 lg:grid-cols-12">
          <h2 id="why-h" className="h1 lg:col-span-5">Why I created HKCreative.</h2>
          <div className="space-y-5 text-lg leading-relaxed text-white/85 lg:col-span-6 lg:col-start-7">
            <p className="font-display text-2xl leading-snug font-bold text-white sm:text-3xl">Your online presence should open doors.</p>
            <p>Whether you’re building a personal brand, launching a business, showcasing your talent or representing an established organisation, how you present yourself online matters.</p>
            <p>I created HKCreative to bring websites, branding and social media together under one creative vision, giving you the tools to stand out, connect with your audience and build a stronger digital presence.</p>
            <p>Too often, people find themselves working with separate designers, developers and marketing teams. The result can be inconsistent branding, unclear direction and unnecessary expense.</p>
            <p>HKCreative brings everything together.</p>
            <p>From a professional portfolio or bespoke website to a complete brand identity and social media content, every project is designed around your goals, your audience and the impression you want to make.</p>
            <h3 className="h3 pt-6 text-white">Built to make an impression</h3>
            <p>A great website can do more than look good. It can showcase your expertise, attract enquiries, introduce your services and give people a reason to choose you.</p>
            <p>A distinctive brand helps people recognise and remember you. Well-planned social content gives you more opportunities to connect with the people who matter to you.</p>
            <p>Together, these create a digital presence that looks professional, communicates clearly and gives you room to grow.</p>
            <h3 className="h3 pt-6 text-white">A personal approach</h3>
            <p>My background in management, financial services, customer service, law and technology has shaped the way I work. I understand the importance of trust, clear communication and delivering a service that genuinely meets people’s needs.</p>
            <p>As the founder of HKCreative, I work directly with you from the first conversation through to launch. You’ll have a clear understanding of what we’re building, why it matters and how it supports your goals.</p>
            <h3 className="h3 pt-6 text-white">Your next chapter starts here</h3>
            <p>Whether you’re an individual with an ambitious idea, a creator ready to elevate your brand or an organisation looking to strengthen its online presence, HKCreative is ready to help.</p>
            <p><strong className="text-white">Let’s create a digital presence that puts you in the best position to succeed.</strong></p>
            <p>Book your free consultation and let’s bring your vision to life.</p>
            <Link href="/contact" className="btn btn-light">Book a Free Consultation <ArrowRight size={16} aria-hidden="true" /></Link>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="diff-h">
        <div className="wrap">
          <SectionHeading id="diff-h" eyebrow="My approach" title="What makes it different" />
          <ol className="border-t border-ink">
            {differences.map(([t, d], i) => <li key={t} className="grid gap-2 border-b border-line py-6 lg:grid-cols-12 lg:items-baseline"><span aria-hidden="true" className="text-sm font-semibold text-violet lg:col-span-1">0{i + 1}</span><h3 className="font-display text-2xl font-bold sm:text-3xl lg:col-span-5">{t}</h3><p className="text-lg text-body lg:col-span-6">{d}</p></li>)}
          </ol>
        </div>
      </section>

      <section id="services" className="section bg-white" aria-labelledby="services-h">
        <div className="wrap">
          <SectionHeading id="services-h" eyebrow="Services" title="What I can do for your business" />
          <div className="space-y-16">
            {services.map((s) => (
              <article key={s.title} className="grid gap-8 border-t border-line pt-10 lg:grid-cols-12">
                <div className="lg:col-span-5">
                  <h3 className="font-display text-3xl font-bold">{s.title}</h3>
                  <p className="lead mt-3">{s.intro}</p>
                  <Link href={`/contact?service=${s.enquiry}`} className="btn btn-secondary mt-6">Enquire<span className="sr-only"> about {s.title}</span> <ArrowRight size={16} aria-hidden="true" /></Link>
                </div>
                <div className="lg:col-span-6 lg:col-start-7">
                  {s.image && <Image src={s.image} alt={s.alt} width={1200} height={750} sizes="(min-width: 1024px) 600px, 92vw" className="mb-6 h-auto w-full rounded-lg border border-line" />}
                  <ul className="space-y-3">{s.items.map(([name, value]) => <li key={name}><strong>{name}:</strong> <span className="text-body">{value}.</span></li>)}</ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="process-h">
        <div className="wrap">
          <SectionHeading id="process-h" eyebrow="Process" title="Four steps, together" />
          <Tabs label="Project steps" tabs={steps.map(([name, lead, text], i) => ({
            name: `0${i + 1} ${name}`,
            panel: <div className="grid gap-6 lg:grid-cols-2"><p className="h2">{lead}</p><p className="lead">{text}</p></div>,
          }))} />
        </div>
      </section>

      <section id="work-with-me" className="border-t border-line bg-lilac" aria-labelledby="work-h">
        <div className="wrap grid items-end gap-8 pt-16 lg:grid-cols-12 lg:pt-24">
          <div className="pb-16 lg:col-span-8 lg:pb-24">
            <h2 id="work-h" className="h1">Let’s Build Something That Connects.</h2>
            <p className="lead mt-5 max-w-2xl">Whether you need a new website, a stronger brand or a clearer social media strategy, I’d love to hear about you and what you’re working towards.</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/contact" className="btn btn-primary">Discuss Your Project <ArrowRight size={16} aria-hidden="true" /></Link>
              <a href={`https://wa.me/${phone.whatsapp}`} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">Message on WhatsApp<span className="sr-only"> (opens in a new tab)</span></a>
            </div>
          </div>
          <div aria-hidden="true" className="relative hidden h-72 lg:col-span-3 lg:col-start-10 lg:block">
            <Image src="/images/robot.webp" alt="" fill sizes="260px" className="object-contain object-bottom" />
          </div>
        </div>
      </section>
    </PageShell>
  )
}
