import React, { useState, useEffect, useRef } from 'react'
import { Link, useLocation } from 'react-router-dom'
import logo from '../../assets/logo.png'
import { useSiteSettings } from '../../context/CmsContext'
import { mergeNavLinks } from './headerDefaults'
import { filterNavLinks, getHiddenPageIds, isPageHidden } from '../../cms/pageVisibility'
import SiteSearch from './SiteSearch'

const SCROLL_THRESHOLD = 8

function ChevronDown() {
  return (
    <svg className="h-3 w-3 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden>
      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
    </svg>
  )
}

function Header() {
  const location = useLocation()
  const { settings, settingsMediaUrl } = useSiteSettings()
  const hiddenPageIds = getHiddenPageIds(settings)
  const navLinks = filterNavLinks(mergeNavLinks(settings.header?.navLinks), hiddenPageIds)
  const showQuote = !isPageHidden('contact', hiddenPageIds)
  const logoSrc = settingsMediaUrl(settings.logoUrl) || logo
  const [mobileOpen, setMobileOpen] = useState(false)
  const [mobileExpanded, setMobileExpanded] = useState(null)
  const [headerVisible, setHeaderVisible] = useState(true)
  const lastScrollY = useRef(0)

  const isActive = (path) => {
    if (path === '/') return location.pathname === '/'
    return location.pathname === path || location.pathname.startsWith(`${path}/`)
  }

  useEffect(() => {
    lastScrollY.current = window.scrollY

    const onScroll = () => {
      const currentY = window.scrollY
      const delta = currentY - lastScrollY.current

      if (currentY <= 16) {
        setHeaderVisible(true)
      } else if (delta > SCROLL_THRESHOLD) {
        setHeaderVisible(false)
      } else if (delta < -SCROLL_THRESHOLD) {
        setHeaderVisible(true)
      }

      lastScrollY.current = currentY
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!mobileOpen) return
    document.body.classList.add('overflow-hidden')
    setHeaderVisible(true)
    return () => document.body.classList.remove('overflow-hidden')
  }, [mobileOpen])

  useEffect(() => {
    setMobileOpen(false)
    setMobileExpanded(null)
    setHeaderVisible(true)
    lastScrollY.current = window.scrollY
  }, [location.pathname])

  const closeMobile = () => {
    setMobileOpen(false)
    setMobileExpanded(null)
  }

  const showHeader = headerVisible || mobileOpen

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 overflow-visible border-b border-[#f1f1f1] bg-white shadow-sm transition-transform duration-300 ease-in-out motion-reduce:transition-none ${
        showHeader ? 'translate-y-0' : '-translate-y-full'
      }`}
    >
      <div className="site-container flex h-[var(--header-height)] min-w-0 flex-nowrap items-center gap-2 overflow-visible sm:gap-3 lg:gap-3 2xl:gap-4">
        <Link to="/" className="flex h-full shrink-0 items-center py-1" aria-label="ATS home">
          <img
            src={logoSrc}
            alt={settings.siteName || 'ATS'}
            className="h-9 w-auto max-h-[calc(var(--header-height)-0.75rem)] object-contain sm:h-10 lg:h-10 xl:h-11 2xl:h-12"
          />
        </Link>

        <nav className="hidden min-w-0 flex-1 items-center justify-center overflow-visible lg:flex" aria-label="Main">
          <ul className="flex min-w-0 flex-nowrap items-center justify-center gap-x-1.5 lg:gap-x-2 xl:gap-x-3 2xl:gap-x-6">
            {navLinks.map((link) => (
              <li key={link.name} className="group relative flex list-none items-center">
                <Link
                  to={link.path}
                  className={`relative inline-flex items-center gap-0.5 whitespace-nowrap py-2 text-[12px] font-semibold leading-none transition-colors xl:text-[13px] 2xl:text-[14px] ${
                    isActive(link.path) ? 'text-[#dc2626]' : 'text-[#111111] hover:text-[#dc2626]'
                  }`}
                >
                  {link.name}
                  {link.dropdown ? <ChevronDown /> : null}
                  {isActive(link.path) && (
                    <span
                      className="pointer-events-none absolute bottom-0.5 left-1/2 h-[2px] w-7 -translate-x-1/2 rounded-full bg-[#dc2626]"
                      aria-hidden
                    />
                  )}
                </Link>

                {link.dropdown ? (
                  <div
                    className="invisible absolute left-1/2 top-full z-[60] w-72 -translate-x-1/2 pt-2 opacity-0 transition-[opacity,visibility] duration-150 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100"
                    role="menu"
                    aria-label={`${link.name} submenu`}
                  >
                    <div className="max-h-[min(70vh,28rem)] overflow-y-auto rounded-xl border border-[#f1f1f1] bg-white py-2 shadow-[0_12px_40px_rgba(0,0,0,0.12)]">
                      {link.dropdown.map((item) => (
                        <Link
                          key={item.name}
                          to={item.path}
                          role="menuitem"
                          className="block px-5 py-3 text-[14px] font-medium text-[#111111] transition-colors hover:bg-[#fef2f2] hover:text-[#dc2626]"
                        >
                          {item.name}
                        </Link>
                      ))}
                    </div>
                  </div>
                ) : null}
              </li>
            ))}
          </ul>
        </nav>

        <div className="ml-auto flex shrink-0 items-center justify-end gap-1.5 sm:gap-2">
          <SiteSearch
            navLinks={navLinks}
            hiddenPageIds={hiddenPageIds}
            className="hidden lg:block"
            onNavigate={closeMobile}
          />

          {showQuote ? (
          <Link
            to="/contact"
            className="hidden h-9 items-center gap-1.5 rounded-[10px] bg-[#ef4444] px-3 text-[12px] font-semibold text-white transition-colors hover:bg-[#dc2626] md:inline-flex 2xl:h-10 2xl:px-5 2xl:text-[14px]"
          >
            <span className="hidden 2xl:inline">Request a Quote</span>
            <span className="2xl:hidden">Quote</span>
            <svg className="h-4 w-4 shrink-0 text-white" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden>
              <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7-7 7M21 12H3" />
            </svg>
          </Link>
          ) : null}

          <button
            type="button"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#f1f1f1] text-[#111111] lg:hidden"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setMobileOpen((v) => !v)}
          >
            {mobileOpen ? (
              <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div
          id="mobile-nav"
          className="fixed inset-0 z-40 bg-black/40 pt-[var(--header-height)] transition-opacity duration-300 lg:hidden"
          onClick={closeMobile}
        >
          <div
            className="ml-auto flex h-[calc(100dvh-var(--header-height))] w-full max-w-sm flex-col overflow-y-auto border-l border-[#f1f1f1] bg-white shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <nav className="flex flex-col p-6" aria-label="Mobile">
              <SiteSearch
                navLinks={navLinks}
                hiddenPageIds={hiddenPageIds}
                className="mb-4 w-full lg:hidden"
                onNavigate={closeMobile}
              />
              {navLinks.map((link) => (
                <div key={link.name} className="border-b border-[#f1f1f1] py-3 last:border-0">
                  <div className="flex items-center justify-between gap-2">
                    <Link
                      to={link.path}
                      className={`text-[16px] font-semibold ${
                        isActive(link.path) ? 'text-[#dc2626]' : 'text-[#111111]'
                      }`}
                      onClick={(e) => {
                        if (link.dropdown) {
                          e.preventDefault()
                          setMobileExpanded((n) => (n === link.name ? null : link.name))
                        } else {
                          closeMobile()
                        }
                      }}
                    >
                      {link.name}
                    </Link>
                    {link.dropdown && (
                      <button
                        type="button"
                        className={`p-2 text-[#111111] transition-transform ${
                          mobileExpanded === link.name ? 'rotate-180' : ''
                        }`}
                        aria-expanded={mobileExpanded === link.name}
                        aria-label={`Toggle ${link.name}`}
                        onClick={() => setMobileExpanded((n) => (n === link.name ? null : link.name))}
                      >
                        <ChevronDown />
                      </button>
                    )}
                  </div>
                  {link.dropdown && mobileExpanded === link.name && (
                    <div className="mt-2 flex flex-col gap-1 pl-2">
                      {link.dropdown.map((item) => (
                        <Link
                          key={item.name}
                          to={item.path}
                          className="py-2 text-[14px] text-[#5f5f5f] hover:text-[#dc2626]"
                          onClick={closeMobile}
                        >
                          {item.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              {showQuote ? (
                <Link
                  to="/contact"
                  onClick={closeMobile}
                  className="mt-4 flex h-9 items-center justify-center gap-2 rounded-[10px] bg-[#ef4444] px-4 text-[13px] font-semibold text-white hover:bg-[#dc2626]"
                >
                  Request a Quote
                  <svg className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7-7 7M21 12H3" />
                  </svg>
                </Link>
              ) : null}
            </nav>
          </div>
        </div>
      )}
    </header>
  )
}

export default Header
