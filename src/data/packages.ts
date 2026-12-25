export interface Package {
  id: string
  name: string
  price: string
  priceNote: string
  ideal: string
  deliverables: string[]
  featured?: boolean
  service: string
}

// Prices shown here are the published HK Creative rates. "Request a Quote" wherever none has been set.
export const packages: Package[] = [
  {
    id: 'website-launch',
    name: 'Website Launch',
    price: 'Request a Quote',
    priceNote: 'One-off project, quoted to fit',
    ideal: 'New businesses, or those without a website they are happy to share.',
    deliverables: ['Custom responsive design', 'Core pages: home, services, about, contact', 'Enquiry form, call and WhatsApp buttons', 'Basic search engine setup', 'Testing and launch'],
    service: 'website',
  },
  {
    id: 'business-growth',
    name: 'Business Growth',
    price: 'Request a Quote',
    priceNote: 'Project plus optional monthly support',
    ideal: 'Established businesses whose website should be bringing in more enquiries or sales.',
    deliverables: ['Website redesign or expansion', 'Landing pages or online shop features', 'Search engine optimisation', 'Conversion-focused copy and calls to action', 'Social content to support the launch'],
    featured: true,
    service: 'redesign',
  },
  {
    id: 'digital-partnership',
    name: 'Full Digital Partnership',
    price: '£1,000–£1,500',
    priceNote: 'per month',
    ideal: 'Businesses that want one partner handling website and marketing together.',
    deliverables: ['Full strategy and content direction', 'High-volume short-form video production', 'Website optimisation and conversion improvements', 'Automated replies and lead capture', 'Continuous improvement based on performance'],
    service: 'partnership',
  },
  {
    id: 'social-management',
    name: 'Social Media Management',
    price: 'From £299',
    priceNote: 'per month',
    ideal: 'Businesses that know they should post consistently but do not have the time.',
    deliverables: ['Content strategy', 'Short-form videos every month', 'Brand consistency across posts', 'Larger plans add planning and engagement'],
    service: 'social',
  },
]

export const monthlyPlans = [
  { name: 'Starter Growth System', price: '£299', desc: 'For consistency and visibility', features: ['8–10 short-form videos a month', 'Basic content strategy', 'Brand consistency support'] },
  { name: 'Growth System', price: '£499', desc: 'For businesses ready to scale visibility', features: ['15–20 short-form videos a month', 'Content planning and strategy', 'Website design included in the plan', 'Focus on engagement and enquiries'], featured: true },
  { name: 'Pro Growth System', price: '£799+', desc: 'For serious growth and scaling', features: ['25–40 videos a month', 'Content and automation integration', 'Full social media execution support', 'Designed for consistent customer flow'] },
]

export const oneOffs = [
  { name: 'Content shoot session', price: '£100', unit: 'per session', text: 'Up to 1 hour of filming (can be split across 2 days), 10–20 short-form video assets and the raw footage.' },
  { name: 'Content production', price: '£25–£40', unit: 'per video, minimum 5', text: 'Filming, editing and captions, one revision per video, optimised for TikTok, Instagram and Facebook.' },
  { name: '10-video campaign', price: '£350', unit: 'per campaign', text: 'Full filming and editing, captions, posting guidance and optimisation for 2 platforms.' },
  { name: 'Website growth report', price: '£30–£40', unit: 'one-off', text: 'Search, speed, design and conversion review with a clear action plan. Changes are quoted separately.' },
]
