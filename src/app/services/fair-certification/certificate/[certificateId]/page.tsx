import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { SITE_BASE_URL } from 'content'

import { FairCertificatePage } from '@features/fair-certification'
import {
  LEVEL_LABELS,
  certificatePath,
  getCertifiedRepositories,
  getCertifiedRepository,
} from '@features/fair-certification/certifiedRepositories'

type FairCertificateRouteProps = {
  params: Promise<{ certificateId: string }>
}

// TODO: once the certified repositories API exists, fetch here instead of the placeholder list
export const generateStaticParams = () =>
  getCertifiedRepositories().map(({ certificateId }) => ({ certificateId }))

export const generateMetadata = async ({ params }: FairCertificateRouteProps): Promise<Metadata> => {
  const { certificateId } = await params
  const repository = getCertifiedRepository(decodeURIComponent(certificateId))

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
  const repository = getCertifiedRepository(decodeURIComponent(certificateId))

  if (!repository) {
    notFound()
  }

  const certificateUrl = `${SITE_BASE_URL.replace(/\/$/, '')}${certificatePath(repository.certificateId)}`

  return <FairCertificatePage certificateUrl={certificateUrl} repository={repository} />
}

export default FairCertificateRoutePage
