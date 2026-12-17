'use client'

import { DownloadOutlined } from '@ant-design/icons'
import { Button, Table, type TableColumnsType } from 'antd'
import { useState } from 'react'

import AccountShell from '../components/AccountShell/AccountShell'
import HowToDownloadModal from '../components/HowToDownloadModal/HowToDownloadModal'
import PageHeader from '../components/PageHeader/PageHeader'
import Panel from '../components/Panel/Panel'
import StatusBadge from '../components/StatusBadge/StatusBadge'
import type { Account, ArchivedFile, WorkspaceContent } from '../types'
import { fillTemplate } from '../utils'
import styles from './DatasetView.module.css'
import views from './views.module.css'

type DatasetViewProps = {
  account: Account
  content: WorkspaceContent
}

const DatasetView = ({ account, content }: DatasetViewProps) => {
  const { dataset, statuses } = content
  const [isHowToOpen, setIsHowToOpen] = useState(false)
  const { columns } = dataset.archived

  const handleOpenHowTo = () => {
    setIsHowToOpen(true)
  }

  const handleCloseHowTo = () => {
    setIsHowToOpen(false)
  }

  // UI only: upgrade flow is not wired yet
  const handleUpgrade = () => undefined

  const tableColumns: TableColumnsType<ArchivedFile> = [
    { title: columns.file, dataIndex: 'name', key: 'name' },
    { title: columns.format, dataIndex: 'format', key: 'format', width: 116 },
    { title: columns.size, dataIndex: 'size', key: 'size', width: 106 },
    { title: columns.released, dataIndex: 'released', key: 'released', width: 136 },
    {
      title: columns.access,
      key: 'access',
      width: 110,
      render: () => <span className={styles.available}>{statuses.available}</span>,
    },
    {
      key: 'download',
      width: 56,
      align: 'center',
      render: (_, file) => (
        <Button
          aria-label={fillTemplate(dataset.archived.downloadLabel, { file: file.name })}
          icon={<DownloadOutlined />}
          onClick={handleOpenHowTo}
          type="text"
        />
      ),
    },
  ]

  return (
    <AccountShell account={account} content={content}>
      <PageHeader
        action={<Button href={dataset.documentationHref}>{dataset.documentation}</Button>}
        description={dataset.description}
        title={dataset.title}
        variant="detail"
      />
      <div className={views.stack}>
        <Panel>
          <div className={styles.releases}>
            {account.datasets.map((release) => {
              const isAvailable = release.status === 'available'

              return (
                <article className={styles.release} key={release.id}>
                  <div className={styles.releaseHeader}>
                    <span className={styles.month}>{release.month}</span>
                    <StatusBadge
                      label={isAvailable ? statuses.available : statuses.notPurchased}
                      tone={isAvailable ? 'success' : 'danger'}
                    />
                  </div>
                  <h2 className={styles.releaseName}>{release.name}</h2>
                  <ul className={styles.sizes}>
                    {release.sizes.map((size) => (
                      <li key={size.label}>
                        <span className={styles.sizeValue}>{size.value}</span> - {size.label}
                      </li>
                    ))}
                  </ul>
                  <p className={styles.releaseText}>{release.text}</p>
                  <Button
                    className={styles.releaseAction}
                    onClick={isAvailable ? handleOpenHowTo : handleUpgrade}
                    type="primary"
                  >
                    {isAvailable ? dataset.download : dataset.upgrade}
                  </Button>
                </article>
              )
            })}
          </div>
        </Panel>
        <Panel>
          <div className={styles.archivedHeader}>
            <h2 className={styles.archivedTitle}>{dataset.archived.title}</h2>
            <Button type="text">{dataset.archived.viewAll}</Button>
          </div>
          <Table<ArchivedFile>
            bordered={false}
            className={styles.table}
            columns={tableColumns}
            dataSource={account.archivedFiles}
            pagination={false}
            rowKey="name"
            scroll={{ x: 720 }}
          />
        </Panel>
      </div>
      {isHowToOpen ? (
        <HowToDownloadModal content={dataset.howToDownload} onClose={handleCloseHowTo} />
      ) : null}
    </AccountShell>
  )
}

export default DatasetView
