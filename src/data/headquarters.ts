import { getProject } from '@/data/projects'
import { showProjects } from '@/data/showroom'

// The homepage tour: which projects hang in the hall, and what each object in the services ring says.

/** Hall order. The rest are one click away on /portfolio. */
const hall = ['set-your-watch', 'rizqshop', 'aeronexa', 'great-british-rail', 'fuel-crisis-england', 'sky-empire', 'ramadan-2027', 'sultan-and-grove']

export const hallProjects = hall.map((slug) => {
  const p = showProjects.find((x) => x.slug === slug)!
  return { slug, name: p.name, title: p.title, kind: p.kind, description: getProject(slug)!.showcase?.what ?? p.description, image: p.image!, action: p.story.action }
})
export type HallProject = (typeof hallProjects)[number]

export type ServiceShape = 'browser' | 'parcel' | 'layers' | 'network' | 'dial' | 'cube' | 'steps' | 'gears'
export interface HqService {
  id: string
  name: string
  shape: ServiceShape
  text: string
  gets: string[]
  suits: string
  /** A published project that shows this service. Leave out where there isn't one. */
  proof?: { slug: string; text: string }
  more: { href: string; label: string }
  /** One of the values the enquiry form accepts */
  enquiry: string
}

export const hqServices: HqService[] = [
  {
    id: 'websites', name: 'Website development', shape: 'browser',
    text: 'A website designed around your business, then built by hand. No recycled theme.',
    gets: ['Pages planned around what your customers ask', 'Layouts for phone, tablet and desktop', 'Enquiry form, call and WhatsApp buttons', 'Basic search setup and a walkthrough at launch'],
    suits: 'You need a first website, or the one you have no longer looks like you.',
    proof: { slug: 'set-your-watch', text: 'Set Your Watch, a live website' },
    more: { href: '/services', label: 'All website services' }, enquiry: 'website',
  },
  {
    id: 'ecommerce', name: 'E-commerce development', shape: 'parcel',
    text: 'An online shop that’s simple to browse and simple to buy from, on Shopify or custom built.',
    gets: ['Product and collection pages with filters', 'Basket and checkout', 'Payments set up on your own accounts', 'Delivery, returns and privacy pages'],
    suits: 'You sell in person or through social media and want orders to come in by themselves.',
    proof: { slug: 'rizqshop', text: 'RizqShop, a live online shop' },
    more: { href: '/services#ecommerce', label: 'More on online shops' }, enquiry: 'ecommerce',
  },
  {
    id: 'web-apps', name: 'Custom web applications', shape: 'layers',
    text: 'Software that runs in the browser: planners, calculators, dashboards and tools shaped to one job.',
    gets: ['The steps mapped out before any code', 'Screens you can click through early', 'Checks for wrong or missing information', 'Notes so somebody else could look after it'],
    suits: 'A spreadsheet or an off-the-shelf app nearly does what you need, but not quite.',
    proof: { slug: 'great-british-rail', text: 'Great British Rail, a planning demonstration' },
    more: { href: '/contact?service=unsure', label: 'Describe your idea' }, enquiry: 'unsure',
  },
  {
    id: 'ai', name: 'AI-powered solutions', shape: 'network',
    text: 'AI put to work on a specific task, such as answering common questions or sorting enquiries, with a person still in charge.',
    gets: ['An honest view of whether AI is the right tool', 'A small trial before anything bigger', 'Clear limits on what it may do and see', 'A way for people to reach a human'],
    suits: 'The same questions or the same sorting take up hours every week.',
    more: { href: '/contact?service=unsure', label: 'Ask if it would help' }, enquiry: 'unsure',
  },
  {
    id: 'platforms', name: 'Interactive platforms', shape: 'dial',
    text: 'Pages people use instead of only reading: live data, comparisons and tools that explain something difficult.',
    gets: ['Information turned into something to try', 'Sources and dates shown beside the figures', 'Controls that work by touch, mouse and keyboard', 'A plan for keeping the data up to date'],
    suits: 'You have facts or figures that people find hard to follow.',
    proof: { slug: 'fuel-crisis-england', text: 'Fuel Crisis England, a live website' },
    more: { href: '/portfolio', label: 'See more projects' }, enquiry: 'unsure',
  },
  {
    id: '3d', name: '3D web experiences', shape: 'cube',
    text: 'Real 3D in the browser with nothing to install, like the building you’re moving through now.',
    gets: ['Products, places or ideas you can turn and explore', 'Lighter versions for phones', 'A still version for devices that can’t run 3D', 'The same information in ordinary text'],
    suits: 'What you sell is easier to understand when people can look around it.',
    proof: { slug: 'aeronexa', text: 'AeroNexa, a concept with a 3D terminal' },
    more: { href: '/portfolio?filter=interactive-3d', label: 'See 3D work' }, enquiry: 'unsure',
  },
  {
    id: 'transformation', name: 'Digital transformation', shape: 'steps',
    text: 'Moving a business off paper, phone calls and scattered files, one sensible step at a time.',
    gets: ['A look at how work gets done today', 'A short list of changes, in order of use', 'Tools that fit what you already pay for', 'Help for the people who’ll use them'],
    suits: 'You know things could run more smoothly but not where to start.',
    more: { href: '/about', label: 'How I work' }, enquiry: 'partnership',
  },
  {
    id: 'automation', name: 'Business automation', shape: 'gears',
    text: 'Repeated jobs handed to software: confirmations, reminders, and copying details between systems.',
    gets: ['The repeated jobs written down and timed', 'Your existing tools connected where they allow it', 'An alert when something needs a person', 'A manual way round if a service is down'],
    suits: 'You type the same thing into more than one place.',
    more: { href: '/contact?service=unsure', label: 'Tell me the job' }, enquiry: 'unsure',
  },
]
