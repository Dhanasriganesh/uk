export const LEGAL_PAGES = [
  { name: 'Privacy Policy', path: '/privacy-policy' },
  { name: 'Terms & Conditions', path: '/terms' },
  { name: 'Cookie Policy', path: '/cookie-policy' },
  { name: 'Sitemap', path: '/sitemap' },
]

const PATH_BY_NAME = Object.fromEntries(
  LEGAL_PAGES.flatMap((page) => {
    const key = page.name.toLowerCase()
    const aliases = [key]
    if (key.includes('&')) aliases.push(key.replace(/\s*&\s*/g, ' and '))
    return aliases.map((name) => [name, page.path])
  })
)

export function resolveLegalLinkUrl(link) {
  const nameKey = String(link?.name || '')
    .trim()
    .toLowerCase()
  const known = PATH_BY_NAME[nameKey]
  const url = String(link?.url || link?.path || '').trim()

  if (!url || url === '#' || url === '/') return known || '/sitemap'
  if (known && (url === '/contact' || url.startsWith('#'))) return known
  return url
}
