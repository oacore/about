import type { FairCertificationLevel, FairCertifiedRepository } from './types'

/*
 * TODO: replace with the certified repositories API once it exists.
 * Placeholder data only: fictitious organisations so nothing here can be mistaken
 * for a real certification.
 */
const ORGANISATIONS: Array<[organisation: string, repository: string, country: string]> = [
  ['Northbridge University', 'Northbridge Research Online', 'UK'],
  ['Eastvale University', 'Eastvale Open Repository', 'UK'],
  ['University of Calder', 'Calder ePrints', 'UK'],
  ['Westmoor Institute of Technology', 'Westmoor Digital Commons', 'IE'],
  ['Hollowbrook University', 'Hollowbrook Scholarship', 'UK'],
  ['Riverside College of Science', 'Riverside Open Access', 'US'],
  ['Lakeshore University', 'Lakeshore Knowledge Base', 'CA'],
  ['Ashford Research Institute', 'Ashford Research Archive', 'UK'],
  ['University of Merrow', 'Merrow Research Portal', 'AU'],
  ['Kingsfield University', 'Kingsfield Open Research', 'UK'],
  ['Aldmere Technical University', 'Aldmere Repository', 'DE'],
  ['Fenwick University', 'Fenwick ScholarWorks', 'US'],
  ['Brightwater University', 'Brightwater Research Repository', 'NZ'],
  ['University of Thornvale', 'Thornvale Digital Repository', 'NL'],
  ['Silverleaf Institute', 'Silverleaf Open Archive', 'UK'],
  ['Greystone University', 'Greystone ePublications', 'UK'],
  ['Oakhurst University', 'Oakhurst Research Online', 'IE'],
  ['Highmoor College', 'Highmoor Repository', 'UK'],
  ['University of Elmsworth', 'Elmsworth Scholarly Commons', 'US'],
  ['Redcliffe University', 'Redcliffe Open Research', 'UK'],
  ['Marlow Institute of Arts', 'Marlow Arts Repository', 'UK'],
  ['Pinecrest University', 'Pinecrest Digital Archive', 'CA'],
  ['Stonebridge University', 'Stonebridge Research Repository', 'UK'],
  ['University of Wrenford', 'Wrenford ePrints', 'ZA'],
  ['Harrowgate University', 'Harrowgate Open Access', 'UK'],
  ['Coldwater Polytechnic', 'Coldwater Knowledge Commons', 'FI'],
]

const LEVELS: FairCertificationLevel[] = ['gold', 'silver', 'bronze']

const pad = (value: number): string => String(value).padStart(2, '0')

const toCertificateId = (index: number): string =>
  `FAIR-2026-${(0x2613a65557ff + index * 0x1f3d9).toString(16).toUpperCase().padStart(12, '0')}`

const CERTIFIED_REPOSITORIES: FairCertifiedRepository[] = ORGANISATIONS.map(
  ([organisationName, repositoryName, country], index) => {
    const month = (index % 12) + 1
    const day = ((index * 7) % 27) + 1

    return {
      certificateId: toCertificateId(index),
      // No repoId: a real data provider's logo next to a made-up name would be misleading
      organisationName,
      repositoryName,
      country,
      level: LEVELS[index % LEVELS.length],
      issueDate: `2025-${pad(month)}-${pad(day)}`,
      validUntil: `2026-${pad(month)}-${pad(day)}`,
      // TODO: real assessment report URL from the API
      reportUrl: '/documentation/fair-repository-certification',
    }
  },
)

export const getCertifiedRepositories = (): FairCertifiedRepository[] => CERTIFIED_REPOSITORIES

export const getCertifiedRepository = (
  certificateId: string,
): FairCertifiedRepository | undefined =>
  CERTIFIED_REPOSITORIES.find((repository) => repository.certificateId === certificateId)

export const certificatePath = (certificateId: string): string =>
  `/services/fair-certification/certificate/${encodeURIComponent(certificateId)}`

/** `2025-04-13` → `13/04/2025` */
export const formatCertificateDate = (isoDate: string): string => {
  const [year, month, day] = isoDate.split('-')
  return `${day}/${month}/${year}`
}

export const LEVEL_LABELS: Record<FairCertificationLevel, string> = {
  bronze: 'Bronze',
  silver: 'Silver',
  gold: 'Gold',
}
