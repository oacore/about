import type { ServiceId } from './types'

// URLs of the signed-in CORE Account area
export const ACCOUNT_AREA_ROUTES = {
  root: '/account',
  myServices: '/account',
  api: '/account/api',
  dataset: '/account/dataset',
  fastSync: '/account/fastsync',
  subscribe: '/account/subscribe',
  settings: '/account/settings',
} as const

export const SERVICE_ROUTES: Record<ServiceId, string> = {
  api: ACCOUNT_AREA_ROUTES.api,
  dataset: ACCOUNT_AREA_ROUTES.dataset,
  fastSync: ACCOUNT_AREA_ROUTES.fastSync,
}
