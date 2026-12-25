import { cache } from 'react'

import { getSections } from 'content'

import type { FastSyncContent } from '@features/account'

// Copy and documentation blocks of the FastSync page in the account area
export const loadFastSyncContent = cache(async () => {
  const content = await getSections('account/fastsync.json')

  return content as unknown as FastSyncContent
})
