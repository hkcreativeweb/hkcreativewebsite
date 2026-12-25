import type { Metadata, Viewport } from 'next'
import { Bricolage_Grotesque, Inter } from 'next/font/google'
import './globals.css'
import { email, phone } from '@/data/contact'
import { instagram } from '@/data/instagram'
import { JsonLd } from '@/components/JsonLd'
import { BUSINESS_ID, OG_CARD, PERSON_ID, SITE_URL, WEBSITE_ID } from '@/lib/seo'

const body = Inter({ variable: '--font-body', subsets: ['latin'], display: 'swap' })
const heading = Bricolage_Grotesque({ variable: '--font-heading', subsets: ['latin'], display: 'swap' })

const title = 'Web Design, Shopify, WordPress & Social Media | HKCreative'
const description = 'Web design, Shopify and WordPress websites, branding and social media marketing for small businesses. Founder-led in Surrey, working across the UK.'

export const viewport: Viewport = { themeColor: '#13142b' }

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title,
  description,
  // Google Search Console: set GOOGLE_SITE_VERIFICATION in Vercel to the value Google gives you, then redeploy.
  verification: { google: process.env.GOOGLE_SITE_VERIFICATION },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: 'any' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
    ],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
  },
  manifest: '/site.webmanifest',
  openGraph: {
    title,
    description,
    type: 'website',
    url: SITE_URL,
    siteName: 'HK Creative Web',
    locale: 'en_GB',
    images: [OG_CARD],
  },
  twitter: { card: 'summary_large_image', title, description, images: ['/og-image.png'] },
}

// Entities on every page share stable @ids. Everything here matches what the site visibly says.
const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': BUSINESS_ID,
      name: 'HK Creative Web',
      alternateName: 'HKCreative',
      description,
      url: SITE_URL,
      logo: `${SITE_URL}/android-chrome-512x512.png`,
      image: `${SITE_URL}/og-image.png`,
      sameAs: [instagram.profileUrl],
      email,
      telephone: phone.tel,
      address: { '@type': 'PostalAddress', addressRegion: 'Surrey', addressCountry: 'GB' },
      areaServed: ['United Kingdom', 'Worldwide'],
      founder: { '@id': PERSON_ID },
      knowsAbout: ['Web design', 'Web development', 'Shopify websites', 'WordPress websites', 'Social media marketing', 'Social media management', 'Branding', 'Digital content creation'],
    },
    {
      '@type': 'Person',
      '@id': PERSON_ID,
      name: 'Hamza Khalid',
      jobTitle: 'Web Developer',
      url: `${SITE_URL}/about`,
      worksFor: { '@id': BUSINESS_ID },
    },
    { '@type': 'WebSite', '@id': WEBSITE_ID, url: SITE_URL, name: 'HK Creative Web', inLanguage: 'en-GB', publisher: { '@id': BUSINESS_ID } },
  ],
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-GB" data-scroll-behavior="smooth" className={`${body.variable} ${heading.variable}`}>
      <body className="flex min-h-dvh flex-col font-sans" suppressHydrationWarning>
        <JsonLd data={jsonLd} />
        {children}
      </body>
    </html>
  )
}
