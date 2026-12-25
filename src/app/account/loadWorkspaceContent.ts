import { cache } from 'react'

import { getSections } from 'content'

import type { WorkspaceContent } from '@features/account'

// Copy for the signed-in account area (my services, subscriptions, API and dataset pages)
export const loadWorkspaceContent = cache(async () => {
  const content = await getSections('account/workspace.json')

  return content as unknown as WorkspaceContent
})
