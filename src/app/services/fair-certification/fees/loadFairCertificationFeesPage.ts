import { cache } from 'react'

import { getSections } from 'content'

import type { FairCertificationFeesData } from '@features/fair-certification'

export const loadFairCertificationFeesPage = cache(
  async (): Promise<FairCertificationFeesData | undefined> => {
    const page = (await getSections('fair-certification')) as {
      fees?: { fees?: FairCertificationFeesData }
    }

    return page.fees?.fees
  },
)
