export type FairCertificationFeePlan = {
  title?: string
  price?: number
  original?: number
  note?: string
  free?: boolean
}

export type FairCertificationFeeGroup = {
  title: string
  plans: FairCertificationFeePlan[]
}

export type FairCertificationFeesData = {
  title: string
  breadcrumb?: string
  groups: FairCertificationFeeGroup[]
}

export type FairCertificationLevel = 'bronze' | 'silver' | 'gold'

export type FairCertifiedRepository = {
  certificateId: string
  repoId?: number
  organisationName: string
  repositoryName: string
  country: string
  level: FairCertificationLevel
  /** ISO dates (YYYY-MM-DD) */
  issueDate: string
  validUntil: string
  status?: string
  reportUrl?: string
}

export type FairCertifiedRepositoriesSection = {
  title: string
  searchPlaceholder?: string
}
