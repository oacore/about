import { cache } from 'react'

import { getSections } from 'content'

import type { AccountContent } from '@features/registration/account'

// Copy for the account pages: registration steps, sign in and password recovery
export const loadAccountContent = cache(async () => {
  const content = await getSections('account/account.json')

  return content as unknown as AccountContent
})
