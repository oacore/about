import { coreApiUrl } from '@config/api'

import type {
  FairCertificationLevel,
  FairCertifiedRepository,
} from '@features/fair-certification/types'

const FAIR_CERTIFICATION_URL = coreApiUrl('/fair-certification')

const REVALIDATE_SECONDS = 60 * 60

type FairCertificateResponse = {
  repositoryId?: number | null
  repositoryName?: string | null
  organisationName?: string | null
  countryCode?: string | null
  certificateId: string
  level: FairCertificationLevel
  issueDate: string
  validUntil: string
  status?: string | null
  certificateUrl?: string | null
  reportUrl?: string | null
}

type FairCertificatesResponse = {
  certificates?: FairCertificateResponse[]
}

const LEVELS = new Set<FairCertificationLevel>(['bronze', 'silver', 'gold'])

const normalizeCertificate = (certificate: FairCertificateResponse): FairCertifiedRepository => {
  const organisationName = certificate.organisationName?.trim() ?? ''
  const repositoryName = certificate.repositoryName?.trim() || organisationName

  return {
    certificateId: certificate.certificateId,
    repoId: certificate.repositoryId ?? undefined,
    organisationName: organisationName || repositoryName,
    repositoryName,
    country: certificate.countryCode?.toUpperCase() ?? '',
    level: certificate.level,
    issueDate: certificate.issueDate,
    validUntil: certificate.validUntil,
    status: certificate.status ?? undefined,
    // The API returns a path on its own host
    reportUrl: certificate.reportUrl ? coreApiUrl(certificate.reportUrl) : undefined,
  }
}

const isDisplayable = (certificate: FairCertificateResponse): boolean =>
  Boolean(certificate.certificateId) && LEVELS.has(certificate.level)

export const fetchFairCertificates = async (): Promise<FairCertifiedRepository[]> => {
  const response = await fetch(FAIR_CERTIFICATION_URL, {
    next: { revalidate: REVALIDATE_SECONDS },
  })

  if (!response.ok) {
    throw new Error(
      `Could not fetch FAIR certificates: ${response.status} ${response.statusText}`,
    )
  }

  const payload = (await response.json()) as FairCertificatesResponse
  return (payload.certificates ?? []).filter(isDisplayable).map(normalizeCertificate)
}

/** `undefined` when the API does not know the certificate */
export const fetchFairCertificate = async (
  certificateId: string,
): Promise<FairCertifiedRepository | undefined> => {
  const response = await fetch(
    `${FAIR_CERTIFICATION_URL}/${encodeURIComponent(certificateId)}`,
    { next: { revalidate: REVALIDATE_SECONDS } },
  )

  if (response.status === 404) {
    return undefined
  }

  if (!response.ok) {
    throw new Error(
      `Could not fetch FAIR certificate ${certificateId}: ${response.status} ${response.statusText}`,
    )
  }

  const certificate = (await response.json()) as FairCertificateResponse
  return isDisplayable(certificate) ? normalizeCertificate(certificate) : undefined
}
