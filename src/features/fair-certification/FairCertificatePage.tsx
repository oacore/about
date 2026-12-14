'use client'

import { Layout, Section } from '@core/core-ui'
import { Breadcrumb } from 'antd'
import Image from 'next/image'
import Link from 'next/link'
import { useSyncExternalStore } from 'react'

import { toContentAssetUrl } from '@/lib/content/assets'

import { LEVEL_LABELS, formatCertificateDate, isCertificateExpired } from './certifiedRepositories'
import type { FairCertificationLevel, FairCertifiedRepository } from './types'
import bronzeSeal from './assets/seal-bronze.svg'
import goldSeal from './assets/seal-gold.svg'
import silverSeal from './assets/seal-silver.svg'

import styles from './certificate.module.css'

const CORE_LOGO = toContentAssetUrl('/images/core-logo.png')

const LEVEL_SEALS: Record<FairCertificationLevel, typeof goldSeal> = {
  bronze: bronzeSeal,
  silver: silverSeal,
  gold: goldSeal,
}

type FairCertificatePageProps = {
  repository: FairCertifiedRepository
  /** Absolute URL of this certificate, printed in the footer */
  certificateUrl: string
}

const subscribeToNothing = () => () => {}

const useIsExpired = (repository: FairCertifiedRepository): boolean =>
  useSyncExternalStore(
    subscribeToNothing,
    () => isCertificateExpired(repository),
    () => repository.status === 'expired',
  )

const Corner = ({ position }: { position: 'topLeft' | 'topRight' | 'bottomLeft' | 'bottomRight' }) => (
  <span aria-hidden className={`${styles.corner} ${styles[position]}`}>
    <span className={styles.cornerInner} />
  </span>
)

const FairCertificatePage = ({ repository, certificateUrl }: FairCertificatePageProps) => {
  const level = LEVEL_LABELS[repository.level]
  const expired = useIsExpired(repository)

  return (
    <Layout>
      <Breadcrumb
        className={styles.breadcrumb}
        items={[
          {
            title: (
              <Link href="/services/fair-certification#repositories">
                FAIR certified repositories
              </Link>
            ),
          },
          { title: `Certificate ID: ${repository.certificateId}` },
        ]}
        separator=">"
      />

      <Section className={styles.section} id="certificate">
        <article
          aria-label={`CORE FAIR Certificate (${level}) for ${repository.repositoryName}${expired ? ', expired' : ''}`}
          className={styles.paper}
        >
          <div className={styles.frame}>
            <Corner position="topLeft" />
            <Corner position="topRight" />
            <Corner position="bottomLeft" />
            <Corner position="bottomRight" />
            <span aria-hidden className={`${styles.edge} ${styles.edgeTop}`} />
            <span aria-hidden className={`${styles.edge} ${styles.edgeBottom}`} />
            <span aria-hidden className={`${styles.side} ${styles.sideLeft}`} />
            <span aria-hidden className={`${styles.side} ${styles.sideRight}`} />
            {expired ? <span className={styles.expired}>Expired</span> : null}

            <header className={styles.heading}>
              <h1 className={styles.title}>Certificate</h1>
              <p className={styles.level}>{level}</p>
              <p className={styles.presented}>Proudly presented to :</p>
              <h2 className={styles.repository}>{repository.repositoryName}</h2>
            </header>

            <p className={styles.statement}>
              In recognition of the repository&apos;s demonstrated commitment to best-practice data
              stewardship, validated by its compliance with the CORE FAIR Certification requirements
              at the {level} maturity level. This certification signifies that the records managed
              herein meet the globally recognized standards for Findability, Accessibility,
              Interoperability, and Reusability (FAIR), assuring long-term utility and transparency
              for the Open Access community.
            </p>

            <footer className={styles.details}>
              <div className={styles.detailStart}>
                <p className={styles.detailValue}>{repository.certificateId}</p>
                <p className={styles.detailLabel}>Certificate ID</p>
                {/* eslint-disable-next-line @next/next/no-img-element -- remote content asset */}
                <img alt="CORE" className={styles.coreLogo} src={CORE_LOGO} />
              </div>

              <Image
                alt={`${level} FAIR certification seal`}
                className={`${styles.seal} ${styles[`seal-${repository.level}`]}`}
                priority
                src={LEVEL_SEALS[repository.level]}
              />

              <div className={styles.detailEnd}>
                <p className={styles.detailValue}>Issue Date:</p>
                <p className={styles.detailLabel}>{formatCertificateDate(repository.issueDate)}</p>
                <p className={styles.validUntil}>
                  Valid until: {formatCertificateDate(repository.validUntil)}
                </p>
              </div>
            </footer>

            <p className={styles.moreInfo}>For more information visit {certificateUrl}</p>
          </div>
        </article>
      </Section>
    </Layout>
  )
}

export default FairCertificatePage
