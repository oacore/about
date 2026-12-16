import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { cache } from 'react'

import { SITE_BASE_URL } from 'content'

import { FairCertificatePage } from '@features/fair-certification'
import { LEVEL_LABELS, certificatePath } from '@features/fair-certification/certifiedRepositories'
import { fetchFairCertificate, fetchFairCertificates } from '@services/fairCertification'

type FairCertificateRouteProps = {
  params: Promise<{ certificateId: string }>
}

// Certificates issued after the build are rendered on first visit, then cached
export const dynamicParams = true
export const revalidate = 3600

export const generateStaticParams = async () => {
  const certificates = await fetchFairCertificates().catch(() => [])
  return certificates.map(({ certificateId }) => ({ certificateId }))
}

// Shared by generateMetadata and the page within one request
const loadCertificate = cache(async (certificateId: string) =>
  fetchFairCertificate(decodeURIComponent(certificateId)),
)

export const generateMetadata = async ({ params }: FairCertificateRouteProps): Promise<Metadata> => {
  const { certificateId } = await params
  const repository = await loadCertificate(certificateId)

  if (!repository) {
    return {}
  }

  return {
    title: `FAIR Certificate ${repository.certificateId} - ${repository.repositoryName}`,
    description: `CORE FAIR Certification (${LEVEL_LABELS[repository.level]}) for ${repository.repositoryName}`,
  }
}

const FairCertificateRoutePage = async ({ params }: FairCertificateRouteProps) => {
  const { certificateId } = await params
  const repository = await loadCertificate(certificateId)

  if (!repository) {
    notFound()
  }

  const certificateUrl = `${SITE_BASE_URL.replace(/\/$/, '')}${certificatePath(repository.certificateId)}`

  return <FairCertificatePage certificateUrl={certificateUrl} repository={repository} />
}

export default FairCertificateRoutePage
