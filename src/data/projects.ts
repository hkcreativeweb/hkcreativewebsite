// Single source of truth for project information: homepage "Featured Projects", /portfolio and the /work/[slug] case studies.
// Only add information that is true. Optional sections (challenge, built, results, gallery) are simply not shown when absent.
// Screenshots live in /public/images. Website previews are real captures of each live site, made with
// `node scripts/capture-portfolio.mjs` (desktop: <slug>-desktop-<800|1200|1600>.webp, mobile: <slug>-mobile-<390|780>.webp).

export interface ResultGroup {
  name: string
  note?: string
  metrics: { label: string; value: string }[]
}

export interface WebsiteProject {
  slug: string
  title: string
  type: string
  description: string
  overview: string
  /** Search/social description, when the overview is too long for a snippet */
  metaDescription?: string
  /** What I did on the project (shown on the case study and used in structured data) */
  services?: string[]
  /** What was actually built / done */
  built?: string
  features: string[]
  /** Documented results only (e.g. supported by screenshots) */
  results?: ResultGroup[]
  resultsNote?: string
  url?: string
  /** Wording of the button to the live site; "Visit Website" when absent */
  visitLabel?: string
  image?: string
  alt?: string
  /** Show on the homepage under Featured Projects (3 to 6 work best; the first in portfolio order leads) */
  featured?: boolean
  /** Large picture for the homepage, when the screenshot is not the best one */
  cover?: { src: string; alt: string }
  /** An interactive 3D page that can be previewed on request */
  preview3d?: string
  /** Large display on /portfolio: what it does, and what makes it interesting */
  showcase?: { what: string; why: string }
  /** Supporting screenshots shown on the case-study page */
  gallery?: { src: string; alt: string }[]
  technologies: string[]
  categories: Category[]
  kind: 'Client work' | 'Personal project' | 'Demo build' | 'Concept' | 'Social content'
  /** The design problem the project addresses */
  challenge: string
  /** How the design answers it */
  approach: string
}

export const categories = ['Web Design', 'E-commerce', 'Landing Pages', 'Branding', 'Social Media', 'Interactive 3D'] as const
export type Category = (typeof categories)[number]

export const featuredProject: WebsiteProject = {
  slug: 'fuel-crisis-england',
  showcase: { what: 'UK fuel prices, tax and living costs in one place, from official sources.', why: 'An interactive breakdown shows what makes up the cost, and prices are updated every week.' },
  categories: ['Web Design'],
  kind: 'Personal project',
  challenge: "Fuel prices, tax and cost-of-living figures are scattered across official sources and hard for most people to interpret.",
  approach: "Bring the figures together in plain language, let people explore the cost breakdown themselves and show where the numbers come from.",
  title: 'Fuel Crisis England',
  type: 'Informative website',
  description: 'UK fuel price, tax and cost-of-living data in one place, with an interactive cost breakdown and weekly updates from official sources.',
  overview: 'An informative website that makes UK fuel prices, tax and cost-of-living data easy to follow, using official government and ONS data. This is my own project, built to learn and expand my knowledge and skills.',
  built: 'The full website: a fuel price tracker, an interactive cost breakdown tool and pages that explain taxes, costs and sources, with European price comparison.',
  features: [
    'Live UK fuel price tracking',
    'Interactive cost breakdown tool',
    'Official government and ONS data',
    'Weekly price updates',
  ],
  url: 'https://www.fuelcrisisengland.co.uk/',
  image: '/images/portfolio/fuel-crisis-england-desktop-1600.webp',
  alt: 'Fuel Crisis England website homepage',
  services: ['Website design', 'Web development'],
  technologies: ['Next.js', 'React', 'Tailwind'],
}

const ramadan2027: WebsiteProject = {
  slug: 'ramadan-2027',
  title: 'Ramadan 2027',
  type: 'Website design & development',
  categories: ['Web Design', 'Branding'],
  kind: 'Personal project',
  description: 'A premium Islamic educational platform combining elegant design, interactive learning, UK prayer times, Islamic calendars, Sunni Hanafi resources and engaging activities for children and families.',
  overview: 'A premium Islamic educational platform combining elegant design, interactive learning, UK prayer times, Islamic calendars, Sunni Hanafi resources and engaging activities for children and families. It is free to use, with no login and no advertising trackers. This is my own project, built to learn and expand my knowledge and skills.',
  challenge: 'Families preparing for Ramadan often need several different apps and websites for dates, prayer times, learning and children’s activities, many with adverts or sign-ups.',
  approach: 'One calm, welcoming companion with no accounts or adverts: a live countdown and daily content up front, with tools and activities for every age a tap away.',
  built: 'The full website: a UK countdown to Ramadan 2027 with clear moon-sighting notes, a prayer dashboard with Hanafi settings, an Islamic calendar, Quran and dua libraries with references, learning areas for adults, families and children, a mosque finder and photography gallery, a Qibla direction tool and site-wide search.',
  features: [
    'Premium UX/UI design with light and dark themes',
    'Responsive web development for phones, tablets and desktops',
    'Interactive prayer dashboard with local times, Hanafi settings and Qibla direction',
    'UK Ramadan countdown and Islamic calendar',
    'Educational content for adults and families, with sources listed',
    'Kids Zone with interactive games',
    'Mosque discovery gallery and local mosque finder',
    'Ramadan traditions from around the world',
    'Site-wide search and accessible navigation',
  ],
  url: 'https://ramadan2027.co.uk/',
  image: '/images/portfolio/ramadan-2027-desktop-1600.webp',
  alt: 'Ramadan 2027 website homepage',
  services: ['Website design', 'Web development'],
  technologies: ['React', 'TypeScript', 'Vite'],
  visitLabel: 'View Live Website',
  gallery: [
    { src: '/images/portfolio/ramadan-2027-phones-1440.webp', alt: 'Ramadan 2027 on three phone screens: the homepage, the prayer dashboard and the Kids Zone' },
    { src: '/images/portfolio/ramadan-2027-prayer-1440.webp', alt: 'Ramadan 2027 prayer dashboard showing prayer times for London' },
    { src: '/images/portfolio/ramadan-2027-kids-1440.webp', alt: 'Ramadan 2027 Kids Zone with games and activities' },
    { src: '/images/portfolio/ramadan-2027-mosques-1440.webp', alt: 'Ramadan 2027 gallery of mosques from around the world' },
  ],
  metaDescription: 'Ramadan 2027: a premium Islamic educational website with UK prayer times, a Ramadan countdown, an Islamic calendar, Sunni Hanafi resources and kids’ games.',
}

const setYourWatch: WebsiteProject = {
  slug: 'set-your-watch',
  showcase: { what: 'A live UK clock, synced to the National Physical Laboratory.', why: 'Practice watches let new owners learn to set the time, date and moon phase by trying it.' },
  categories: ['Web Design'],
  kind: 'Personal project',
  challenge: "Setting a mechanical watch correctly is confusing for new owners, especially moon phase and chronograph functions.",
  approach: "Pair an accurate live clock with practice watches, so visitors learn by trying rather than reading a manual.",
  title: 'Set Your Watch UK',
  type: 'Independent project · Web design & development',
  description: 'Live UK time synced to the National Physical Laboratory, with interactive watch-setting, moon phase and chronograph tools and clear guides for watch owners.',
  overview: 'An independent website for watch enthusiasts: a live UK clock synchronised with the National Physical Laboratory’s public time service, interactive practice watches and beginner-friendly guides to setting and understanding watches.',
  built: 'The full website: a live UK clock with server-side NTP sync and honest sync status, interactive practice watches for setting time, date and moon phase, a chronograph and tachymeter demo, an automatic-movement simulator with crown positions, and guides to watch functions and care.',
  features: [
    'Live UK clock synced to NPL time, with automatic GMT/BST',
    'Interactive practice watches for time, date and moon phase',
    'Chronograph, tachymeter and diver’s bezel tools',
    'Automatic-movement simulator and watch-care guides',
  ],
  url: 'https://setyourwatch.co.uk/',
  image: '/images/portfolio/set-your-watch-desktop-1600.webp',
  alt: 'Set Your Watch UK website homepage with a live analogue and digital UK clock',
  metaDescription: 'Set Your Watch UK: an independent, live website with a UK clock synced to the National Physical Laboratory’s time service, interactive watch-setting tools and guides for watch owners.',
  services: ['Website design', 'Web development'],
  technologies: ['Next.js', 'React', 'TypeScript'],
}

const sterlingTransfers: WebsiteProject = {
  slug: 'sterling-transfers',
  showcase: { what: 'Pre-booked airport and private transfers for a Surrey business.', why: 'A two-step quote request keeps the form short, with the pre-payment terms shown clearly.' },
  featured: true,
  categories: ['Web Design','Landing Pages'],
  kind: 'Client work',
  challenge: "A pre-paid transfer service needs customers to understand the booking terms before they request a journey.",
  approach: "A two-step quote request keeps the form short, while pre-payment terms stay visible throughout.",
  title: 'Sterling Transfers',
  type: 'Transport website',
  description: 'Airport and private transfers with a two-step quote request.',
  overview: 'A website for a Surrey-based pre-booked and pre-paid airport and private transfer business, built around a clear quote request and straightforward booking terms.',
  built: 'The full website: airport and private transfer pages, a two-step quote request form and a how-it-works page, with the pre-payment terms explained clearly.',
  features: [
    'Two-step quote request form',
    'Separate airport and private transfer pages',
    'How-it-works explanation of the booking process',
    'Clear pre-payment terms shown throughout',
  ],
  url: 'https://sterling-transfers.vercel.app/',
  image: '/images/portfolio/sterling-transfers-desktop-1600.webp',
  alt: 'Sterling Transfers website homepage',
  metaDescription: 'A website for a Surrey-based pre-booked airport and private transfer business, built around a clear quote request and straightforward booking terms.',
  services: ['Website design', 'Web development'],
  technologies: ['Next.js', 'Tailwind'],
}

const renovationResolutionProject: WebsiteProject = {
  slug: 'renovation-resolution',
  showcase: { what: 'Services, completed projects and finance options for a renovation company.', why: 'Service pages, a projects gallery and FAQs each lead to a quote enquiry.' },
  featured: true,
  categories: ['Web Design'],
  kind: 'Client work',
  challenge: "Renovation is a large, considered purchase, so visitors need to see services and completed work before asking for a quote.",
  approach: "Service-focused pages, a projects gallery and finance information, each leading to an enquiry form.",
  title: 'Renovation Resolution',
  type: 'Construction & renovation website',
  description: 'A UK renovation and construction company website covering services, projects and finance options, with clear calls to action.',
  overview: 'A website for a UK renovation and construction company, built to present its services and completed projects and to turn visitors into quote requests.',
  built: 'The full website: service pages, a projects gallery, finance and FAQ pages and enquiry forms, designed to work across phones, tablets and desktops.',
  features: [
    'Service-focused page structure',
    'Projects gallery presenting completed work',
    'Finance and FAQ pages',
    'Contact and quote enquiry forms',
    'Responsive, mobile-friendly design',
  ],
  url: 'https://renovation-resolution1.vercel.app/',
  image: '/images/portfolio/renovation-resolution-desktop-1600.webp',
  alt: 'Renovation Resolution website homepage',
  services: ['Website design', 'Web development'],
  technologies: ['Next.js', 'React', 'Tailwind'],
}

const hotFoodHouse: WebsiteProject = {
  slug: 'hot-food-house',
  categories: ['E-commerce','Web Design'],
  kind: 'Demo build',
  challenge: "Takeaway customers want to see the menu and price up an order quickly, usually on a phone.",
  approach: "A menu-first layout with deals and a basket preview. Ordering stays switched off until real business details exist.",
  title: 'Hot Food House',
  type: 'Takeaway website (demo)',
  description: 'Halal takeaway menu, deals and basket preview.',
  overview: 'A demo website for a halal takeaway, with a full menu, deals and a basket preview. Online ordering and payments are switched off until a provider and the business details are connected.',
  built: 'The full demo site, including menu and deals pages and a basket and checkout preview. Features stay hidden until the real business details exist.',
  features: [
    'Menu and deals pages',
    'Basket and checkout preview',
    'Halal information shown on the site',
    'Features stay hidden until the business details exist',
  ],
  url: 'https://hot-food-house.vercel.app/',
  image: '/images/portfolio/hot-food-house-desktop-1600.webp',
  alt: 'Hot Food House website homepage',
  metaDescription: 'A demo website for a halal takeaway with a full menu, deals and a basket preview. Online ordering stays switched off until a provider is connected.',
  services: ['Website design', 'Web development'],
  technologies: ['Next.js', 'Plain CSS'],
}

const noorAndCo: WebsiteProject = {
  slug: 'noor-and-co',
  categories: ['E-commerce','Branding'],
  kind: 'Demo build',
  challenge: "Gift shoppers often know the occasion or recipient, but not which product they want.",
  approach: "Filters and a gift finder organised around recipient, occasion and price, in a calm visual identity.",
  title: 'NOOR & CO.',
  type: 'E-commerce storefront (demo)',
  description: 'Premium Islamic lifestyle and gifting store, built ready to move to Shopify.',
  overview: 'A demo storefront for an Islamic lifestyle and gifting brand, with prayer essentials, homeware and a Nikah & Wedding Gifts collection. Products are sample listings and checkout is switched off until the store moves to Shopify.',
  built: 'The full storefront: collection pages with working filters, product pages with galleries and variants, a demonstration basket, a journal, and returns, shipping and privacy policies written for UK consumer law. Product data, prices and images are structured so the store can be rebuilt as a native Shopify theme.',
  features: [
    'Collection filters by recipient, occasion, gift type and price',
    'Product galleries with variant selection and a saved demonstration basket',
    'Nikah & Wedding Gifts landing page and gift finder',
    'Policies written for UK consumer and privacy law, with launch placeholders',
    'Licensed, locally hosted photography with a documented source for each image',
  ],
  url: 'https://noor-and-co-inky.vercel.app/',
  image: '/images/portfolio/noor-and-co-desktop-1600.webp',
  alt: 'NOOR & CO. storefront homepage',
  metaDescription: 'A demo storefront for an Islamic lifestyle and gifting brand, with working filters, product galleries and a demonstration basket, built ready to move to Shopify.',
  services: ['Website design', 'Web development', 'E-commerce'],
  technologies: ['React', 'TypeScript', 'Vite'],
}

const rizqShop: WebsiteProject = {
  slug: 'rizqshop',
  showcase: { what: 'Nikah and wedding invitations, certificates and Islamic gifts.', why: 'Couples see their own names in a live preview, then share a guest page with a countdown, map and RSVP.' },
  featured: true,
  categories: ['E-commerce','Branding'],
  kind: 'Personal project',
  challenge: "Couples want a personal Nikah invitation they can preview and share without design skills.",
  approach: "A distinctive identity, a live-preview invitation studio and a guest page with countdown, map and RSVP.",
  title: 'RizqShop',
  type: 'Islamic gifting storefront and Nikah and wedding invitation studio',
  description: 'Premium Islamic gifting brand with its own Arabic logo, Nikah and wedding invitations, certificates and an owner studio.',
  overview: 'RizqShop is a premium Islamic gifting brand. The website offers Nikah and wedding invitations and certificates alongside a gifting storefront. This is my own project, built to learn and expand my knowledge and skills.',
  built: 'A multi-page storefront with its own identity (a gift-box and رزق logo drawn from real Arabic letter outlines, a forest green, warm ivory and champagne gold palette), a gift finder quiz, a journal and a story page. On top of that, an invitation studio for Nikah and wedding collections, offering PNG invitations, E-Invitations and video invitations, with a live preview and a shareable guest page with countdown, map link and RSVP; certificates that export as A4 PNG files at 300 dpi; and an owner-only studio for drafts, publishing and order approval, with PNG and animated MP4 export (including licensed background music) rendered in the browser. Stripe and PayPal checkout with server-side payment verification is built into the project.',
  features: [
    'Nikah and wedding collections with PNG invitations, E-Invitations and video invitations, each previewed before ordering',
    'E-Invitations that open from a shareable link, with countdown, map link and private online RSVP',
    'Nikah and wedding certificates, exported as 3508 × 2480 px PNG files (A4 at 300 dpi), clearly marked as a keepsake rather than a legal document',
    'Owner-only studio: save drafts, publish, duplicate, and recreate a customer’s invitation or certificate from their order, with manual approval before a permanent link is issued',
    'Invitation PNG exports up to 4320 × 5400 px and a 45 to 60 second animated MP4 e-invitation with a soundtrack from a licensed music library',
    'Gift finder quiz, journal and Our Story pages, UK-focused policy pages, no tracking scripts or cookies, and licensed, locally hosted photography with documented sources',
  ],
  url: 'https://rizqshop.co.uk/',
  image: '/images/portfolio/rizqshop-desktop-1600.webp',
  alt: 'RizqShop homepage with the launch banner, hero and Nikah invitation and certificate links',
  gallery: [
    { src: '/images/portfolio/rizqshop-nikah-studio-1440.webp', alt: 'RizqShop Nikah Collection showing the digital invitation, animated E-Invitation, video invitation and certificate with prices' },
    { src: '/images/portfolio/rizqshop-nikah-preview-1440.webp', alt: 'RizqShop invitation studio with design filters beside a live preview showing the couple’s names, date and venue' },
    { src: '/images/portfolio/rizqshop-certificates-1440.webp', alt: 'RizqShop certificate studio with premium designs beside a live preview of a Nikah certificate' },
  ],
  metaDescription: 'RizqShop: a premium Islamic gifting brand site with Nikah and wedding invitations, E-Invitations with RSVP, video invitations and certificates.',
  services: ['Website design', 'Web development', 'E-commerce', 'Brand identity'],
  technologies: ['React', 'TypeScript', 'Vite'],
}

const sultanAndGrove: WebsiteProject = {
  slug: 'sultan-and-grove',
  categories: ['E-commerce','Branding'],
  kind: 'Demo build',
  challenge: "A premium food gift has to feel special on screen and help people choose between unfamiliar varieties.",
  approach: "A complete identity, pack-size variants and a three-question date finder, with unverified details left as placeholders.",
  title: 'Sultan & Grove',
  type: 'E-commerce storefront (demo)',
  description: 'Premium dates and gifting store with its own visual identity, a date finder and a demonstration basket.',
  overview: 'A demo storefront for a premium dates and gifting brand, built to show a prospective client what their future website could look like. Products, prices and brand commitments are clearly marked as demonstration content, and checkout and the enquiry form are not connected.',
  built: 'A complete storefront with its own identity (wordmark, tagline, palette, typography and a date-palm favicon): collection pages with filtering and sorting, product pages with galleries and pack-size variants, a demonstration basket, search, About and Contact pages and delivery and policy pages. Unverified details such as ingredients, origins and charity figures are shown as placeholders or left out rather than invented.',
  features: [
    'Collection pages with type filtering and sorting, and a Date Sweets concept range',
    'Product pages with galleries, pack-size variants and a saved demonstration basket',
    'Find Your Perfect Dates: a three-question guide that recommends a product or collection',
    'Contact form with accessible validation that makes clear nothing is sent in the demo',
    'Product and breadcrumb structured data, a sitemap and licensed, locally hosted photography',
  ],
  url: 'https://sultan-and-grove.vercel.app/',
  image: '/images/portfolio/sultan-and-grove-desktop-1600.webp',
  alt: 'Sultan & Grove storefront homepage',
  metaDescription: 'A demo storefront for a premium dates and gifting brand, with its own identity, collection and product pages, a date finder and a demonstration basket.',
  services: ['Website design', 'Web development', 'E-commerce', 'Brand identity'],
  technologies: ['Next.js', 'React', 'TypeScript'],
}

const addiesdiveCatalogue: WebsiteProject = {
  slug: 'addiesdive-catalogue',
  categories: ['Web Design','E-commerce'],
  kind: 'Demo build',
  challenge: "Comparing watch models and prices across listings is slow and confusing.",
  approach: "Search, filters, specification tables and dated currency conversions, with each model linking to its official listing.",
  title: 'Addiesdive Watch Catalogue',
  type: 'Product catalogue (unofficial demo)',
  description: 'A dark, industrial watch catalogue with search, filters and dial options, linking to official listings.',
  overview: 'An independent, unofficial catalogue of 13 Addiesdive watch models, built as a portfolio project. It is not affiliated with or endorsed by Addiesdive, takes no orders or payments, and sends visitors to the official product pages.',
  built: 'A React catalogue built from Addiesdive’s public product data: a search and filter shop, product pages with dial switching and specification tables, USD reference prices with approximate GBP equivalents from European Central Bank rates, an About page and a watch buying guide. Product photos are used with permission.',
  features: [
    'Search plus filters for type, movement, case size and price',
    'Product pages with dial options, photo galleries and full specification tables',
    'USD reference prices with dated, documented GBP conversions',
    'Links from every model to its official Addiesdive listing',
    'Independent buying guide on comparing listings and total costs',
  ],
  url: 'https://addiesdive-catalogue.vercel.app/',
  image: '/images/portfolio/addiesdive-catalogue-desktop-1600.webp',
  alt: 'Addiesdive Watch Catalogue homepage with the Built for the Elements hero',
  gallery: [
    { src: '/images/portfolio/addiesdive-catalogue-shop-1440.webp', alt: 'Addiesdive Watch Catalogue shop page with search, type filters and watch cards showing USD prices, GBP equivalents and official listing links' },
  ],
  metaDescription: 'An unofficial, independent watch catalogue portfolio project with search, filters, dial options and GBP price equivalents, linking to official Addiesdive listings.',
  services: ['Website design', 'Web development'],
  technologies: ['React', 'TypeScript', 'Vite'],
}

const pakoraRestaurant: WebsiteProject = {
  slug: 'pakora-restaurant',
  categories: ['Web Design','Branding'],
  kind: 'Concept',
  challenge: "A multi-branch fine-dining group needs each location to feel special, and bookings to be transparent about deposits and fees.",
  approach: "An editorial design with branch pages, filterable menus and a reservation journey that itemises charges before confirmation.",
  title: 'Pakora Restaurant',
  type: 'Luxury Restaurant Group Website',
  description: 'A luxury Indian restaurant group website concept featuring an exclusive Knightsbridge flagship, multi-location browsing, fine-dining menus, signature cocktails, private dining and premium reservation journeys.',
  overview: 'A bespoke website concept for PAKORA, a fictional luxury Indian restaurant group with a Knightsbridge flagship and branches in Glasgow, Bradford and Wales. It is designed to be adapted for real hospitality clients; every branch, address, opening time, price and menu item is clearly labelled as an illustrative placeholder.',
  built: 'A Next.js site with an editorial homepage, a tabbed menu system (tasting menu, à la carte, seasonal, desserts and alcohol-free) with dietary and location filters, a cocktails and bar page with food pairings, experiences and private dining pages with enquiry forms, and a page for each branch. The reservation journey uses each branch’s own hours and rules, and itemises refundable deposits, non-refundable booking fees and minimum spends before confirmation. It runs as a clearly labelled demo, structured for a real booking provider and server-side payments. Brand, branches, menus, drinks, experiences and deposit rules are all centralised in configuration files.',
  features: [
    'Knightsbridge flagship and branch pages with their own hours, menus, booking rules and private rooms',
    'Reservation journey with configurable deposits, booking fees, minimum spends and cancellation terms',
    'Chef’s tasting menu, à la carte and seasonal menus with dietary, search and location filters',
    'Cocktails and bar page with signature drinks, glassware details, pairings and an alcohol-free list',
    'Private dining, chef’s table, celebrations and gift experience enquiries with honest demo states',
    'Reusable configuration for brand, theme, branches, menus, drinks and reservation rules',
  ],
  url: 'https://pakora-restaurant.vercel.app/',
  image: '/images/portfolio/pakora-restaurant-desktop-1600.webp',
  alt: 'PAKORA homepage hero: seekh kebabs over charcoal with the line Indian cooking, in its finest hour',
  gallery: [
    { src: '/images/portfolio/pakora-restaurant-reservations-1440.webp', alt: 'PAKORA reservation journey with branch selection, experience, date and guests, and a summary showing a refundable tasting menu deposit' },
    { src: '/images/portfolio/pakora-restaurant-cocktails-1440.webp', alt: 'PAKORA cocktails page listing signature cocktails with prices and glassware' },
  ],
  metaDescription: 'Pakora Restaurant: a luxury Indian restaurant group website concept with a Knightsbridge flagship, fine-dining menus, signature cocktails, private dining and reservation journeys with transparent deposits.',
  services: ['Website design', 'Web development'],
  technologies: ['Next.js', 'React', 'TypeScript'],
}

export const tiktokCampaign: WebsiteProject = {
  slug: 'local-restaurant-tiktoks',
  categories: ['Social Media'],
  kind: 'Social content',
  challenge: "Local food businesses need their food seen by people nearby who have not discovered them yet.",
  approach: "Short vertical videos that show the food up close and give viewers a reason to save and share.",
  title: 'Local Restaurant TikToks',
  type: 'Social media content',
  image: '/images/social-pathaans.jpeg',
  alt: "TikTok screenshot of a short video made for Pathaan's",
  description: 'Short-form TikTok videos for local food businesses, published in March 2025.',
  overview: 'TikTok videos featuring three local food businesses, published in March 2025. The engagement figures below are taken from the screenshots shown.',
  features: [],
  services: ['Short-form social video', 'Social content'],
  technologies: [],
  resultsNote: 'Likes, comments, saves and shares are taken directly from the screenshots shown. View counts are as recorded by HKCreative and are not visible in the screenshots.',
  results: [
    { name: "Pathaan's", note: 'Afghan & Pakistani cuisine', metrics: [
      { label: 'Views', value: '100k+' }, { label: 'Likes', value: '3,627' }, { label: 'Comments', value: '130' }, { label: 'Saves', value: '970' }, { label: 'Shares', value: '1,885' },
    ] },
    { name: 'Adore Kitchen', note: 'British Asian kitchen, Harrow', metrics: [
      { label: 'Views', value: '70k+' }, { label: 'Likes', value: '2,607' }, { label: 'Comments', value: '102' }, { label: 'Saves', value: '833' }, { label: 'Shares', value: '1,944' },
    ] },
    { name: 'Cookie Jar London', note: 'Artisan cookies, Slough', metrics: [
      { label: 'Views', value: '85k+' }, { label: 'Likes', value: '2,961' }, { label: 'Comments', value: '35' }, { label: 'Saves', value: '628' }, { label: 'Shares', value: '1,520' },
    ] },
  ],
  gallery: [
    { src: '/images/social-pathaans.jpeg', alt: "TikTok screenshot: Pathaan's video with 3,627 likes, 130 comments, 970 saves and 1,885 shares" },
    { src: '/images/social-adore.jpeg', alt: 'TikTok screenshot: Adore Kitchen video with 2,607 likes, 102 comments, 833 saves and 1,944 shares' },
    { src: '/images/social-cookiejar.jpeg', alt: 'TikTok screenshot: Cookie Jar London video with 2,961 likes, 35 comments, 628 saves and 1,520 shares' },
  ],
}

const eidProject: WebsiteProject = {
  slug: 'eid-2026',
  title: 'Eid 2026',
  type: 'Informative website',
  categories: ['Web Design'],
  kind: 'Personal project',
  description: 'Dates, history, traditions and facts for Eid al-Fitr and Eid al-Adha 2026, with a quiz and games.',
  overview: 'An informative site covering the dates, history, traditions and facts of Eid al-Fitr and Eid al-Adha 2026, with a quiz and games.',
  challenge: 'Present religious and historical information in a way that families and younger visitors enjoy.',
  approach: 'Clear sections for each celebration, broken up with a quiz and games that reward exploring.',
  features: ['Eid dates and history', 'Traditions and facts', 'Quiz and games', 'Responsive design'],
  url: 'https://eid-website-2026.vercel.app/',
  image: '/images/portfolio/eid-2026-desktop-1600.webp',
  alt: 'Eid 2026 website homepage',
  services: ['Website design', 'Web development'],
  technologies: ['Next.js', 'React'],
}

const templateProject: WebsiteProject = {
  slug: 'premium-business-template',
  title: 'Premium Business Template',
  type: 'Reusable website template',
  categories: ['Landing Pages', 'Web Design'],
  kind: 'Demo build',
  description: 'A lightweight website template that can be tailored to a local business quickly.',
  overview: 'A lightweight, config-driven website template that can be customised for any local business without touching components.',
  challenge: 'Local businesses often need a professional page quickly and on a sensible budget.',
  approach: 'One well-structured layout driven by a settings file, so branding and content change without rebuilding.',
  features: ['Config-driven content', 'Responsive layout', 'Reusable sections'],
  url: 'https://premium-business-template-phi.vercel.app/',
  image: '/images/portfolio/premium-business-template-desktop-1600.webp',
  alt: 'Premium Business Template demo homepage',
  services: ['Website design', 'Web development'],
  technologies: ['Next.js', 'TypeScript'],
}

const modestLuxe: WebsiteProject = {
  slug: 'modest-luxe',
  title: 'Modest Luxe',
  type: 'Fashion e-commerce concept',
  categories: ['E-commerce', 'Branding'],
  kind: 'Concept',
  description: 'A concept storefront for a modest fashion label. Not a real business.',
  overview: 'A concept design for a fictional modest fashion label, exploring how an editorial look can sit alongside straightforward shopping.',
  challenge: 'Design brief: make a small fashion label feel premium without hiding the products.',
  approach: 'Large photography, restrained typography and a short route from collection to product.',
  features: ['Homepage art direction', 'Collection imagery', 'Visual identity direction'],
  image: '/images/portfolio/concepts/modest-luxe-hero.webp',
  alt: 'Modest Luxe concept hero photography',
  gallery: [
    { src: '/images/portfolio/concepts/modest-luxe-abaya.webp', alt: 'Concept product image of an abaya' },
    { src: '/images/portfolio/concepts/modest-luxe-dress.webp', alt: 'Concept product image of a dress' },
    { src: '/images/portfolio/concepts/modest-luxe-kaftan.webp', alt: 'Concept product image of a kaftan' },
  ],
  services: ['Website design', 'Brand identity'],
  technologies: [],
}

const horizonTravel: WebsiteProject = {
  slug: 'horizon-travel',
  title: 'Horizon Travel',
  type: 'Campaign branding concept',
  categories: ['Branding', 'Landing Pages'],
  kind: 'Concept',
  description: 'A concept email campaign and offer design for a travel company. Not a real business.',
  overview: 'A concept campaign for a fictional travel company, showing how one offer can be presented consistently and clearly.',
  challenge: 'Design brief: make a seasonal travel offer feel exciting and easy to act on.',
  approach: 'Destination photography first, one headline offer and a single booking action.',
  features: ['Campaign art direction', 'Email layout', 'Offer presentation'],
  image: '/images/portfolio/concepts/horizon-hero.webp',
  alt: 'Horizon Travel concept destination image',
  gallery: [
    { src: '/images/portfolio/concepts/horizon-maldives.webp', alt: 'Concept campaign image of the Maldives' },
    { src: '/images/portfolio/concepts/horizon-santorini.webp', alt: 'Concept campaign image of Santorini' },
  ],
  services: ['Brand identity', 'Campaign design'],
  technologies: [],
}

const skyEmpire: WebsiteProject = {
  slug: 'sky-empire',
  showcase: { what: 'A free airline tycoon game on a map of more than 4,000 real airports.', why: 'Open routes, forecast the profit and compete with fictional rival airlines. There’s no sign-up.' },
  categories: ['Web Design'],
  kind: 'Personal project',
  title: 'Sky Empire',
  type: 'Browser game · Design & development',
  description: 'A free airline tycoon game I created: fly between more than 4,000 real airports, then buy and build airports of your own.',
  overview: 'Sky Empire is a browser game I created. You found an airline, open routes between real airports, fit out your cabins and watch flights cross the world map against fictional rival airlines. You can also buy airports, rename them, build them up in 3D and rent space to companies for adverts and shops. It plays in the browser with no sign-up, installs on a phone and updates itself. This is my own project; money, demand and flights in the game are simulated.',
  metaDescription: 'Sky Empire: a free airline tycoon game by HKCreative. Fly between real airports, own and build airports in 3D and grow your empire.',
  challenge: 'An airline has many moving parts. How can a game show routes, money and competition without feeling like a spreadsheet?',
  approach: 'The world map at the centre, a route planner that forecasts profit before you commit, and one screen for each part of the business.',
  built: 'The whole game and its identity: the flight and money simulation, the world map, airport ownership with 3D views, the logo, the installable app and a legal centre with cookie controls.',
  features: [
    'More than 4,000 real airports from the public-domain OurAirports data',
    'A route planner showing distance, demand, costs and expected profit',
    'Cabin design for one aircraft or a whole fleet at once',
    'Airport ownership with custom names, 3D views, adverts and shops',
    'Fictional rival airlines, cargo contracts and finance charts',
    'Installable phone app that saves and updates itself',
  ],
  url: 'https://skyempiregame.co.uk/',
  visitLabel: 'Play the game',
  image: '/images/portfolio/sky-empire-desktop-1600.webp',
  alt: 'Sky Empire title screen with its globe logo and an airliner above the clouds',
  services: ['Game design', 'Web design', 'Development'],
  technologies: ['React', 'TypeScript', 'Vite', 'MapLibre'],
}

/** Set NEXT_PUBLIC_AERONEXA_URL once AeroNexa is deployed, and the "Visit AeroNexa" buttons appear. */
export const aeroNexa: WebsiteProject = {
  slug: 'aeronexa',
  showcase: { what: 'A concept for how airports could feel in 20 to 30 years.', why: 'You can walk through the terminal in 3D without leaving this page. Its figures are simulated.' },
  featured: true,
  cover: { src: '/images/portfolio/aeronexa-drone-flight-1440.webp', alt: 'Concept render: a passenger drone flying over countryside and a town at sunset' },
  preview3d: '/aeronexa-3d/explore.html?model=walkin',
  title: 'AeroNexa — Future Aviation',
  type: 'Aviation · Future technology · Interactive design',
  categories: ['Web Design', 'Interactive 3D'],
  kind: 'Concept',
  description: 'The Future of Flight Starts on the Ground. A concept exploring future airports and air travel, with interactive 3D terminals, drone travel, smart operations and sustainable infrastructure.',
  overview: 'AeroNexa by HKCreative is an original, speculative design concept exploring how airports and air travel could feel in 20 to 30 years. It brings together futuristic airport architecture, next-generation aircraft, passenger and cargo drones, intelligent operations, robotic services and sustainable infrastructure in one interactive experience. This is my own project; its figures are simulated and illustrative.',
  metaDescription: 'Explore AeroNexa, an interactive aviation futures concept by HKCreative featuring smart airports, future aircraft, sustainable infrastructure and intelligent airport operations.',
  challenge: 'Ideas about the future of flying are usually a few glossy pictures. How could someone actually explore an airport that does not exist yet?',
  approach: 'Make it something to use: open up a 3D terminal, run a turnaround, try a seat and watch a control centre react, with speculative ideas and simulated figures labelled.',
  built: 'A multi-page site with a 3D airport and terminal, searchable floor plans, drone travel with a cabin and animated cargo loading, a 3D seat, an interactive cabin, runway and turnaround simulators and a 2D airport control centre, drawn with hand-written WebGL and lightweight SVG.',
  features: [
    'Explorable 3D terminal and airport masterplan',
    'Searchable terminal maps with walking routes',
    'Drone travel, cabin and cargo concepts',
    'Rotatable, adjustable future seat concepts',
    'Turnaround, weather and energy simulations',
    'Control centre with simulated scenarios',
    'Computer-rendered concept imagery',
    'Layouts for phones and desktops',
  ],
  url: process.env.NEXT_PUBLIC_AERONEXA_URL || undefined,
  visitLabel: 'Visit AeroNexa',
  image: '/images/portfolio/aeronexa-desktop-1600.webp',
  alt: 'AeroNexa homepage: a concept aircraft lifting off from a glass airport terminal at dusk',
  services: ['Concept design', 'Web design', 'Interactive 3D', 'Development', 'Aviation and sustainability research'],
  technologies: ['React', 'TypeScript', 'Vite', 'WebGL'],
}

/** The source repository is private. Set NEXT_PUBLIC_AERONEXA_REPO_URL only if visitors should see the link. */
export const aeroNexaRepo = process.env.NEXT_PUBLIC_AERONEXA_REPO_URL || undefined

const greatBritishRail: WebsiteProject = {
  slug: 'great-british-rail',
  showcase: { what: 'Plan one journey across trains, coaches, buses, trams and ferries.', why: 'Station boards and train positions use live public data. Fares and coaches are simulated, and marked that way. It’s an independent project with no link to the UK Government or National Rail.' },
  featured: true,
  title: 'Great British Rail\u00a0– A New Vision for British Transport',
  type: 'Digital innovation · Government technology · Transport',
  categories: ['Web Design'],
  kind: 'Personal project',
  description: 'An ambitious national transport platform concept developed by HKCreative, bringing together railway, bus, coach and other public transport services into one interactive digital experience.',
  overview: 'An ambitious national transport platform concept developed by HKCreative, bringing together railway, bus, coach and other public transport services into one interactive digital experience. Designed to demonstrate how modern web technology and existing transport data infrastructure can deliver a more accessible, transparent and joined-up passenger experience. It is an independent project with no link to the UK Government or National Rail. Station boards, train positions, disruption and London services use live public data. Fares, the full journey planner and coaches are simulated and labelled.',
  metaDescription: 'Great British Rail: an independent HKCreative website that joins up travel for trains, buses, coaches, trams and ferries across Britain.',
  challenge: "Trains, buses, coaches and the Tube each have their own websites. What would it feel like if one website planned the whole journey?",
  approach: 'One planner for every kind of transport that recommends which journey to take and why, with every board and result saying whether its data is live or simulated.',
  built: 'The whole platform: a journey planner that combines trains, coaches, buses, trams, ferries and walking, a live dashboard, a national map with real trains, station boards with live National Rail times, a disruption centre, official refund links and travel tips. It also includes an interactive investigation into the planned national rail ticketing service, which could cost up to £804 million including VAT over ten years. Visitors can spend £1 billion on the railway themselves, see the source behind every price and read both sides of the argument. This site cost no more than £250 in tools and hosting, plus under 10 hours of work. It does a much smaller job: it does not sell tickets.',
  features: [
    'Interactive journey planning',
    'Transport network visualisation',
    'Live train times and positions',
    'Multimodal travel comparison',
    'National disruption dashboard',
    'Accessibility-first design',
    'Interactive £1 billion spending comparison',
  ],
  url: 'https://great-british-rail-hkcreative.vercel.app/',
  visitLabel: 'Explore the live site',
  image: '/images/portfolio/great-british-rail-desktop-1600.webp',
  alt: 'Great British Rail homepage: a train crossing a viaduct above the journey planner, with the heading Every journey. One platform.',
  gallery: [
    { src: '/images/portfolio/great-british-rail-value-1440.webp', alt: 'Page asking Nearly £1 billion? What could Britain actually get?, with the figure £804,000,000 in large white numbers on navy' },
    { src: '/images/portfolio/great-british-rail-compare-1440.webp', alt: 'Table comparing this website with the planned national rail ticketing service on price, live times and ticket sales' },
    { src: '/images/portfolio/great-british-rail-calculator-1440.webp', alt: 'Calculator for spending £1 billion on step-free stations, ticket machines and other rail improvements' },
    { src: '/images/portfolio/great-british-rail-results-1440.webp', alt: 'Journey results from London to Manchester, with real trains listed above the recommended journey' },
    { src: '/images/portfolio/great-british-rail-map-1440.webp', alt: 'National transport map showing trains across Britain, with a floating control panel' },
    { src: '/images/portfolio/great-british-rail-dashboard-1440.webp', alt: 'Live transport dashboard with train delays and a station departure board' },
  ],
  services: ['Concept design', 'Web design', 'Development', 'Data integration', 'Accessibility'],
  technologies: ['React', 'TypeScript', 'Next.js', 'Tailwind CSS', 'MapLibre'],
}

const customWala: WebsiteProject = {
  slug: 'custom-wala',
  showcase: { what: 'A car lighting specialist’s website, led by real installation photos and video.', why: 'Visitors choose services from photo cards, and the site writes their WhatsApp enquiry for them.' },
  featured: true,
  title: 'Custom Wala — Automotive Lighting Website',
  type: 'Website design & development',
  categories: ['Web Design'],
  kind: 'Client work',
  description: 'A premium, mobile-first website for a Middlesbrough car lighting specialist, with a real installation gallery, a video showcase and WhatsApp enquiries.',
  overview: 'A premium, dark-studio website for Custom Wala, an automotive lighting and interior upgrade specialist in Middlesbrough. Real installation photos and videos lead the way, and every enquiry goes straight to WhatsApp.',
  challenge: 'The work looks its best after dark and in motion, and it was spread across social media posts, with no one place to see it by service and ask for a quote.',
  approach: 'Let the cars supply the colour: a black showroom design, galleries for each service that open inside the site, and a four-step enquiry that writes the WhatsApp message for the visitor.',
  built: 'The full website: a photo-led homepage, an autoplaying video showcase, filterable work, a gallery for each service with swipe and enlarge, a before-and-after showcase and a step-by-step WhatsApp enquiry.',
  features: [
    'Premium dark design, built for phones first',
    'Real installation gallery, organised by service',
    'Video showcase of the work in motion',
    'WhatsApp enquiries with the car details filled in',
    'Before-and-after slider with full screen and video',
  ],
  url: 'https://custom-wala-website.vercel.app/',
  visitLabel: 'View Live Project',
  image: '/images/portfolio/custom-wala-desktop-1600.webp',
  alt: 'Custom Wala website homepage with a starlight car roof beside the words Your car. Reimagined.',
  gallery: [
    { src: '/images/portfolio/custom-wala-gallery-1440.webp', alt: 'Custom Wala underglow gallery showing photos of real installations' },
    { src: '/images/portfolio/custom-wala-video-1440.webp', alt: 'Custom Wala video showcase section with the 2026 recap film' },
    { src: '/images/portfolio/custom-wala-compare-1440.webp', alt: 'Custom Wala before and after comparison of a BMW cabin with ambient lighting fitted' },
    { src: '/images/portfolio/custom-wala-quote-1440.webp', alt: 'Custom Wala step-by-step enquiry with services chosen from photo cards' },
  ],
  services: ['Website design', 'Web development'],
  technologies: ['HTML', 'CSS', 'JavaScript'],
}

export const allProjects: WebsiteProject[] = [
  // Client work first, then my own projects, then social content, demos and concepts
  customWala, sterlingTransfers, renovationResolutionProject,
  greatBritishRail, rizqShop, aeroNexa, skyEmpire, ramadan2027, featuredProject, setYourWatch, eidProject,
  tiktokCampaign,
  sultanAndGrove, pakoraRestaurant, noorAndCo, hotFoodHouse, addiesdiveCatalogue, templateProject, horizonTravel, modestLuxe,
]

export const getProject = (slug: string) => allProjects.find((p) => p.slug === slug)

/** Shown on the home page: change a project's `featured` flag to add or remove it */
export const featuredProjects: WebsiteProject[] = allProjects.filter((p) => p.featured)
