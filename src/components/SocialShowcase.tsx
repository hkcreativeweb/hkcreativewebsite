import { Tabs } from '@/components/Tabs'
import { BrandedTemplates, FacebookCampaign, InstagramFeed3x3, LinkedInContent, ReelConcepts } from '@/components/Campaigns'

/** Concept posts and templates by platform. Published videos are in showroom/Screening. */
export function SocialShowcase() {
  return (
    <Tabs label="Social media platforms" tabs={[
      { name: 'Instagram', panel: <><InstagramFeed3x3 /><p className="mt-4 text-center text-sm text-body">Concept feed: a planned mix of product, story and question posts.</p></> },
      { name: 'Facebook', panel: <FacebookCampaign /> },
      { name: 'TikTok & Reels', panel: <ReelConcepts rail /> },
      { name: 'LinkedIn', panel: <LinkedInContent rail /> },
      { name: 'Templates', panel: <BrandedTemplates rail /> },
    ]} />
  )
}
