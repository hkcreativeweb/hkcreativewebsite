import Image from 'next/image'
import Link from 'next/link'
import { Tabs } from '@/components/Tabs'
import { BrandedTemplates, FacebookCampaign, InstagramFeed3x3, LinkedInContent, ReelConcepts } from '@/components/Campaigns'
import { tiktokCampaign } from '@/data/projects'

function Published() {
  return (
    <div className="mb-12">
      <h3 className="h3">Published videos, with recorded results</h3>
      <p className="mt-1 mb-5 text-sm text-body">March 2025, for local food businesses. <Link href={`/work/${tiktokCampaign.slug}`} className="text-link">See all figures and how they were recorded</Link>.</p>
      <ul className="grid grid-cols-3 gap-3 sm:gap-5">
        {tiktokCampaign.gallery!.map((g, i) => {
          const r = tiktokCampaign.results![i]
          return (
            <li key={g.src}>
              <div className="group relative aspect-[9/16] overflow-hidden rounded-2xl bg-ink"><Image src={g.src} alt={g.alt} fill sizes="(min-width: 768px) 380px, 32vw" className="object-cover transition-transform duration-700 group-hover:scale-105" /></div>
              <p className="mt-2 text-sm font-bold">{r.name}</p>
              <p className="text-xs text-body">{r.metrics[0].value} views · {r.metrics[1].value} likes</p>
            </li>
          )
        })}
      </ul>
    </div>
  )
}

export function SocialShowcase() {
  return (
    <Tabs label="Social media platforms" tabs={[
      { name: 'Instagram', panel: <><InstagramFeed3x3 /><p className="mt-4 text-center text-sm text-body">Concept feed: a planned mix of product, story and question posts.</p></> },
      { name: 'Facebook', panel: <FacebookCampaign /> },
      { name: 'TikTok & Reels', panel: <><Published /><h3 className="h3 mb-5">Reel concepts</h3><ReelConcepts /></> },
      { name: 'LinkedIn', panel: <LinkedInContent /> },
      { name: 'Templates', panel: <BrandedTemplates /> },
    ]} />
  )
}
