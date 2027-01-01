export interface Faq {
  q: string
  a: string
}

export const audienceFaq: Faq = { q: 'Do you only work with businesses?', a: 'No. I welcome individuals, freelancers, creators, influencers, startups, charities, organisations and companies of any size.' }
export const costFaq: Faq = { q: 'How much does a website cost?', a: 'It depends on the number of pages, the features you need and how much content has to be created. After a free consultation you receive a clear written quote before any work starts. Ongoing content and social media plans have published monthly prices on the packages page.' }
export const timeFaq: Faq = { q: 'How long does a project take?', a: 'A focused landing page is much quicker than an online shop. The timescale also depends on how quickly text, images and feedback arrive. You get a realistic schedule with your quote, before you commit.' }
export const redesignFaq: Faq = { q: 'Can you redesign my existing website?', a: 'Yes. I review what is working, keep what is worth keeping and redesign the rest, improving the look, mobile experience and speed, and redirecting old links.' }
export const monthlyFaq: Faq = { q: 'Do you manage social media every month?', a: 'Yes. Monthly plans cover planning, content and, on larger plans, publishing and engagement. The packages page shows what each level includes.' }
export const enquiriesFaq: Faq = { q: 'Can you help generate more enquiries?', a: 'I can improve the things that influence enquiries: a clear website, visible calls to action, search foundations and consistent content. Nobody can honestly guarantee a number of leads or sales, so I measure what happens and keep improving.' }
export const afterFaq: Faq = { q: 'What happens after launch?', a: 'I check everything on the live site and show you how it works. Ongoing maintenance, updates and support can be arranged to suit you.' }
export const techFaq: Faq = { q: 'I am not technical. Is that a problem?', a: 'Not at all. I explain your options in plain English, handle the technical work and tell you honestly what you do not need.' }

export const homeFaqs: Faq[] = [
  costFaq, timeFaq, redesignFaq, monthlyFaq, enquiriesFaq, afterFaq, techFaq,
  { q: 'Do I own my website?', a: 'Ownership of and access to your website, domain and hosting are agreed in writing before the project starts, so there are no surprises.' },
  { q: 'Do you work outside Surrey?', a: 'Yes. I am based in Surrey and work with people and organisations across the UK and internationally. Projects run well remotely.' },
]

export const socialFaqs: Faq[] = [
  monthlyFaq,
  { q: 'Which platforms should I be on?', a: 'The ones your audience uses. It is usually better to do one or two platforms well than to spread thinly across all of them.' },
  { q: 'Do I need to appear on camera?', a: 'No. Video featuring you or your team often works well, but products, process, premises and customer questions can all be filmed without anyone presenting.' },
  { q: 'How soon will I see results?', a: 'Consistency matters more than any single post. Expect to judge a strategy over months, not days, and I will show you the numbers as they build.' },
  { q: 'Is advertising spend included?', a: 'No. If I run paid adverts, the advertising budget is paid to the platform and agreed with you in advance. My management is quoted separately.' },
]
