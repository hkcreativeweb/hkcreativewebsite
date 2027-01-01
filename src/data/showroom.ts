import { allProjects, getProject, type Category, type WebsiteProject } from '@/data/projects'
import { brands, enquiryService } from '@/data/brands'
import { stories } from '@/data/stories'

/** What the interactive parts of /portfolio need. Built on the server, so the full case-study text is not sent to the browser. */
export type ShowProject = Pick<WebsiteProject, 'slug' | 'title' | 'kind' | 'categories' | 'description' | 'technologies' | 'url' | 'visitLabel' | 'image' | 'gallery' | 'preview3d' | 'results' | 'resultsNote'> & {
  /** Title without its subtitle, for small spaces */
  name: string
  /** The brand colour that lights the room */
  light: string
  enquire: string
  /** The interactive story on the project's own page */
  story: { title: string; action: string }
}

/** The most vivid of a project's brand colours */
function lightOf(slug: string) {
  const vivid = (hex: string) => {
    const rgb = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16))
    return Math.max(...rgb) - Math.min(...rgb)
  }
  return brands[slug].colours.reduce((a, b) => (vivid(b) > vivid(a) ? b : a))
}

export const showProjects: ShowProject[] = allProjects.map((p) => ({
  slug: p.slug, title: p.title, kind: p.kind, categories: p.categories, description: p.description, technologies: p.technologies,
  url: p.url, visitLabel: p.visitLabel, image: p.image, gallery: p.gallery, preview3d: p.preview3d, results: p.results, resultsNote: p.resultsNote,
  name: p.title.split(/\s[–—]\s/)[0],
  light: lightOf(p.slug),
  enquire: `/contact?service=${enquiryService(p.categories)}&project=${p.slug}`,
  story: { title: stories[p.slug].title, action: stories[p.slug].action },
}))

const pick = (slugs: string[]) => slugs.map((s) => showProjects.find((p) => p.slug === s)!)

/** The arc of screens at the top of the page. The first one starts in the centre. */
export const heroProjects = pick(['custom-wala', 'sterling-transfers', 'great-british-rail', 'ramadan-2027', 'sultan-and-grove', 'rizqshop', 'renovation-resolution'])

/** The large displays, in walking order. Their words are `showcase` in data/projects.ts. */
export const showcase = pick(['custom-wala', 'sterling-transfers', 'renovation-resolution', 'great-british-rail', 'rizqshop', 'aeronexa']).map((p) => ({ p, ...getProject(p.slug)!.showcase! }))

export const filters: ('All Projects' | 'Client Work' | Category)[] = ['All Projects', 'Client Work', 'Web Design', 'E-commerce', 'Branding', 'Landing Pages', 'Social Media', 'Interactive 3D']
