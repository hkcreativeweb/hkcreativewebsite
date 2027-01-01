export interface Brand {
  /** First colour is the darkest or primary one and tints the project cover */
  colours: string[]
  heading: string
  body: string
}

// Live and demo sites: read from each site's computed styles (December 2026).
// Concepts: the palette used in the concept artwork.
export const brands: Record<string, Brand> = {
  'aeronexa': { colours: ['#10141b', '#3f7fe0', '#c3cbd8', '#f4f6f9'], heading: 'System sans, light weight', body: 'System sans' },
  'sky-empire': { colours: ['#070d1a', '#0b2a66', '#4aa8ff', '#f1f5f9'], heading: 'Inter or system sans', body: 'Inter or system sans' },
  'great-british-rail': { colours: ['#0b1f3f', '#004225', '#b3122b', '#eef2f5'], heading: 'Hammersmith One', body: 'Atkinson Hyperlegible Next' },
  'ramadan-2027': { colours: ['#161b2e', '#bfa671', '#1f4a38', '#f8f5ee'], heading: 'Newsreader', body: 'Libre Franklin' },
  'fuel-crisis-england': { colours: ['#0e1420', '#0b5f61', '#eaf7f7', '#fafaf7'], heading: 'Geist', body: 'Geist' },
  'set-your-watch': { colours: ['#14213d', '#a7834e', '#1d6b3a', '#faf8f3'], heading: 'Inter', body: 'Inter' },
  'sterling-transfers': { colours: ['#0c1f33', '#d4ad63', '#081523', '#f6f4ef'], heading: 'Source Serif 4', body: 'Manrope' },
  'renovation-resolution': { colours: ['#0b2216', '#4a5568', '#fafaf7', '#ffffff'], heading: 'Montserrat', body: 'Montserrat' },
  'eid-2026': { colours: ['#0a1a0f', '#1a4731', '#d4af37', '#f0d060'], heading: 'System sans-serif', body: 'System sans-serif' },
  'hot-food-house': { colours: ['#0d0d0d', '#e87524', '#4caf50', '#f7f3ea'], heading: 'Bricolage Grotesque', body: 'DM Sans' },
  'noor-and-co': { colours: ['#1f3b2d', '#b08d57', '#23211e', '#f7f3ec'], heading: 'Cormorant Garamond', body: 'Manrope' },
  rizqshop: { colours: ['#1f3a2c', '#8a6d2f', '#e4ebdd', '#faf6ee'], heading: 'Cormorant Garamond', body: 'Manrope' },
  'custom-wala': { colours: ['#070608', '#f2cf4a', '#ff4d76', '#f4f1ec'], heading: 'Archivo, expanded', body: 'Barlow' },
  'sultan-and-grove': { colours: ['#17263d', '#8f4a2e', '#e8d9c5', '#f7f2ea'], heading: 'DM Serif Display', body: 'Manrope' },
  'addiesdive-catalogue': { colours: ['#101214', '#f07832', '#252b30', '#f4f5f3'], heading: 'Barlow Condensed', body: 'Manrope' },
  'pakora-restaurant': { colours: ['#0b1813', '#cbb383', '#1b1d1a', '#f4efe5'], heading: 'Cormorant Garamond', body: 'Manrope' },
  'premium-business-template': { colours: ['#1b1a17', '#8a6624', '#efeae0', '#f7f4ee'], heading: 'Newsreader', body: 'Inter' },
  'modest-luxe': { colours: ['#1a1410', '#a09080', '#f0ebe4', '#fdf9f5'], heading: 'Georgia', body: 'Inter' },
  'horizon-travel': { colours: ['#08122a', '#142d66', '#93c5fd', '#ffffff'], heading: 'Georgia', body: 'Inter' },
  'local-restaurant-tiktoks': { colours: ['#111111', '#e8365a', '#2a2a2a', '#ffffff'], heading: '', body: '' },
}

export const enquiryService = (categories: string[]) =>
  categories.includes('Social Media') ? 'social' : categories.includes('E-commerce') ? 'ecommerce' : categories.includes('Branding') ? 'branding' : categories.includes('Landing Pages') ? 'landing' : 'website'
