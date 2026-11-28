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
    <svg
      className="h-3 w-3 shrink-0"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      viewBox="0 0 24 24"
      aria-hidden
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
    </svg>
  )
}

function ArrowRight() {
  return (
    <svg
      className="h-4 w-4"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      viewBox="0 0 24 24"
      aria-hidden
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7-7 7M21 12H3" />
    </svg>
  )
}

function Header() {
  const location = useLocation()
  const { settings, settingsMediaUrl } = useSiteSettings()

  const hiddenPageIds = getHiddenPageIds(settings)
  const navLinks = filterNavLinks(
    mergeNavLinks(settings.header?.navLinks),
    hiddenPageIds
  )

  const showQuote = !isPageHidden('contact', hiddenPageIds)
  const logoSrc = settingsMediaUrl(settings.logoUrl) || logo

  const [mobileOpen, setMobileOpen] = useState(false)
  const [mobileExpanded, setMobileExpanded] = useState(null)
  const [desktopOpen, setDesktopOpen] = useState(null)
  const [headerVisible, setHeaderVisible] = useState(true)

  const lastScrollY = useRef(0)
  const desktopNavRef = useRef(null)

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
    setDesktopOpen(null)
    setHeaderVisible(true)
    lastScrollY.current = window.scrollY
  }, [location.pathname])

  useEffect(() => {
    const onPointerDown = (event) => {
      if (!desktopNavRef.current?.contains(event.target)) {
        setDesktopOpen(null)
      }
    }
    document.addEventListener('pointerdown', onPointerDown)
    return () => document.removeEventListener('pointerdown', onPointerDown)
  }, [])

  const closeMobile = () => {
    setMobileOpen(false)
    setMobileExpanded(null)
  }

  const showHeader = headerVisible || mobileOpen

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 bg-white border-b border-gray-100 transition-transform duration-300 ${
        showHeader ? 'translate-y-0' : '-translate-y-full'
      }`}
    >
      {/* Main Header */}
      <div className="site-container flex h-[var(--header-height)] items-center gap-2 laptop:gap-3 xl:gap-6">

        {/* Logo */}
        <Link
          to="/"
          className="flex shrink-0 items-center py-2"
          aria-label="ATS Home"
        >
          <img
            src={logoSrc}
            alt={settings.siteName || 'ATS'}
            className="h-11 w-auto max-w-[150px] object-contain sm:h-12 laptop:max-w-[160px] xl:h-[60px] xl:max-w-[200px] 2xl:h-[68px] 2xl:max-w-[220px]"
          />
        </Link>

        {/* Brand Divider */}
        <span className="hidden h-9 w-px shrink-0 bg-red-500 laptop:block xl:h-12" />

        {/* Desktop Navigation */}
        <nav
          ref={desktopNavRef}
          className="hidden min-w-0 flex-1 items-center overflow-visible laptop:flex laptop:pl-12 xl:pl-48 2xl:pl-64"
          aria-label="Main"
        >
          <ul className="flex items-center gap-x-3 xl:gap-x-6 2xl:gap-x-8">
            {navLinks.map((link) => {
              const isOpen = desktopOpen === link.name

              return (
              <li
                key={link.name}
                className="relative flex items-center"
              >
                <Link
                  to={link.path}
                  aria-expanded={link.dropdown ? isOpen : undefined}
                  aria-haspopup={link.dropdown ? 'menu' : undefined}
                  className={`relative inline-flex items-center gap-1 whitespace-nowrap py-4 text-[13px] font-semibold transition-colors xl:gap-1.5 xl:py-5 xl:text-[15px] ${
                    isActive(link.path)
                      ? 'text-red-600'
                      : 'text-gray-900 hover:text-red-600'
                  }`}
                  onClick={(e) => {
                    if (!link.dropdown) return
                    e.preventDefault()
                    setDesktopOpen((open) => (open === link.name ? null : link.name))
                  }}
                >
                  {link.name}

                  {link.dropdown && (
                    <span className={`inline-flex transition-transform ${isOpen ? 'rotate-180' : ''}`}>
                      <ChevronDown />
                    </span>
                  )}

                  {/* Active underline */}
                  {isActive(link.path) && (
                    <span
                      className="absolute bottom-3 left-0 right-0 h-[2px] bg-red-600"
                      aria-hidden
                    />
                  )}
                </Link>

                {/* Desktop Dropdown */}
                {link.dropdown && (
                  <div
                    className={`absolute left-1/2 top-full z-[60] w-72 -translate-x-1/2 pt-2 transition-[opacity,visibility] duration-150 ${
                      isOpen ? 'visible opacity-100' : 'invisible opacity-0 pointer-events-none'
                    }`}
                    role="menu"
                    aria-label={`${link.name} submenu`}
                  >
                    <div className="max-h-[min(70vh,28rem)] overflow-y-auto rounded-xl border border-gray-100 bg-white py-2 shadow-[0_12px_40px_rgba(0,0,0,0.12)]">
                      {link.dropdown.map((item) => (
                        <Link
                          key={item.name}
                          to={item.path}
                          role="menuitem"
                          className="block px-5 py-3 text-[14px] font-medium text-gray-800 transition-colors hover:bg-red-50 hover:text-red-600"
                          onClick={() => setDesktopOpen(null)}
                        >
                          {item.name}
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </li>
              )
            })}
          </ul>
        </nav>

        {/* Right Actions */}
        <div className="ml-auto flex shrink-0 items-center gap-2 xl:gap-3">

          {/* Search */}
          <SiteSearch
            navLinks={navLinks}
            hiddenPageIds={hiddenPageIds}
            variant="icon"
            className="hidden laptop:block"
            onNavigate={closeMobile}
          />

          {/* Request Quote */}
          {showQuote && (
            <Link
              to="/contact"
              className="hidden h-9 items-center gap-1.5 rounded-lg bg-red-600 px-3 text-[13px] font-semibold text-white transition-all hover:bg-red-700 hover:shadow-lg laptop:inline-flex xl:h-12 xl:gap-3 xl:rounded-xl xl:px-6 xl:text-[14px]"
            >
              <span className="xl:hidden">Quote</span>
              <span className="hidden xl:inline">Request a Quote</span>
              <ArrowRight />
            </Link>
          )}

          {/* Mobile Menu Button */}
          <button
            type="button"
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-gray-200 text-gray-900 transition hover:border-red-500 hover:text-red-600 laptop:hidden"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setMobileOpen((v) => !v)}
          >
            {mobileOpen ? (
              <svg
                className="h-5 w-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg
                className="h-5 w-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div
          id="mobile-nav"
          className="fixed inset-0 z-40 bg-black/40 pt-[var(--header-height)] laptop:hidden"
          onClick={closeMobile}
        >
          <div
            className="ml-auto flex h-[calc(100dvh-var(--header-height))] w-full max-w-sm flex-col overflow-y-auto border-l border-gray-100 bg-white shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <nav className="flex flex-col p-6" aria-label="Mobile">

              <SiteSearch
                navLinks={navLinks}
                hiddenPageIds={hiddenPageIds}
                className="mb-5 w-full laptop:hidden"
                onNavigate={closeMobile}
              />

              {navLinks.map((link) => (
                <div
                  key={link.name}
                  className="border-b border-gray-100 py-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <Link
                      to={link.path}
                      className={`text-[16px] font-semibold ${
                        isActive(link.path)
                          ? 'text-red-600'
                          : 'text-gray-900'
                      }`}
                      onClick={(e) => {
                        if (link.dropdown) {
                          e.preventDefault()
                          setMobileExpanded((n) =>
                            n === link.name ? null : link.name
                          )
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
                        className={`p-2 text-gray-900 transition-transform ${
                          mobileExpanded === link.name ? 'rotate-180' : ''
                        }`}
                        aria-expanded={mobileExpanded === link.name}
                        aria-label={`Toggle ${link.name}`}
                        onClick={() =>
                          setMobileExpanded((n) =>
                            n === link.name ? null : link.name
                          )
                        }
                      >
                        <ChevronDown />
                      </button>
                    )}
                  </div>

                  {link.dropdown && mobileExpanded === link.name && (
                    <div className="mt-3 flex flex-col gap-1 pl-3">
                      {link.dropdown.map((item) => (
                        <Link
                          key={item.name}
                          to={item.path}
                          className="py-2 text-[14px] text-gray-600 transition hover:text-red-600"
                          onClick={closeMobile}
                        >
                          {item.name}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}

              {/* Mobile Quote Button */}
              {showQuote && (
                <Link
                  to="/contact"
                  onClick={closeMobile}
                  className="mt-5 flex h-12 items-center justify-center gap-2 rounded-xl bg-red-600 px-4 text-sm font-semibold text-white transition hover:bg-red-700"
                >
                  Request a Quote
                  <ArrowRight />
                </Link>
              )}
            </nav>
          </div>
        </div>
      )}
    </header>
  )
}

export default Header
