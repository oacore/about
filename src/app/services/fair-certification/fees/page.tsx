import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { FairCertificationFeesPage } from '@features/fair-certification'

import { loadFairCertificationFeesPage } from './loadFairCertificationFeesPage'

export const generateMetadata = async (): Promise<Metadata> => {
  const data = await loadFairCertificationFeesPage()

  return {
    title: data?.title ?? 'FAIR Certification fees',
  }
}

const FairCertificationFeesRoutePage = async () => {
  const data = await loadFairCertificationFeesPage()

  if (!data) {
    notFound()
  }

  return <FairCertificationFeesPage data={data} />
}

export default FairCertificationFeesRoutePage
