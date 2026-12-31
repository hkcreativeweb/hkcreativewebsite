import Image from 'next/image'
import Link from 'next/link'
import { tiktokCampaign } from '@/data/projects'
import { OpenButton } from './OpenButton'

/** Published TikToks with their recorded figures. Kept apart from the concept posts below them. */
export function Screening() {
  return (
    <>
      <ul className="screening">
        {tiktokCampaign.gallery!.map((g, i) => {
          const r = tiktokCampaign.results![i]
          const [views, ...rest] = r.metrics
          return (
            <li key={g.src}>
              <OpenButton slug={tiktokCampaign.slug} list={[tiktokCampaign.slug]} label={`Open the TikTok preview, ${r.name}`} className="screening-phone">
                <span className="phone"><span className="phone-screen"><Image src={g.src} alt={g.alt} fill sizes="(min-width: 768px) 280px, 62vw" className="object-cover" /></span></span>
              </OpenButton>
              <h3 className="mt-7 font-display text-xl font-semibold">{r.name}</h3>
              <p className="text-sm text-(--fog)">{r.note}</p>
              <dl className="mt-3">
                <div className="flex items-baseline gap-2"><dd className="font-display text-3xl font-semibold text-(--champagne)">{views.value}</dd><dt>{views.label.toLowerCase()}</dt></div>
                <div className="mt-1 flex flex-wrap gap-x-4 text-sm text-(--fog)">{rest.map((m) => <div key={m.label} className="flex gap-1"><dd>{m.value}</dd><dt>{m.label.toLowerCase()}</dt></div>)}</div>
              </dl>
            </li>
          )
        })}
      </ul>
      <p className="mt-8 max-w-2xl text-sm leading-relaxed text-(--fog)">{tiktokCampaign.resultsNote} <Link href={`/work/${tiktokCampaign.slug}`} className="text-white underline underline-offset-4 hover:text-(--champagne)">View the case study</Link></p>
    </>
  )
}
