'use client'

import { useEffect, useRef, useState, useSyncExternalStore } from 'react'

/** Anchor of the features' details and comparison table: /membership#comparison-table */
export const COMPARISON_TABLE_ID = 'comparison-table'

const subscribeToHash = (onChange: () => void) => {
  window.addEventListener('hashchange', onChange)
  return () => window.removeEventListener('hashchange', onChange)
}

export const useTable = () => {
  // A /membership#comparison-table link opens the table (read in the browser only)
  const linked = useSyncExternalStore(
    subscribeToHash,
    () => window.location.hash === `#${COMPARISON_TABLE_ID}`,
    () => false,
  )
  const [toggled, setToggled] = useState<boolean>()
  const visibleTable = toggled ?? linked
  const tableRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!visibleTable || !tableRef.current) return
    tableRef.current.scrollIntoView({ behavior: 'smooth' })
  }, [visibleTable])

  const toggleVisibleTable = () => {
    const next = !visibleTable
    // Keep the address shareable: #comparison-table while open (no history entry, no jump)
    const { pathname, search } = window.location
    window.history.replaceState(null, '', next ? `#${COMPARISON_TABLE_ID}` : `${pathname}${search}`)
    setToggled(next)
  }

  return { visibleTable, toggleVisibleTable, tableRef }
}
