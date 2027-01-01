import { instagram } from '@/data/instagram'

export const founder = {
  name: 'Hamza Khalid',
  photo: '/images/hamza-khalid.webp',
  photoAlt: 'Hamza Khalid, creator and founder of HKCreative',
}

// A link with an empty address is not shown.
const tiktok = { label: 'TikTok', url: 'https://www.tiktok.com/@hkcreativeweb.com' }

export const socials = [{ label: 'Instagram', url: instagram.profileUrl }, tiktok].filter((s) => s.url)
