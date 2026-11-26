import React, { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  LuArrowRight,
  LuDatabase,
  LuEye,
  LuEyeOff,
  LuFileText,
  LuGlobe,
  LuHouse,
  LuLayers,
  LuNewspaper,
  LuPackage,
  LuSearch,
  LuSettings,
  LuUsers,
  LuWrench,
} from 'react-icons/lu'
import { PAGE_GROUPS, ALL_PAGE_IDS } from '../../cms/pageRegistry'
import { PAGE_DEFAULTS } from '../../cms/defaultContent'
import { savePageContent, saveSiteSettings } from '../../firebase/cmsService'
import { useAuth } from '../../context/AuthContext'
import { useHiddenPages } from '../hooks/useHiddenPages'
import { canRemovePage } from '../../cms/pageVisibility'
import AdminPageShell from '../components/ui/AdminPageShell'
import PageHeader from '../components/ui/PageHeader'
import Alert from '../components/ui/Alert'
import Button from '../components/ui/Button'
import Card from '../components/ui/Card'

const GROUP_ICONS = {
  Site: LuSettings,
  'Home Page': LuHouse,
  'Main Pages': LuGlobe,
  Services: LuPackage,
  'Packaging Products (Legacy)': LuPackage,
  Products: LuPackage,
  'Consultation Services': LuWrench,
  'ATS at a Glance': LuUsers,
}

const PAGE_ICONS = {
  settings: LuSettings,
  home: LuHouse,
  news: LuNewspaper,
}

function getPageIcon(pageId) {
  return PAGE_ICONS[pageId] || LuFileText
}

function matchesQuery(page, query) {
  if (!query) return true
  return (
    page.label.toLowerCase().includes(query) ||
    page.description.toLowerCase().includes(query) ||
    page.id.toLowerCase().includes(query)
  )
}

function PageCard({ page, hidden, updating, onHide, onRestore }) {
  const PageIcon = getPageIcon(page.id)
  const removable = canRemovePage(page.id)

  return (
    <div className="group relative flex min-h-[120px] flex-col overflow-hidden rounded-xl border border-slate-200/80 bg-white shadow-sm transition-all sm:rounded-2xl sm:hover:-translate-y-0.5 sm:hover:border-red-200 sm:hover:shadow-md sm:hover:shadow-red-100/50">
      <Link
        to={`/admin/pages/${page.id}`}
        className="flex min-h-[120px] flex-1 flex-col p-4 active:scale-[0.99] sm:p-5"
      >
        <div className="mb-3 flex items-start justify-between gap-3 sm:mb-4">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 text-slate-700 transition-colors group-hover:bg-red-50 group-hover:text-red-600">
            <PageIcon className="h-5 w-5" aria-hidden />
          </span>
          <span className="flex h-8 w-8 items-center justify-center rounded-full text-slate-400 transition-all sm:text-slate-300 sm:group-hover:bg-red-600 sm:group-hover:text-white">
            <LuArrowRight className="h-4 w-4" aria-hidden />
          </span>
        </div>
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-semibold text-slate-900 group-hover:text-red-700">{page.label}</h3>
          {hidden ? (
            <span className="shrink-0 rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-slate-500">
              Removed
            </span>
          ) : null}
        </div>
        <p className="mt-1 flex-1 text-sm leading-relaxed text-slate-500 line-clamp-2 sm:line-clamp-none">
          {page.description}
        </p>
        <span className="mt-3 inline-flex items-center text-xs font-semibold text-red-600 sm:mt-4 sm:uppercase sm:tracking-wide sm:opacity-0 sm:transition-opacity sm:group-hover:opacity-100">
          Edit content →
        </span>
      </Link>
      {removable ? (
        <div className="flex items-center justify-end border-t border-slate-100 px-4 py-2.5">
          {hidden ? (
            <button
              type="button"
              disabled={updating}
              onClick={() => onRestore(page)}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-red-600 hover:text-red-700 disabled:opacity-50"
            >
              <LuEye className="h-3.5 w-3.5" aria-hidden />
              Restore to site
            </button>
          ) : (
            <button
              type="button"
              disabled={updating}
              onClick={() => onHide(page)}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-red-600 disabled:opacity-50"
            >
              <LuEyeOff className="h-3.5 w-3.5" aria-hidden />
              Remove from site
            </button>
          )}
        </div>
      ) : null}
    </div>
  )
}

function GroupSection({ group, hidden, updating, onHide, onRestore }) {
  const GroupIcon = GROUP_ICONS[group.label] || LuLayers
  return (
    <section>
      <div className="mb-4 flex items-center gap-3">
        <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-slate-900 text-white">
          <GroupIcon className="h-4 w-4" aria-hidden />
        </span>
        <div>
          <h2 className="text-base font-bold text-slate-900">{group.label}</h2>
          <p className="text-xs text-slate-500">
            {group.pages.length} page{group.pages.length !== 1 ? 's' : ''}
          </p>
        </div>
      </div>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 xl:grid-cols-3">
        {group.pages.map((page) => (
          <PageCard
            key={page.id}
            page={page}
            hidden={hidden}
            updating={updating}
            onHide={onHide}
            onRestore={onRestore}
          />
        ))}
      </div>
    </section>
  )
}

export default function DashboardPage() {
  const { user } = useAuth()
  const { hiddenPageIds, setPageHidden, updating, error, setError } = useHiddenPages()
  const [seeding, setSeeding] = useState(false)
  const [seedMessage, setSeedMessage] = useState('')
  const [query, setQuery] = useState('')

  const totalPages = ALL_PAGE_IDS.filter((id) => id !== 'settings').length
  const hiddenSet = useMemo(() => new Set(hiddenPageIds), [hiddenPageIds])

  const { visibleGroups, hiddenGroups } = useMemo(() => {
    const q = query.trim().toLowerCase()
    const split = PAGE_GROUPS.map((group) => {
      const matching = group.pages.filter((page) => matchesQuery(page, q))
      return {
        label: group.label,
        visible: matching.filter((page) => !hiddenSet.has(page.id)),
        hidden: matching.filter((page) => hiddenSet.has(page.id)),
      }
    })
    return {
      visibleGroups: split
        .filter((group) => group.visible.length > 0)
        .map((group) => ({ label: group.label, pages: group.visible })),
      hiddenGroups: split
        .filter((group) => group.hidden.length > 0)
        .map((group) => ({ label: group.label, pages: group.hidden })),
    }
  }, [query, hiddenSet])

  const seedDatabase = async () => {
    if (
      !confirm(
        'This will upload default content for all pages. Existing content will be merged/overwritten per page. Continue?'
      )
    ) {
      return
    }
    setSeeding(true)
    setSeedMessage('')
    try {
      await saveSiteSettings(
        { ...PAGE_DEFAULTS.settings, hiddenPageIds },
        user?.email
      )
      for (const pageId of ALL_PAGE_IDS) {
        if (pageId === 'settings') continue
        const content = PAGE_DEFAULTS[pageId]
        if (content) {
          await savePageContent(pageId, structuredClone(content), user?.email)
        }
      }
      setSeedMessage('Database seeded with default page content.')
    } catch (err) {
      setSeedMessage(`Error: ${err.message}`)
    } finally {
      setSeeding(false)
    }
  }

  const hidePage = async (page) => {
    if (
      !confirm(
        `Remove “${page.label}” from the website?\n\nIt will disappear from menus, search, and the live site. You can restore it later from Removed pages.`
      )
    ) {
      return
    }
    try {
      await setPageHidden(page.id, true)
    } catch {
      /* error is shown via hook */
    }
  }

  const restorePage = async (page) => {
    if (!confirm(`Restore “${page.label}” to the website?`)) return
    try {
      await setPageHidden(page.id, false)
    } catch {
      /* error is shown via hook */
    }
  }

  return (
    <AdminPageShell>
      <PageHeader
        title="Content Dashboard"
        description="Browse and edit every page on your website. Remove a page to hide it from visitors — you can restore it anytime."
        actions={
          <Button
            variant="secondary"
            icon={LuDatabase}
            fullWidth
            onClick={seedDatabase}
            disabled={seeding}
            className="sm:w-auto"
          >
            {seeding ? 'Seeding…' : 'Seed defaults'}
          </Button>
        }
      />

      <div className="mb-6 grid grid-cols-1 gap-3 sm:mb-8 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3">
        <Card className="relative overflow-hidden">
          <div className="absolute right-0 top-0 h-24 w-24 translate-x-6 -translate-y-6 rounded-full bg-red-500/10" />
          <p className="text-sm font-medium text-slate-500">Managed pages</p>
          <p className="mt-1 text-3xl font-bold text-slate-900">{totalPages + 1}</p>
          <p className="mt-1 text-xs text-slate-400">
            {hiddenPageIds.length
              ? `${hiddenPageIds.length} removed from the live site`
              : 'Including global settings'}
          </p>
        </Card>
        <Card>
          <p className="text-sm font-medium text-slate-500">Content groups</p>
          <p className="mt-1 text-3xl font-bold text-slate-900">{PAGE_GROUPS.length}</p>
          <p className="mt-1 text-xs text-slate-400">Organized by site section</p>
        </Card>
        <Card className="sm:col-span-2 lg:col-span-1">
          <p className="text-sm font-medium text-slate-500">Quick tip</p>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            Use <strong>Remove from site</strong> on a page card to hide it from visitors. Home and Global Settings stay published.
          </p>
        </Card>
      </div>

      {error && (
        <Alert variant="error" className="mb-6" onDismiss={() => setError('')}>
          {error}
        </Alert>
      )}

      {seedMessage && (
        <Alert
          variant={seedMessage.startsWith('Error') ? 'error' : 'success'}
          className="mb-6"
          onDismiss={() => setSeedMessage('')}
        >
          {seedMessage}
        </Alert>
      )}

      <div className="relative mb-6 w-full sm:mb-8 sm:max-w-xl">
        <LuSearch className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" aria-hidden />
        <input
          type="search"
          placeholder="Search pages…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          className="h-11 w-full rounded-xl border border-slate-200 bg-white pl-10 pr-4 text-base text-slate-900 shadow-sm placeholder:text-slate-400 focus:border-red-500 focus:outline-none focus:ring-2 focus:ring-red-500/20 sm:text-sm"
        />
      </div>

      <div className="space-y-8 sm:space-y-10">
        {visibleGroups.length === 0 && hiddenGroups.length === 0 ? (
          <Card className="text-center">
            <p className="text-sm text-slate-500">No pages match your search.</p>
          </Card>
        ) : (
          visibleGroups.map((group) => (
            <GroupSection
              key={group.label}
              group={group}
              hidden={false}
              updating={updating}
              onHide={hidePage}
              onRestore={restorePage}
            />
          ))
        )}

        {hiddenGroups.length > 0 ? (
          <div className="space-y-8 border-t border-slate-200 pt-8 sm:space-y-10 sm:pt-10">
            <div>
              <h2 className="text-base font-bold text-slate-900">Removed pages</h2>
              <p className="mt-1 text-sm text-slate-500">
                Hidden from the live website. Restore a page to publish it again.
              </p>
            </div>
            {hiddenGroups.map((group) => (
              <GroupSection
                key={`hidden-${group.label}`}
                group={group}
                hidden
                updating={updating}
                onHide={hidePage}
                onRestore={restorePage}
              />
            ))}
          </div>
        ) : null}
      </div>
    </AdminPageShell>
  )
}
