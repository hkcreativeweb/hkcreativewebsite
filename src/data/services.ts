export interface Service {
  id: string
  name: string
  short: string
  gets: string[]
  benefit: string
  enquiries: string
}

export const webServices: Service[] = [
  {
    id: 'custom-design',
    name: 'Custom website design',
    short: 'A design built around you and your audience, not a recycled theme.',
    gets: ['Page layouts planned around your goals', 'Colours, type and imagery that match your brand', 'Designs for phone, tablet and desktop', 'Review rounds before anything is final'],
    benefit: 'You look as credible as your work is, and stand apart from others using the same templates.',
    enquiries: 'Visitors see what you offer and why to choose you within seconds, with an obvious next step on every page.',
  },
  {
    id: 'business-websites',
    name: 'Business and corporate websites',
    short: 'A clear, professional home online for a company or organisation of any size.',
    gets: ['Home, services, about and contact pages', 'Enquiry form, click-to-call and WhatsApp buttons', 'Basic search engine setup', 'Launch support and a walkthrough'],
    benefit: 'People can check what you do, trust you and get in touch at any hour.',
    enquiries: 'Every page answers a buying question and offers an easy way to contact you while interest is high.',
  },
  {
    id: 'personal-websites',
    name: 'Personal websites',
    short: 'Your own place online, for your name, your story and your work.',
    gets: ['Pages about you and what you do', 'Links to your social profiles', 'Contact form or booking link', 'A layout that works on any screen'],
    benefit: 'One address you control, whatever happens to any single social platform.',
    enquiries: 'People who look you up find a clear introduction and an easy way to get in touch.',
  },
  {
    id: 'professional-portfolios',
    name: 'Professional portfolios',
    short: 'Show your work properly, for freelancers, creatives and job seekers.',
    gets: ['Project galleries and case study pages', 'Your skills, experience and background', 'Downloadable CV if you want one', 'Easy ways to add new work'],
    benefit: 'Clients and employers can judge your work for themselves in one place.',
    enquiries: 'A clear next step beside your best work invites people to contact you.',
  },
  {
    id: 'creator-websites',
    name: 'Creator and influencer websites',
    short: 'Bring your content, links, collaborations and shop together.',
    gets: ['Links to your channels and latest content', 'A page for collaborations and brand enquiries', 'Space for a media kit', 'Merchandise or product links'],
    benefit: 'Gives your audience and potential partners one home that looks like you.',
    enquiries: 'Brands and followers know exactly where to ask and what you offer.',
  },
  {
    id: 'personal-branding',
    name: 'Personal branding',
    short: 'A consistent look and voice for you as a person.',
    gets: ['Colours, type and visual style', 'Profile and cover graphics', 'Post templates', 'Wording for your introduction'],
    benefit: 'You become easier to recognise and remember across every platform.',
    enquiries: 'A consistent presence helps people feel they know you before they message.',
  },
  {
    id: 'ecommerce',
    name: 'Online stores and e-commerce',
    short: 'Online shops and ordering that are simple to browse and buy from.',
    gets: ['Product and collection pages with filtering', 'Basket and checkout through Shopify or a custom build', 'Payment provider set up on your own accounts', 'Delivery, returns and privacy page structure'],
    benefit: 'Sell outside opening hours and beyond your local area, with a shop you can keep adding to.',
    enquiries: 'Clear product information and a short route to checkout remove the doubts that make shoppers leave.',
  },
  {
    id: 'landing-pages',
    name: 'Landing pages',
    short: 'One focused page for one offer, campaign or advert.',
    gets: ['A single persuasive page with one clear action', 'Headline, benefits, proof and questions in a logical order', 'Lead form connected to your inbox', 'Fast loading for visitors arriving from adverts'],
    benefit: 'Test an offer or run a campaign without rebuilding your whole website.',
    enquiries: 'With no distractions, more of your advertising traffic reaches the form.',
  },
  {
    id: 'redesigns',
    name: 'Website redesigns',
    short: 'Turn a dated or awkward website into one you are proud to share.',
    gets: ['Review of what is working and what is not', 'New design and mobile layout', 'Content moved and tidied', 'Redirects so old links and search listings still work'],
    benefit: 'Keep what you have already earned while fixing what puts customers off.',
    enquiries: 'Faster pages, clearer wording and visible contact options give existing visitors fewer reasons to leave.',
  },
  {
    id: 'mobile',
    name: 'Mobile optimisation',
    short: 'A site that feels effortless on the phone in your customer’s hand.',
    gets: ['Layouts designed for small screens first', 'Readable text and comfortably sized buttons', 'Lighter images and faster loading', 'Testing across screen sizes'],
    benefit: 'Many people will first see you on their phone. A smooth experience protects your reputation.',
    enquiries: 'Tap-to-call, tap-to-message and short forms make enquiring quick while on the move.',
  },
  {
    id: 'seo',
    name: 'Search engine optimisation',
    short: 'Help Google understand your business so the right people can find it.',
    gets: ['Unique page titles and descriptions', 'Structured headings and internal links', 'Sitemap and structured data', 'Keyword-aware copy that still reads naturally'],
    benefit: 'Builds long-term visibility that does not stop when an advert budget runs out. Rankings take time and cannot be guaranteed.',
    enquiries: 'People searching for your service are already interested, so they are more likely to get in touch.',
  },
  {
    id: 'support',
    name: 'Maintenance and ongoing support',
    short: 'Updates, fixes and improvements after launch.',
    gets: ['Content and image updates', 'Software and security updates', 'Checks on forms and key pages', 'Advice on what to improve next'],
    benefit: 'Your website stays accurate and dependable without you having to learn the technical side.',
    enquiries: 'A current, working site keeps trust high and makes sure enquiries are not lost to a broken form.',
  },
]

export const socialServices = [
  { name: 'Social media strategy', text: 'Goals, audience, platforms and themes agreed before anything is posted.' },
  { name: 'Content creation', text: 'Graphics, photos, captions and video made for you.' },
  { name: 'Instagram management', text: 'Feed, stories and reels planned and published consistently.' },
  { name: 'Facebook marketing', text: 'Posts, offers and local community content that reaches people nearby.' },
  { name: 'TikTok content strategy', text: 'Short videos with strong openings, built around what people actually watch.' },
  { name: 'LinkedIn marketing', text: 'Useful, credible posts that put you in front of professional audiences.' },
  { name: 'Reels and short-form video', text: 'Filming, editing and captions for vertical video.' },
  { name: 'Social media branding', text: 'Profile, cover and post styles that look unmistakably like you.' },
  { name: 'Content calendars', text: 'See what is going out and when, and approve it in advance.' },
  { name: 'Community management', text: 'Replies to comments and messages so interested people are not ignored.' },
  { name: 'Paid advertising management', text: 'Targeted campaigns with an agreed budget. Ad spend is paid separately to the platform.' },
  { name: 'Reporting and optimisation', text: 'Plain-English reports on what worked and what changes next.' },
]

export const growSteps = [
  { title: 'Brand discovery', text: 'I learn what you do, what makes you different and what a good month looks like.' },
  { title: 'Audience research', text: 'I work out who you want to reach, where they spend time and what they care about.' },
  { title: 'Strategy development', text: 'Together we choose platforms, content themes, posting rhythm and the actions you want people to take.' },
  { title: 'Content production', text: 'I plan, film, design and write. You approve before it goes live.' },
  { title: 'Publishing and engagement', text: 'I post on schedule and keep the conversation going.' },
  { title: 'Reporting and optimisation', text: 'I review the numbers with you, keep what works and change what does not.' },
]

export const processSteps = [
  { title: 'Discover', text: 'I get to know you and your goals.', we: 'Listen, ask about your audience and look at what you have now.', you: 'Tell me what you do and what a good result looks like.' },
  { title: 'Plan', text: 'I set out a clear strategy.', we: 'Set out pages, content, platforms, timescale and a written quote.', you: 'Ask questions, adjust the scope and give the go-ahead.' },
  { title: 'Create', text: 'I design, develop and produce your content.', we: 'Design the look, build the website and prepare your content.', you: 'Review as I go and tell me what to change.' },
  { title: 'Launch & Grow', text: 'I launch it and help improve your digital presence.', we: 'Test, publish, show you around and improve what matters.', you: 'Start welcoming enquiries, with support available if you want it.' },
]

// The four services compared side by side. `id` is the value the enquiry form preselects.
// Prices must match data/packages.ts.
export const mainServices = [
  { id: 'website', name: 'Website development', benefit: 'Personal, creator, portfolio and corporate websites that people trust.', gets: ['Designed around you, phone first', 'Enquiry form, call and WhatsApp buttons', 'Basic search engine setup'], price: 'Quoted to fit', priceNote: 'One-off project, written quote first', href: '/services#personal-websites', link: 'More on websites' },
  { id: 'ecommerce', name: 'Online stores', benefit: 'Sell products to your audience at any hour, wherever they are.', gets: ['Product and collection pages', 'Shopify or a custom-built checkout', 'Payments on your own accounts'], price: 'Quoted to fit', priceNote: 'One-off project, written quote first', href: '/services#ecommerce', link: 'More on online shops' },
  { id: 'branding', name: 'Branding', benefit: 'Personal or organisation branding that people recognise.', gets: ['Logo, colours and type', 'Templates for posts and offers', 'Graphics for your website and pages'], price: 'Quoted to fit', priceNote: 'On its own or with a website', href: '/portfolio?filter=branding', link: 'See brand work' },
  { id: 'social', name: 'Social media', benefit: 'Your pages stay active while you get on with your work.', gets: ['A content plan you approve', 'Short videos, posts and captions', 'Replies and reporting on larger plans'], price: 'From £299', priceNote: 'per month', href: '/social-media', link: 'More on social media' },
] as const
