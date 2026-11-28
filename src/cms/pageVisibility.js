import { SERVICES } from './servicesRegistry'

/** Pages that cannot be removed from the site (admin still edits them). */
export const PROTECTED_PAGE_IDS = new Set(['settings', 'home'])

export const HOME_SECTION_PAGE_IDS = ['home-what-we-do', 'home-why', 'home-brands', 'home-connect']

const STATIC_PAGE_PATHS = {
  home: '/',
  about: '/about',
  contact: '/contact',
  sectors: '/sectors',
  consultation: '/consultation',
  services: '/services',
  capping: '/capping',
  bottle: '/bottle',
  pump: '/pump',
  turnkey: '/turnkey',
  bespoke: '/bespoke',
  foodbeverage: '/foodbeverage',
  'project-management': '/project-management',
  'project-planning': '/project-planning',
  'turnkey-automation': '/turnkey-automation',
  'lifecycle-management': '/lifecycle-management',
  'bespoke-show-review-models': '/bespoke-show-review-models',
  ats: '/ats',
  team: '/team',
  news: '/news',
  partners: '/partners',
  'privacy-policy': '/privacy-policy',
  terms: '/terms',
  'cookie-policy': '/cookie-policy',
  sitemap: '/sitemap',
}

export const PAGE_PUBLIC_PATHS = {
  ...STATIC_PAGE_PATHS,
  ...Object.fromEntries(SERVICES.map((service) => [service.id, service.path])),
}

const PATH_TO_PAGE_ID = Object.fromEntries(
  Object.entries(PAGE_PUBLIC_PATHS).map(([pageId, path]) => [normalizePath(path), pageId])
)
PATH_TO_PAGE_ID['/products'] = 'services'

export function normalizePath(path) {
  if (!path || typeof path !== 'string') return ''
  const trimmed = path.trim()
  if (!trimmed || trimmed === '#' || trimmed.startsWith('http://') || trimmed.startsWith('https://')) {
    return trimmed
  }
  if (trimmed === '/') return '/'
  return `/${trimmed.replace(/^\/+|\/+$/g, '')}`
}

export function getHiddenPageIds(settings) {
  const ids = settings?.hiddenPageIds
  if (!Array.isArray(ids)) return []
  return [...new Set(ids.filter((id) => typeof id === 'string' && id.trim() && canRemovePage(id)))]
}

export function canRemovePage(pageId) {
  return Boolean(pageId) && !PROTECTED_PAGE_IDS.has(pageId)
}

export function isPageHidden(pageId, hiddenPageIds) {
  if (!pageId) return false
  const hidden = hiddenPageIds instanceof Set ? hiddenPageIds : new Set(hiddenPageIds || [])
  return hidden.has(pageId)
}

export function pageIdForPath(path) {
  return PATH_TO_PAGE_ID[normalizePath(path)] || ''
}

export function isPublicPathHidden(path, hiddenPageIds) {
  const pageId = pageIdForPath(path)
  return pageId ? isPageHidden(pageId, hiddenPageIds) : false
}

export function filterNavLinks(navLinks, hiddenPageIds) {
  const hidden = new Set(hiddenPageIds || [])
  return (Array.isArray(navLinks) ? navLinks : [])
    .map((link) => {
      const dropdown = (link.dropdown || []).filter((item) => !isPublicPathHidden(item.path, hidden))
      const parentHidden = isPublicPathHidden(link.path, hidden)
      if (parentHidden && dropdown.length === 0) return null
      if (parentHidden) {
        return { ...link, path: dropdown[0].path, dropdown }
      }
      return { ...link, dropdown: dropdown.length ? dropdown : undefined }
    })
    .filter(Boolean)
}

export function filterFooterLinkColumns(columns, hiddenPageIds) {
  const hidden = new Set(hiddenPageIds || [])
  return (Array.isArray(columns) ? columns : [])
    .map((column) => ({
      ...column,
      links: (column.links || []).filter((link) => !isPublicPathHidden(link.url || link.path, hidden)),
    }))
    .filter((column) => (column.links || []).length > 0)
}
