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
    short: 'A design built around your brand and customers, not a recycled theme.',
    gets: ['Page layouts planned around your goals', 'Colours, type and imagery that match your brand', 'Designs for phone, tablet and desktop', 'Review rounds before anything is final'],
    benefit: 'You look like the established, credible business you are, and stand apart from competitors using the same templates.',
    enquiries: 'Visitors see what you offer and why to choose you within seconds, with an obvious next step on every page.',
  },
  {
    id: 'business-websites',
    name: 'Business websites',
    short: 'A clear, professional home for your business online.',
    gets: ['Home, services, about and contact pages', 'Enquiry form, click-to-call and WhatsApp buttons', 'Basic search engine setup', 'Launch support and a walkthrough'],
    benefit: 'Customers can check what you do, trust you and get in touch at any hour.',
    enquiries: 'Every page answers a buying question and offers an easy way to contact you while interest is high.',
  },
  {
    id: 'ecommerce',
    name: 'E-commerce websites',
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
    benefit: 'Most people check a business on their phone. A smooth experience protects your reputation.',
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
  { name: 'Content creation', text: 'Graphics, photos, captions and video made for your business.' },
  { name: 'Instagram management', text: 'Feed, stories and reels planned and published consistently.' },
  { name: 'Facebook marketing', text: 'Posts, offers and local community content that reaches nearby customers.' },
  { name: 'TikTok content strategy', text: 'Short videos with strong openings, built around what people actually watch.' },
  { name: 'LinkedIn marketing', text: 'Useful, credible posts that put you in front of business buyers.' },
  { name: 'Reels and short-form video', text: 'Filming, editing and captions for vertical video.' },
  { name: 'Social media branding', text: 'Profile, cover and post styles that look unmistakably like you.' },
  { name: 'Content calendars', text: 'See what is going out and when, and approve it in advance.' },
  { name: 'Community management', text: 'Replies to comments and messages so interested people are not ignored.' },
  { name: 'Paid advertising management', text: 'Targeted campaigns with an agreed budget. Ad spend is paid separately to the platform.' },
  { name: 'Reporting and optimisation', text: 'Plain-English reports on what worked and what changes next.' },
]

export const growSteps = [
  { title: 'Brand discovery', text: 'I learn what you sell, what makes you different and what a good month looks like.' },
  { title: 'Audience research', text: 'I work out who you want to reach, where they spend time and what they care about.' },
  { title: 'Strategy development', text: 'Together we choose platforms, content themes, posting rhythm and the actions you want people to take.' },
  { title: 'Content production', text: 'I plan, film, design and write. You approve before it goes live.' },
  { title: 'Publishing and engagement', text: 'I post on schedule and keep the conversation going.' },
  { title: 'Reporting and optimisation', text: 'I review the numbers with you, keep what works and change what does not.' },
]

export const processSteps = [
  { title: 'Discover', text: 'I get to know your business and goals.', we: 'Listen, ask about your customers and look at what you have now.', you: 'Tell me what you do and what a good result looks like.' },
  { title: 'Plan', text: 'I set out a clear strategy.', we: 'Set out pages, content, platforms, timescale and a written quote.', you: 'Ask questions, adjust the scope and give the go-ahead.' },
  { title: 'Create', text: 'I design, develop and produce your content.', we: 'Design the look, build the website and prepare your content.', you: 'Review as I go and tell me what to change.' },
  { title: 'Launch & Grow', text: 'I launch it and help improve your digital presence.', we: 'Test, publish, show you around and improve what matters.', you: 'Start welcoming enquiries, with support available if you want it.' },
]
