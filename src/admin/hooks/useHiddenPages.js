import { useCallback, useState } from 'react'
import { useAuth } from '../../context/AuthContext'
import { useSiteSettings } from '../../context/CmsContext'
import { saveSiteSettings } from '../../firebase/cmsService'
import { stripSettingsMeta } from '../utils/stripSettingsMeta'
import { canRemovePage, getHiddenPageIds } from '../../cms/pageVisibility'

export function useHiddenPages() {
  const { user } = useAuth()
  const { settings } = useSiteSettings()
  const hiddenPageIds = getHiddenPageIds(settings)
  const [updating, setUpdating] = useState(false)
  const [error, setError] = useState('')

  const setPageHidden = useCallback(
    async (pageId, hidden) => {
      if (!canRemovePage(pageId)) return
      setUpdating(true)
      setError('')
      try {
        const current = getHiddenPageIds(settings)
        const nextIds = hidden
          ? [...new Set([...current, pageId])]
          : current.filter((id) => id !== pageId)
        await saveSiteSettings(stripSettingsMeta({ ...settings, hiddenPageIds: nextIds }), user?.email)
      } catch (err) {
        setError(err.message || 'Could not update page visibility')
        throw err
      } finally {
        setUpdating(false)
      }
    },
    [settings, user?.email]
  )

  return { hiddenPageIds, setPageHidden, updating, error, setError }
}
