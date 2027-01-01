// Central contact details: reference these instead of hard-coding them in components.
export const phone = {
  display: '+44 7404 197864',
  tel: '+447404197864',
  href: 'tel:+447404197864',
  /** Digits only, for wa.me links */
  whatsapp: '447404197864',
}

export const email = 'hkcreativeweb@gmail.com'
export const location = 'Surrey, UK · working worldwide'
export const hours = 'Mon–Fri, 9am–5pm'

// Choices offered by the enquiry form; the server accepts only these.
export const services = [
  ['website', 'New website'], ['personal', 'Personal website or portfolio'], ['creator', 'Creator website'], ['corporate', 'Business or corporate website'], ['redesign', 'Website redesign'], ['ecommerce', 'Online store'], ['landing', 'Landing page'], ['seo', 'Search engine optimisation'], ['support', 'Maintenance and support'],
  ['social', 'Social media marketing'], ['branding', 'Branding'], ['personal-branding', 'Personal branding'], ['partnership', 'Full digital partnership'], ['unsure', 'Not sure yet'], ['privacy', 'Privacy request or complaint'],
]
// Who is enquiring. Optional; the server accepts only these.
export const audiences = [
  ['individual', 'Individual or freelancer'], ['creator', 'Creator, influencer or personal brand'], ['startup', 'Startup'],
  ['company', 'Established business'], ['charity', 'Charity or organisation'],
]
export const budgets = ['Under £500', '£500–£1,500', '£1,500–£3,000', '£3,000–£6,000', 'Over £6,000', 'A monthly budget', 'Not sure yet']
export const timelines = ['As soon as possible', 'Within 1 month', '1–3 months', '3–6 months', 'No fixed date']
