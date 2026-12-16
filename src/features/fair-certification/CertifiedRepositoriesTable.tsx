'use client'

import { Section } from '@core/core-ui'
import { Button, Input, Table } from 'antd'
import type { ColumnsType } from 'antd/es/table'
import Image from 'next/image'
import Link from 'next/link'
import { type ChangeEvent, useMemo, useState } from 'react'

import { MemberLogo } from '@features/membership/MembershipTable'

import { LEVEL_LABELS, certificatePath, formatCertificateDate } from './certifiedRepositories'
import type {
  FairCertificationLevel,
  FairCertifiedRepositoriesSection,
  FairCertifiedRepository,
} from './types'
import bronzeBadge from './assets/badge-bronze.svg'
import goldBadge from './assets/badge-gold.svg'
import silverBadge from './assets/badge-silver.svg'

import styles from './styles.module.css'

const INITIAL_DISPLAY_COUNT = 20
const SHOW_MORE_INCREMENT = 10
// Below this width the table scrolls; above it the organisation names wrap to fit
const MIN_TABLE_WIDTH = 1000
const LEVEL_BADGES: Record<FairCertificationLevel, typeof goldBadge> = {
  bronze: bronzeBadge,
  silver: silverBadge,
  gold: goldBadge,
}

const matchesQuery = (repository: FairCertifiedRepository, query: string): boolean =>
  [repository.organisationName, repository.repositoryName, repository.certificateId].some(
    (value) => value.toLowerCase().includes(query),
  )

const columns: ColumnsType<FairCertifiedRepository> = [
  {
    title: 'Organisation name',
    key: 'organisation',
    onCell: () => ({ className: styles.organisationCell }),
    render: (_, repository) => (
      <div className={styles.organisation}>
        <MemberLogo repoId={repository.repoId} />
        <span className={styles.organisationName}>{repository.organisationName}</span>
      </div>
    ),
  },
  { title: 'Certificate ID', dataIndex: 'certificateId', key: 'certificateId' },
  { title: 'Country', dataIndex: 'country', key: 'country' },
  {
    title: 'Type',
    key: 'level',
    render: (_, repository) => (
      <span className={styles.level}>
        <strong>{LEVEL_LABELS[repository.level]}</strong>
        <Image
          alt=""
          aria-hidden
          className={styles.levelBadge}
          height={40}
          src={LEVEL_BADGES[repository.level]}
          width={40}
        />
      </span>
    ),
  },
  {
    title: 'Date of issue',
    key: 'issueDate',
    render: (_, repository) => formatCertificateDate(repository.issueDate),
  },
  {
    title: 'Valid until',
    key: 'validUntil',
    render: (_, repository) => formatCertificateDate(repository.validUntil),
  },
  {
    title: 'Certificate',
    key: 'certificate',
    render: (_, repository) => (
      <Link className={styles.tableLink} href={certificatePath(repository.certificateId)}>
        Certificate
      </Link>
    ),
  },
  {
    title: 'Report',
    key: 'report',
    render: (_, repository) =>
      repository.reportUrl ? (
        <a
          className={styles.tableLink}
          href={repository.reportUrl}
          rel="noopener noreferrer"
          target="_blank"
        >
          Report
        </a>
      ) : (
        '—'
      ),
  },
]

type CertifiedRepositoriesTableProps = FairCertifiedRepositoriesSection & {
  repositories: FairCertifiedRepository[]
}

const CertifiedRepositoriesTable = ({
  title,
  searchPlaceholder = 'Find organisation',
  repositories,
}: CertifiedRepositoriesTableProps) => {
  const [query, setQuery] = useState('')
  const [displayed, setDisplayed] = useState(INITIAL_DISPLAY_COUNT)

  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase()
    return normalized
      ? repositories.filter((repository) => matchesQuery(repository, normalized))
      : repositories
  }, [query, repositories])

  const visible = filtered.slice(0, displayed)

  const handleSearch = (event: ChangeEvent<HTMLInputElement>) => {
    setQuery(event.target.value)
    setDisplayed(INITIAL_DISPLAY_COUNT)
  }

  return (
    <Section className={styles.repositories} id="repositories">
      <h3 className={styles.repositoriesTitle}>
        {title} ({repositories.length})
      </h3>
      <Input
        aria-label={searchPlaceholder}
        className={styles.search}
        id="fair-repositories-search"
        onChange={handleSearch}
        placeholder={searchPlaceholder}
        type="search"
        value={query}
      />
      <Table<FairCertifiedRepository>
        className={styles.repositoriesTable}
        columns={columns}
        dataSource={visible}
        locale={{ emptyText: 'No results. Please update your query' }}
        pagination={false}
        rowKey="certificateId"
        scroll={{ x: MIN_TABLE_WIDTH }}
      />
      {filtered.length > 0 ? (
        <div className={styles.paginationRow}>
          <span>
            1 - {visible.length} of {filtered.length}
          </span>
          <Button
            disabled={visible.length >= filtered.length}
            onClick={() => setDisplayed((count) => count + SHOW_MORE_INCREMENT)}
          >
            Show more
          </Button>
        </div>
      ) : null}
    </Section>
  )
}

export default CertifiedRepositoriesTable
