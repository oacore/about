import type { FairCertificationLevel, FairCertifiedRepository } from './types'

export const certificatePath = (certificateId: string): string =>
  `/services/fair-certification/certificate/${encodeURIComponent(certificateId)}`

export const formatCertificateDate = (isoDate: string): string =>
  isoDate.slice(0, 10).split('-').reverse().join('/')

export const isCertificateExpired = (
  { status, validUntil }: Pick<FairCertifiedRepository, 'status' | 'validUntil'>,
  now: Date = new Date(),
): boolean => {
  if (status === 'expired') return true

  const [year, month, day] = validUntil.slice(0, 10).split('-').map(Number)

  const lastValidDay = day ? new Date(year, month - 1, day) : new Date(year, month, 0)
  const expiresAt = new Date(lastValidDay.getFullYear(), lastValidDay.getMonth(), lastValidDay.getDate() + 1)
  return now >= expiresAt
}

export const LEVEL_LABELS: Record<FairCertificationLevel, string> = {
  bronze: 'Bronze',
  silver: 'Silver',
  gold: 'Gold',
}
