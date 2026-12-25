import { Bookmark, Heart, MessageCircle, Play, Send, ThumbsUp } from 'lucide-react'

// Illustrative layouts only: "Your Business" is a placeholder, not a client.
const tile = ['from-violet to-violet-light', 'from-teal-dark to-teal', 'from-ink to-violet', 'from-violet to-teal', 'from-ink-soft to-teal-dark', 'from-violet-dark to-violet']

function Profile({ sub }: { sub: string }) {
  return (
    <div className="flex items-center gap-3 p-3.5">
      <span aria-hidden="true" className="size-9 shrink-0 rounded-full bg-gradient-to-br from-violet to-teal" />
      <p className="leading-tight"><span className="block text-sm font-bold text-ink">Your Business</span><span className="text-xs text-body">{sub}</span></p>
    </div>
  )
}

export function InstagramSample() {
  return (
    <div className="overflow-hidden rounded-3xl border border-line bg-white shadow-lg">
      <Profile sub="Instagram grid" />
      <div className="grid grid-cols-3 gap-0.5">
        {['New in this week', 'Meet the team', 'How it’s made', '3 tips', 'Customer questions', 'Book today'].map((t, i) => (
          <div key={t} className={`grid aspect-square place-items-center bg-gradient-to-br p-2 text-center text-xs font-bold text-white sm:text-sm ${tile[i]}`}>{t}</div>
        ))}
      </div>
      <div className="flex gap-4 p-3.5 text-ink" aria-hidden="true"><Heart size={18} /><MessageCircle size={18} /><Send size={18} /><Bookmark size={18} className="ml-auto" /></div>
    </div>
  )
}

export function FacebookSample() {
  return (
    <div className="overflow-hidden rounded-3xl border border-line bg-white shadow-lg">
      <Profile sub="Facebook post" />
      <p className="px-3.5 pb-3 text-sm text-ink">This week only: book a visit and ask about our seasonal offer. Send us a message to check availability.</p>
      <div className="grid aspect-[16/10] place-items-center bg-gradient-to-br from-teal-dark to-violet p-6 text-center font-display text-2xl font-bold text-white">Your local offer, front and centre</div>
      <div className="flex justify-around border-t border-line p-3 text-xs font-semibold text-body"><span className="flex items-center gap-1.5"><ThumbsUp size={15} aria-hidden="true" />Like</span><span className="flex items-center gap-1.5"><MessageCircle size={15} aria-hidden="true" />Comment</span><span className="flex items-center gap-1.5"><Send size={15} aria-hidden="true" />Share</span></div>
    </div>
  )
}

export function TikTokSample() {
  return (
    <div className="relative mx-auto aspect-[9/16] w-full max-w-64 overflow-hidden rounded-3xl bg-gradient-to-b from-ink via-violet-dark to-teal-dark text-white shadow-lg">
      <p className="absolute inset-x-5 top-10 text-center font-display text-2xl font-bold">“Watch this before you buy…”</p>
      <span className="absolute inset-0 m-auto grid size-16 place-items-center rounded-full bg-white/20" aria-hidden="true"><Play size={26} fill="currentColor" /></span>
      <div className="absolute right-3 bottom-24 space-y-4" aria-hidden="true"><Heart /><MessageCircle /><Bookmark /><Send /></div>
      <p className="absolute right-14 bottom-5 left-4 text-xs"><span className="block font-bold">@yourbusiness</span>Hook in the first two seconds, captions on, one clear ask.</p>
    </div>
  )
}

export function LinkedInSample() {
  return (
    <div className="overflow-hidden rounded-3xl border border-line bg-white shadow-lg">
      <Profile sub="LinkedIn article post" />
      <div className="px-4 pb-4 text-sm leading-relaxed text-ink">
        <p className="font-bold">Three things we wish every new customer knew</p>
        <ol className="mt-2 list-decimal space-y-1 pl-5 text-body"><li>What affects the price</li><li>How long it realistically takes</li><li>Which questions to ask first</li></ol>
        <p className="mt-2">What would you add?</p>
      </div>
      <div className="border-t border-line bg-lilac p-4 text-sm font-semibold text-violet-dark">Download our free checklist →</div>
    </div>
  )
}

export function ContentCalendar() {
  const week = [['Mon', 'Reel', 'Behind the scenes'], ['Tue', 'Story', 'Ask us anything'], ['Wed', 'Carousel', '3 helpful tips'], ['Thu', 'TikTok', 'Product in action'], ['Fri', 'Post', 'Weekend offer']]
  return (
    <ul className="grid gap-2 sm:grid-cols-5">
      {week.map(([day, type, idea], i) => (
        <li key={day} className="rounded-2xl border border-line bg-white p-4">
          <p className="text-xs font-bold tracking-widest text-body uppercase">{day}</p>
          <p className={`mt-3 inline-block rounded-full bg-gradient-to-r px-2.5 py-1 text-xs font-bold text-white ${tile[[0, 1, 2, 4, 5][i]].replace('to-violet-light', 'to-violet')}`}>{type}</p>
          <p className="mt-2 text-sm font-medium">{idea}</p>
        </li>
      ))}
    </ul>
  )
}
