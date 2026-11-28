import React from 'react'
import {
  LuArrowRight,
  LuChartColumn,
  LuCheck,
  LuChevronDown,
  LuClock,
  LuHandshake,
  LuHeadphones,
  LuMail,
  LuNavigation,
  LuPencilLine,
  LuPhone,
  LuUser,
  LuWrench,
} from 'react-icons/lu'

const TYPE_ICONS = {
  general: LuNavigation,
  sales: LuChartColumn,
  support: LuHeadphones,
  service: LuWrench,
  partnership: LuHandshake,
}

const SUBJECTS = [
  'Product quote',
  'Machine service',
  'Spare parts',
  'Consultation',
  'Other',
]

const fieldClass =
  'w-full rounded-xl border border-[#ececec] bg-white py-3 pl-10 pr-3 text-sm text-[#111111] outline-none transition placeholder:text-[#b0b0b0] focus:border-[#dc2626] focus:ring-2 focus:ring-[#dc2626]/10'

export default function ContactEnquiryForm({
  title,
  submitLabel,
  successMessage,
  enquiryTypes,
  formData,
  submitted,
  onChange,
  onSubmit,
  onReset,
  onTypeChange,
}) {
  if (submitted) {
    return (
      <div className="flex min-h-[22rem] flex-col justify-center">
        <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#fef2f2] text-[#dc2626]">
          <LuCheck className="h-6 w-6" strokeWidth={2.5} aria-hidden />
        </span>
        <h2 className="mt-5 text-2xl font-bold text-[#111111] sm:text-3xl">Enquiry received</h2>
        <p className="mt-3 max-w-md text-sm leading-relaxed text-[#5f5f5f] sm:text-base">
          {successMessage}
        </p>
        <button
          type="button"
          onClick={onReset}
          className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-[#dc2626] hover:underline"
        >
          Send another message
          <LuArrowRight className="h-4 w-4" aria-hidden />
        </button>
      </div>
    )
  }

  return (
    <>
      <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#dc2626]">
        Send an enquiry
      </p>
      <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#111111] sm:text-[2rem]">
        {title}
      </h2>

      <form onSubmit={onSubmit} className="mt-6">
        <fieldset>
          <legend className="sr-only">Enquiry type</legend>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
            {enquiryTypes.map((type) => {
              const active = formData.enquiryType === type.value
              const Icon = TYPE_ICONS[type.value] || LuNavigation
              return (
                <button
                  key={type.value}
                  type="button"
                  onClick={() => onTypeChange(type.value)}
                  className={`flex flex-col items-center gap-2 rounded-2xl border px-2 py-3 text-center transition ${
                    active
                      ? 'border-[#dc2626] bg-[#fff8f8] shadow-[0_8px_20px_rgba(220,38,38,0.08)]'
                      : 'border-[#ececec] bg-white hover:border-[#dc2626]/40'
                  }`}
                >
                  <span
                    className={`flex h-10 w-10 items-center justify-center rounded-xl ${
                      active ? 'bg-[#dc2626] text-white' : 'bg-[#f5f5f5] text-[#6b6b6b]'
                    }`}
                  >
                    <Icon className="h-5 w-5" aria-hidden />
                  </span>
                  <span
                    className={`text-[11px] font-semibold leading-tight ${
                      active ? 'text-[#dc2626]' : 'text-[#4b4b4b]'
                    }`}
                  >
                    {type.label}
                  </span>
                </button>
              )
            })}
          </div>
        </fieldset>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <label className="block">
            <span className="mb-1.5 block text-sm font-semibold text-[#111111]">Full Name *</span>
            <span className="relative block">
              <LuUser className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#b0b0b0]" />
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={onChange}
                required
                className={fieldClass}
                placeholder="Enter your full name"
              />
            </span>
          </label>
          <label className="block">
            <span className="mb-1.5 block text-sm font-semibold text-[#111111]">Work Email *</span>
            <span className="relative block">
              <LuMail className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#b0b0b0]" />
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={onChange}
                required
                className={fieldClass}
                placeholder="Enter your email address"
              />
            </span>
          </label>
          <label className="block">
            <span className="mb-1.5 block text-sm font-semibold text-[#111111]">Phone</span>
            <span className="relative block">
              <LuPhone className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#b0b0b0]" />
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={onChange}
                className={fieldClass}
                placeholder="+44"
              />
            </span>
          </label>
          <label className="block">
            <span className="mb-1.5 block text-sm font-semibold text-[#111111]">Subject *</span>
            <span className="relative block">
              <LuChevronDown className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#b0b0b0]" />
              <select
                name="subject"
                value={formData.subject}
                onChange={onChange}
                required
                className={`${fieldClass} appearance-none pl-3 pr-9 text-[#111111]`}
              >
                <option value="" disabled>
                  Select a subject
                </option>
                {SUBJECTS.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </span>
          </label>
        </div>

        <label className="mt-4 block">
          <span className="mb-1.5 block text-sm font-semibold text-[#111111]">Project Notes *</span>
          <span className="relative block">
            <LuPencilLine className="pointer-events-none absolute left-3 top-3.5 h-4 w-4 text-[#b0b0b0]" />
            <textarea
              name="message"
              value={formData.message}
              onChange={onChange}
              required
              rows={4}
              className={`${fieldClass} resize-none pt-3`}
              placeholder="Tell us about your requirement, project details or any specific query…"
            />
          </span>
        </label>

        <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="inline-flex items-center gap-2 text-xs text-[#6b6b6b]">
            <LuClock className="h-4 w-4 text-[#dc2626]" aria-hidden />
            Typical reply within one working day.
          </p>
          <button
            type="submit"
            className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-[#dc2626] px-6 text-sm font-semibold text-white shadow-[0_10px_24px_rgba(220,38,38,0.28)] transition hover:bg-[#b91c1c]"
          >
            {submitLabel}
            <LuArrowRight className="h-4 w-4" aria-hidden />
          </button>
        </div>
      </form>
    </>
  )
}
