'use client'

import AccountShell from '../components/AccountShell/AccountShell'
import DocSection from '../components/DocSection/DocSection'
import PageHeader from '../components/PageHeader/PageHeader'
import Panel from '../components/Panel/Panel'
import StatusBadge from '../components/StatusBadge/StatusBadge'
import type { Account, FastSyncContent, WorkspaceContent } from '../types'
import styles from './FastSyncView.module.css'

type FastSyncViewProps = {
  account: Account
  content: WorkspaceContent
  fastSync: FastSyncContent
}

const formatNumber = (index: number): string => String(index + 1).padStart(2, '0')

const FastSyncView = ({ account, content, fastSync }: FastSyncViewProps) => {
  const { documentation } = fastSync

  return (
    <AccountShell account={account} content={content}>
      <PageHeader description={fastSync.description} title={fastSync.title} variant="detail" />
      <Panel>
        <div className={styles.token}>
          <StatusBadge label={content.statuses.active} tone="success" />
          <h2 className={styles.tokenTitle}>{fastSync.sasToken}</h2>
          <p className={styles.tokenValue}>{account.fastSync.sasToken}</p>
        </div>
      </Panel>
      <h2 className={styles.docsTitle}>{documentation.title}</h2>
      <div className={styles.docs}>
        <nav aria-labelledby="on-this-page" className={styles.toc}>
          <Panel>
            <h3 className={styles.tocTitle} id="on-this-page">
              {documentation.onThisPage}
            </h3>
            <ol className={styles.tocList}>
              {documentation.sections.map((section, index) => (
                <li key={section.id}>
                  <a className={styles.tocLink} href={`#${section.id}`}>
                    <span className={styles.tocNumber}>{formatNumber(index)}</span>
                    {section.title}
                  </a>
                </li>
              ))}
            </ol>
          </Panel>
        </nav>
        <div className={styles.sections}>
          {documentation.sections.map((section, index) => (
            <DocSection key={section.id} number={formatNumber(index)} section={section} />
          ))}
        </div>
      </div>
    </AccountShell>
  )
}

export default FastSyncView
