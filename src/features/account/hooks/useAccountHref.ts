'use client'

import { useSearchParams } from 'next/navigation'

// Keeps the mock preview params (?type=…&subscribed=…) while moving between account pages
export const useAccountHref = () => {
  const searchParams = useSearchParams()
  const query = searchParams.toString()

  return (href: string) => (query ? `${href}?${query}` : href)
}
