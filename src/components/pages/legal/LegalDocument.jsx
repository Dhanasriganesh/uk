import React from 'react'
import { Link } from 'react-router-dom'

export default function LegalDocument({ title, highlight, updated, children }) {
  return (
    <div className="page-shell bg-white text-[#111111]">
      <section className="border-b border-[#f1f1f1] bg-[#fafafa] py-10 sm:py-12">
        <div className="site-container">
          <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#dc2626]">
            Legal
          </p>
          <h1 className="page-hero-title-sm text-black">
            {title} {highlight ? <span className="text-[#dc2626]">{highlight}</span> : null}
          </h1>
          {updated ? (
            <p className="mt-3 text-sm text-[#6b7280]">Last updated: {updated}</p>
          ) : null}
        </div>
      </section>
      <section className="py-10 sm:py-14">
        <div className="site-container">
          <div className="mx-auto max-w-3xl space-y-8 text-[15px] leading-relaxed text-[#4b5563]">
            {children}
            <p className="border-t border-[#f1f1f1] pt-6 text-sm">
              Questions?{' '}
              <Link to="/contact" className="font-semibold text-[#dc2626] hover:underline">
                Contact ATS
              </Link>
              .
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}

export function LegalBlock({ title, children }) {
  return (
    <section>
      <h2 className="mb-3 text-lg font-semibold text-[#111111]">{title}</h2>
      <div className="space-y-3">{children}</div>
    </section>
  )
}
