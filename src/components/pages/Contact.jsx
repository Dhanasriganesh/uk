import React, { useId, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  LuBadgeCheck,
  LuClock,
  LuCog,
  LuFileText,
  LuLayers,
  LuMail,
  LuMapPin,
  LuMessageCircle,
  LuPhone,
  LuPlus,
  LuMinus,
  LuZap,
} from 'react-icons/lu'
import { useCmsPage } from '../../hooks/useCmsPage'
import { useSiteSettings } from '../../context/CmsContext'
import { CmsRawImage } from '../cms/CmsMedia'
import {
  ATS_MAP_EMBED_URL,
  CONTACT_HERO_IMAGE,
  CONTACT_HUB_DEFAULTS,
  CONTACT_WORKS_IMAGE,
  mergeContactCards,
  mergeEnquiryTypes,
  mergeFaq,
  resolveSiteAddress,
} from '../contact/contactDefaults'
import ContactEnquiryForm from '../contact/ContactEnquiryForm'

const FAQ_ICONS = [LuLayers, LuFileText, LuMapPin, LuMessageCircle]

const TRUST = [
  { icon: LuZap, label: 'Quick Response' },
  { icon: LuBadgeCheck, label: 'Expert Guidance' },
  { icon: LuCog, label: 'Project Support' },
]

function pickCopy(value, stale, fallback) {
  const text = value?.trim() || ''
  if (!text || stale.includes(text)) return fallback
  return text
}

function telHref(value) {
  const digits = String(value || '').replace(/[^\d+]/g, '')
  return digits ? `tel:${digits}` : ''
}

function mapsHref(address) {
  return `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(address || '')}`
}

function RedSwoosh({ className, variant = 'top' }) {
  const id = useId()
  const d =
    variant === 'top'
      ? 'M0 0h800v20C520 10 380 120 0 92V0Z'
      : 'M800 180H0v-20C280 170 420 60 800 88v92Z'

  return (
    <svg className={className} viewBox="0 0 800 180" preserveAspectRatio="none" aria-hidden>
      <path d={d} fill={`url(#${id})`} />
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#f87171" />
          <stop offset="50%" stopColor="#dc2626" />
          <stop offset="100%" stopColor="#9f1239" />
        </linearGradient>
      </defs>
    </svg>
  )
}

function ContactRow({ icon: Icon, title, children, href }) {
  const inner = (
    <>
      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#fecaca] bg-[#fff5f5] text-[#dc2626]">
        <Icon className="h-4 w-4" aria-hidden />
      </span>
      <span className="min-w-0">
        <span className="block text-sm font-bold text-[#111111]">{title}</span>
        <span className="mt-0.5 block text-sm leading-snug text-[#5f5f5f]">{children}</span>
      </span>
    </>
  )

  if (!href) {
    return <div className="flex items-start gap-3">{inner}</div>
  }

  return (
    <a
      href={href}
      className="flex items-start gap-3 rounded-xl transition hover:opacity-80"
      target={href.startsWith('http') ? '_blank' : undefined}
      rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
    >
      {inner}
    </a>
  )
}

export default function Contact() {
  const { content } = useCmsPage('contact')
  const { settings } = useSiteSettings()
  const hub = { ...CONTACT_HUB_DEFAULTS, ...content }
  const eyebrow = pickCopy(hub.eyebrow, ['GET IN TOUCH'], CONTACT_HUB_DEFAULTS.eyebrow)
  const pageTitle = pickCopy(
    hub.pageTitle || hub.heroTitle,
    ['Contact', 'Contact ATS'],
    CONTACT_HUB_DEFAULTS.pageTitle
  )
  const intro = pickCopy(
    hub.intro || hub.heroSubtitle,
    [
      'Have a question about our engineering, tooling, automation, or consultation services? Get in touch with our team and we will be happy to assist you.',
    ],
    CONTACT_HUB_DEFAULTS.intro
  )
  const formTitle = pickCopy(
    hub.formSectionTitle,
    ['Send Us an Enquiry', 'Tell us about the work'],
    CONTACT_HUB_DEFAULTS.formSectionTitle
  )

  const contactCards = mergeContactCards(content.contactCards, settings)
  const enquiryTypes = mergeEnquiryTypes(content.enquiryTypes)
  const faq = mergeFaq(content.faq)
  const cmsMap = content.mapEmbedUrl?.trim() || settings.contact?.mapEmbedUrl?.trim() || ''
  const mapEmbedUrl =
    cmsMap && !cmsMap.includes('51.301') && !cmsMap.includes('0.480') ? cmsMap : ATS_MAP_EMBED_URL
  const heroImage = content.heroImageUrl?.trim() || CONTACT_HERO_IMAGE
  const worksImage = content.worksImageUrl?.trim() || CONTACT_WORKS_IMAGE

  const address = contactCards[0]?.details || resolveSiteAddress(settings)
  const phone = contactCards[1]?.details
  const email = contactCards[2]?.details
  const hours = contactCards[3]?.details
  const hourLines = useMemo(
    () =>
      String(hours || '')
        .split(',')
        .map((part) => part.trim())
        .filter(Boolean),
    [hours]
  )

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
    enquiryType: enquiryTypes[0]?.value || 'general',
  })
  const [submitted, setSubmitted] = useState(false)
  const [openFaq, setOpenFaq] = useState(0)

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  const resetForm = () => {
    setFormData({
      name: '',
      email: '',
      phone: '',
      subject: '',
      message: '',
      enquiryType: enquiryTypes[0]?.value || 'general',
    })
    setSubmitted(false)
  }

  return (
    <div className="page-shell bg-white text-[#111111]">
      <section className="relative overflow-hidden bg-white">
        <div className="lg:grid lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] lg:items-stretch">
          <div className="site-container flex flex-col justify-center py-8 sm:py-10 lg:max-w-none lg:py-14 lg:pr-6 xl:pr-10">
            <nav className="mb-6 text-xs text-[#5f5f5f] sm:text-sm" aria-label="Breadcrumb">
              <ol className="flex flex-wrap items-center gap-1.5">
                <li>
                  <Link to="/" className="hover:text-[#dc2626]">
                    Home
                  </Link>
                </li>
                <li aria-hidden>&gt;</li>
                <li className="font-medium text-[#111111]">Contact</li>
              </ol>
            </nav>

            <p className="inline-flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.16em] text-[#dc2626] sm:text-xs">
              {eyebrow}
              <span className="h-[2px] w-10 rounded-full bg-[#dc2626]" aria-hidden />
            </p>
            <h1 className="mt-3 max-w-xl text-[clamp(2.1rem,4.2vw,3.5rem)] font-extrabold leading-[1.08] tracking-[-0.03em] text-[#111111]">
              {pageTitle} <span className="text-[#dc2626]">{hub.pageTitleHighlight || 'ATS'}</span>
            </h1>
            <p className="mt-4 max-w-lg text-sm leading-relaxed text-[#5f5f5f] sm:text-base">
              {intro}
            </p>

            <ul className="mt-7 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm font-semibold text-[#111111]">
              {TRUST.map((item, index) => {
                const Icon = item.icon
                return (
                  <li key={item.label} className="inline-flex items-center gap-4">
                    {index > 0 ? <span className="hidden h-4 w-px bg-[#e5e5e5] sm:block" aria-hidden /> : null}
                    <span className="inline-flex items-center gap-2">
                      <Icon className="h-4 w-4 text-[#dc2626]" aria-hidden />
                      {item.label}
                    </span>
                  </li>
                )
              })}
            </ul>
          </div>

          <div className="relative mt-6 min-h-[240px] sm:min-h-[320px] lg:mt-0 lg:min-h-[460px]">
            <CmsRawImage
              src={heroImage}
              fallback={CONTACT_HERO_IMAGE}
              alt="CNC machining at ATS"
              className="absolute inset-0 h-full w-full object-cover object-center"
            />
            <svg
              className="pointer-events-none absolute inset-y-0 left-0 h-full w-[42%] max-w-[280px]"
              viewBox="0 0 280 460"
              preserveAspectRatio="none"
              aria-hidden
            >
              <path
                d="M0 40 C40 120 70 200 48 300 C30 380 70 430 0 460 V40Z"
                fill="none"
                stroke="#e11d2e"
                strokeWidth="18"
                strokeLinecap="round"
              />
            </svg>
            <div
              className="pointer-events-none absolute inset-y-0 left-0 w-[14%] bg-gradient-to-r from-white to-transparent"
              aria-hidden
            />
          </div>
        </div>
      </section>

      <section className="site-container py-10 sm:py-12 lg:py-16">
        <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] lg:gap-8">
          <div className="overflow-hidden rounded-[1.75rem] bg-white shadow-[0_18px_50px_rgba(17,17,17,0.08)]">
            <div className="relative h-52 sm:h-64 lg:h-72">
              <CmsRawImage
                src={worksImage}
                fallback={CONTACT_WORKS_IMAGE}
                alt="ATS UK Maidstone works"
                className="h-full w-full object-cover object-center"
              />
              <RedSwoosh
                className="absolute bottom-0 right-0 h-[42%] w-[58%]"
                variant="bottom"
              />
            </div>
            <div className="space-y-5 px-5 py-6 sm:px-6 sm:py-7">
              {phone ? (
                <ContactRow icon={LuPhone} title={contactCards[1]?.title || 'Call Us'} href={telHref(phone)}>
                  {phone}
                </ContactRow>
              ) : null}
              {email ? (
                <ContactRow icon={LuMail} title={contactCards[2]?.title || 'Email Us'} href={`mailto:${email}`}>
                  {email}
                </ContactRow>
              ) : null}
              {address ? (
                <ContactRow
                  icon={LuMapPin}
                  title={contactCards[0]?.title || 'Head Office'}
                  href={mapsHref(address)}
                >
                  {address}
                </ContactRow>
              ) : null}
              {hours ? (
                <ContactRow icon={LuClock} title={contactCards[3]?.title || 'Business Hours'}>
                  {hourLines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </ContactRow>
              ) : null}
            </div>
          </div>

          <div className="rounded-[1.75rem] border border-[#f1f1f1] bg-white p-5 shadow-[0_18px_50px_rgba(17,17,17,0.08)] sm:p-7 lg:p-8">
            <ContactEnquiryForm
              title={formTitle}
              submitLabel={hub.formSubmitLabel}
              successMessage={hub.formSuccessMessage}
              enquiryTypes={enquiryTypes}
              formData={formData}
              submitted={submitted}
              onChange={handleChange}
              onSubmit={handleSubmit}
              onReset={resetForm}
              onTypeChange={(value) => setFormData((prev) => ({ ...prev, enquiryType: value }))}
            />
          </div>
        </div>
      </section>

      <section className="site-container pb-10 sm:pb-12 lg:pb-16">
        <div className="relative overflow-hidden rounded-[1.75rem] bg-[#f7f7f7] shadow-[0_12px_40px_rgba(17,17,17,0.06)] lg:grid lg:grid-cols-2">
          <div className="relative h-[240px] sm:h-[300px] lg:h-[340px]">
            <iframe
              src={mapEmbedUrl}
              width="100%"
              height="100%"
              style={{ border: 0, filter: 'grayscale(0.65) contrast(0.95)' }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="ATS UK Ltd Location"
            />
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
              <div className="relative flex h-40 w-40 items-center justify-center">
                <span className="absolute inset-0 rounded-full border-2 border-[#dc2626]/20" />
                <span className="absolute inset-6 rounded-full border-2 border-[#dc2626]/35" />
                <span className="absolute inset-12 rounded-full border-2 border-[#dc2626]/50" />
                <span className="relative rounded-full bg-white px-3 py-2 text-center text-[11px] font-bold leading-tight text-[#111111] shadow-[0_10px_30px_rgba(17,17,17,0.16)]">
                  <LuMapPin className="mx-auto mb-1 h-4 w-4 text-[#dc2626]" />
                  Advanced Tooling
                  <br />
                  Systems (UK) Ltd
                </span>
              </div>
            </div>
          </div>
          <div className="relative flex flex-col justify-center px-6 py-8 sm:px-10">
            <RedSwoosh className="absolute right-0 top-0 h-24 w-40" variant="top" />
            <h2 className="text-2xl font-bold text-[#111111] sm:text-3xl">Find Us Here</h2>
            <p className="mt-3 flex items-start gap-2 text-sm leading-relaxed text-[#5f5f5f]">
              <LuMapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#dc2626]" aria-hidden />
              {address}
            </p>
            <a
              href={mapsHref(address)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex w-fit items-center justify-center rounded-full border border-[#d4d4d4] bg-white px-5 py-2.5 text-sm font-semibold text-[#111111] transition hover:border-[#dc2626] hover:text-[#dc2626]"
            >
              View on Map
            </a>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden border-t border-[#f1f1f1] bg-white">
        <svg
          className="pointer-events-none absolute bottom-0 left-0 h-40 w-40 text-[#f3f3f3] sm:h-56 sm:w-56"
          viewBox="0 0 120 120"
          fill="none"
          aria-hidden
        >
          <circle cx="60" cy="60" r="28" stroke="currentColor" strokeWidth="10" />
          {[0, 45, 90, 135].map((deg) => (
            <rect
              key={deg}
              x="52"
              y="8"
              width="16"
              height="22"
              rx="3"
              fill="currentColor"
              transform={`rotate(${deg} 60 60)`}
            />
          ))}
        </svg>

        <div className="site-container grid gap-10 py-12 sm:py-16 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:items-start lg:gap-16 lg:py-20">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#dc2626]">FAQ</p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#111111] sm:text-4xl">
              Frequently
              <br />
              Asked Questions
            </h2>
            <div className="mt-4 h-[3px] w-16 rounded-full bg-[#dc2626]" />
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#5f5f5f]">
              {hub.faqIntro || CONTACT_HUB_DEFAULTS.faqIntro}
            </p>
          </div>

          <div className="space-y-3">
            {faq.map((item, index) => {
              const open = openFaq === index
              const Icon = FAQ_ICONS[index] || LuMessageCircle
              return (
                <div
                  key={item.question}
                  className="overflow-hidden rounded-2xl border border-[#f1f1f1] bg-white shadow-[0_6px_20px_rgba(17,17,17,0.04)]"
                >
                  <button
                    type="button"
                    className="flex w-full items-center gap-3 px-4 py-4 text-left sm:gap-4 sm:px-5"
                    aria-expanded={open}
                    onClick={() => setOpenFaq(open ? -1 : index)}
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#fff5f5] text-[#dc2626]">
                      <Icon className="h-4 w-4" aria-hidden />
                    </span>
                    <span className="flex-1 text-sm font-semibold text-[#111111] sm:text-base">
                      {item.question}
                    </span>
                    <span className="text-[#dc2626]">
                      {open ? <LuMinus className="h-5 w-5" /> : <LuPlus className="h-5 w-5" />}
                    </span>
                  </button>
                  {open ? (
                    <p className="px-4 pb-4 pl-[4.25rem] text-sm leading-relaxed text-[#5f5f5f] sm:px-5 sm:pl-[4.5rem] sm:pb-5">
                      {item.answer}
                    </p>
                  ) : null}
                </div>
              )
            })}
          </div>
        </div>
      </section>
    </div>
  )
}
