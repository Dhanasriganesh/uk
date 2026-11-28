import React from 'react'
import { Link } from 'react-router-dom'
import { useSiteSettings } from '../../../context/CmsContext'
import { mergeNavLinks } from '../../header/headerDefaults'
import { filterNavLinks, getHiddenPageIds } from '../../../cms/pageVisibility'
import { LEGAL_PAGES } from '../../../cms/legalLinks'
import LegalDocument from './LegalDocument'

export default function Sitemap() {
  const { settings } = useSiteSettings()
  const hiddenPageIds = getHiddenPageIds(settings)
  const navLinks = filterNavLinks(mergeNavLinks(settings.header?.navLinks), hiddenPageIds)

  return (
    <LegalDocument title="Site" highlight="map">
      <p>Quick links to the main areas of the ATS UK website.</p>
      <div className="grid gap-8 sm:grid-cols-2">
        {navLinks.map((link) => (
          <section key={link.name}>
            <h2 className="mb-3 text-lg font-semibold text-[#111111]">
              <Link to={link.path} className="hover:text-[#dc2626]">
                {link.name}
              </Link>
            </h2>
            {link.dropdown?.length ? (
              <ul className="space-y-2">
                {link.dropdown.map((item) => (
                  <li key={item.path}>
                    <Link to={item.path} className="text-[#4b5563] hover:text-[#dc2626]">
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            ) : null}
          </section>
        ))}
        <section>
          <h2 className="mb-3 text-lg font-semibold text-[#111111]">Legal</h2>
          <ul className="space-y-2">
            {LEGAL_PAGES.map((page) => (
              <li key={page.path}>
                <Link to={page.path} className="text-[#4b5563] hover:text-[#dc2626]">
                  {page.name}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </LegalDocument>
  )
}
