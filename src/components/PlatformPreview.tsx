import { Check } from 'lucide-react'
import { Tabs } from '@/components/Tabs'
import { FacebookSample, InstagramSample, LinkedInSample, TikTokSample } from '@/components/SocialSamples'

const platforms = [
  { name: 'Instagram', Sample: InstagramSample, title: 'Show your work and your personality', text: 'A consistent grid, stories and reels that make your business easy to remember.', points: ['Planned feed and highlights', 'Reels for reach, stories for connection', 'Captions and hashtags written for you'] },
  { name: 'TikTok', Sample: TikTokSample, title: 'Reach people who have not met you yet', text: 'Short, honest video with a strong opening, designed to be watched to the end.', points: ['Ideas and hooks planned in advance', 'Filming, editing and captions', 'Learn from watch time and saves'] },
  { name: 'Facebook', Sample: FacebookSample, title: 'Stay visible to your local community', text: 'Offers, events and updates that reach nearby customers and invite messages.', points: ['Page set-up and tidy-up', 'Posts built around enquiries', 'Optional paid campaigns'] },
  { name: 'LinkedIn', Sample: LinkedInSample, title: 'Build credibility with business buyers', text: 'Useful insight that shows you know your field and gives people a reason to talk.', points: ['Company page and founder posts', 'Practical, expert-led content', 'Clear invitations to enquire'] },
]

export function PlatformPreview() {
  return (
    <Tabs label="Social platforms" tabs={platforms.map(({ name, Sample, title, text, points }) => ({
      name,
      panel: (
        <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
          <div>
            <h3 className="font-display text-2xl font-bold sm:text-3xl">{title}</h3>
            <p className="lead mt-3">{text}</p>
            <ul className="mt-6 space-y-3">{points.map((p) => <li key={p} className="flex gap-3"><Check size={20} className="shrink-0 text-teal-dark" aria-hidden="true" />{p}</li>)}</ul>
          </div>
          <figure className="mx-auto w-full max-w-sm">
            <Sample />
            <figcaption className="mt-3 text-center text-xs text-body">Illustrative sample content, not client work.</figcaption>
          </figure>
        </div>
      ),
    }))} />
  )
}
