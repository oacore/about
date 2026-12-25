import type { Account, AccountType } from './types'

/*
 * TEMP: UI-only mock of the signed-in account until the account API is wired.
 * Preview other states with query params, e.g. /account?type=academic&subscribed=true
 */

export type AccountPreview = {
  type?: string
  subscribed?: string
}

const ACCOUNT_TYPES: AccountType[] = ['personal', 'academic', 'nonAcademic']

const PLAN_BY_TYPE: Record<AccountType, string> = {
  personal: 'personal',
  academic: 'academic',
  nonAcademic: 'nonAcademic',
}

const RATE_LIMIT_BY_TYPE: Record<AccountType, string> = {
  personal: '1k',
  academic: '5k',
  nonAcademic: '200k',
}

const parseAccountType = (value?: string): AccountType =>
  ACCOUNT_TYPES.find((type) => type.toLowerCase() === value?.replace('-', '').toLowerCase()) ??
  'personal'

export const getMockAccount = ({ type, subscribed }: AccountPreview = {}): Account => {
  const accountType = parseAccountType(type)
  const isSubscribed = subscribed === 'true'

  return {
    type: accountType,
    name: 'Elena',
    email: 'elena.marquez@example.org',
    subscriptions: isSubscribed
      ? {
          api: {
            planId: PLAN_BY_TYPE[accountType],
            subscribedOn: '17/11/2026',
            activeUntil: '17/11/2027',
          },
          dataset: { planId: 'metadata', subscribedOn: '17/11/2026', activeUntil: '17/11/2027' },
          fastSync: { planId: 'fastSync', subscribedOn: '17/11/2026', activeUntil: '17/11/2027' },
        }
      : {},
    datasetPlans: isSubscribed ? ['metadata', 'works'] : [],
    api: {
      rateLimit: RATE_LIMIT_BY_TYPE[accountType],
      trialDaysLeft: accountType === 'nonAcademic' ? 23 : undefined,
      keys: [
        {
          id: 'production',
          label: 'Production',
          maskedKey: 'core_live_••••••••8Q4P',
          createdOn: '12 Aug 2026',
          lastUsed: '3 min ago',
        },
        {
          id: 'sandbox',
          label: 'Research sandbox',
          maskedKey: 'core_test_••••••••1L7C',
          createdOn: '7 Jul 2026',
          lastUsed: 'yesterday',
        },
      ],
    },
    datasets: [
      {
        id: 'metadata',
        month: 'October 2026',
        name: 'Metadata dataset',
        sizes: [
          { value: '749 GB', label: 'compressed' },
          { value: '2.7 TB', label: 'extracted' },
        ],
        text: 'Contains only metadata.',
        status: 'available',
      },
      {
        id: 'works',
        month: 'November 2026',
        name: 'Works dataset',
        sizes: [
          { value: '749 GB', label: 'compressed' },
          { value: '2.7 TB', label: 'extracted' },
        ],
        text: 'Contains only works metadata.',
        status: 'available',
      },
      {
        id: 'fullText',
        month: 'December 2026',
        name: 'Outputs full text dataset',
        sizes: [
          { value: '749 GB', label: 'compressed' },
          { value: '2.7 TB', label: 'extracted' },
        ],
        text: 'Contains only works metadata.',
        status: 'notPurchased',
      },
    ],
    archivedFiles: [
      { name: 'core-2026-09-metadata', format: 'JSONL.GZ', size: '482 GB', released: '24 Sep 2026' },
      { name: 'core-2026-09-fulltext', format: 'TAR.ZST', size: '694 GB', released: '24 Sep 2026' },
      { name: 'data-providers-2026-09', format: 'CSV.GZ', size: '24 GB', released: '24 Sep 2026' },
    ],
    // Placeholder signature: a real SAS token is a credential and must never be committed
    fastSync: {
      sasToken:
        'sv=2025-11-05&srt=co&sp=r&se=2027-04-29T19:34:17Z&st=2026-04-29T11:09:17Z&spr=https&sig=EXAMPLE_SIGNATURE',
    },
  }
}
