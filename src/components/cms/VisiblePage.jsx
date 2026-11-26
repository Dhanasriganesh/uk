import React from 'react'
import { Navigate } from 'react-router-dom'
import { useSiteSettings } from '../../context/CmsContext'
import { getHiddenPageIds, isPageHidden } from '../../cms/pageVisibility'

export default function VisiblePage({ pageId, children }) {
  const { settings } = useSiteSettings()
  if (isPageHidden(pageId, getHiddenPageIds(settings))) {
    return <Navigate to="/" replace />
  }
  return children
}
