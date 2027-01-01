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

// Prices shown here are the published HKCreative rates. "Request a Quote" wherever none has been set.
export const packages: Package[] = [
  {
    id: 'website-launch',
    name: 'Website Launch',
    price: 'Request a Quote',
    priceNote: 'One-off project, quoted to fit',
    ideal: 'Individuals, new ventures and organisations without a website they are happy to share.',
    deliverables: ['Custom responsive design', 'Core pages: home, services, about, contact', 'Enquiry form, call and WhatsApp buttons', 'Basic search engine setup', 'Testing and launch'],
    service: 'website',
  },
  {
    id: 'business-growth',
    name: 'Business Growth',
    price: 'Request a Quote',
    priceNote: 'Project plus optional monthly support',
    ideal: 'Established businesses, creators and organisations who want their website to do more.',
    deliverables: ['Website redesign or expansion', 'Landing pages or online shop features', 'Search engine optimisation', 'Conversion-focused copy and calls to action', 'Social content to support the launch'],
    featured: true,
    service: 'redesign',
  },
  {
    id: 'digital-partnership',
    name: 'Full Digital Partnership',
    price: '£1,000–£1,500',
    priceNote: 'per month',
    ideal: 'Anyone who wants one partner handling website and marketing together.',
    deliverables: ['Full strategy and content direction', 'High-volume short-form video production', 'Website optimisation and conversion improvements', 'Automated replies and lead capture', 'Continuous improvement based on performance'],
    service: 'partnership',
  },
  {
    id: 'social-management',
    name: 'Social Media Management',
    price: 'From £299',
    priceNote: 'per month',
    ideal: 'People and organisations who want to post consistently but do not have the time.',
    deliverables: ['Content strategy', 'Short-form videos every month', 'Brand consistency across posts', 'Larger plans add planning and engagement'],
    service: 'social',
  },
]

export const monthlyPlans = [
  { id: 'starter', name: 'Starter Growth System', price: '£299', desc: 'For consistency and visibility', features: ['8–10 short-form videos a month', 'Basic content strategy', 'Brand consistency support'] },
  { id: 'growth', name: 'Growth System', price: '£499', desc: 'For those ready to scale visibility', features: ['15–20 short-form videos a month', 'Content planning and strategy', 'Website design included in the plan', 'Focus on engagement and enquiries'], featured: true },
  { id: 'pro', name: 'Pro Growth System', price: '£799+', desc: 'For serious growth and scaling', features: ['25–40 videos a month', 'Content and automation integration', 'Full social media execution support', 'Designed for consistent customer flow'] },
]

export const oneOffs = [
  { id: 'content-shoot', service: 'social', name: 'Content shoot session', price: '£100', unit: 'per session', text: 'Up to 1 hour of filming (can be split across 2 days), 10–20 short-form video assets and the raw footage.' },
  { id: 'content-production', service: 'social', name: 'Content production', price: '£25–£40', unit: 'per video, minimum 5', text: 'Filming, editing and captions, one revision per video, optimised for TikTok, Instagram and Facebook.' },
  { id: 'video-campaign', service: 'social', name: '10-video campaign', price: '£350', unit: 'per campaign', text: 'Full filming and editing, captions, posting guidance and optimisation for 2 platforms.' },
  { id: 'growth-report', service: 'seo', name: 'Website growth report', price: '£30–£40', unit: 'one-off', text: 'Search, speed, design and conversion review with a clear action plan. Changes are quoted separately.' },
]
