'use client'

import { UnlockOutlined } from '@ant-design/icons'
import { Button } from 'antd'

import AccountShell from '../components/AccountShell/AccountShell'
import PageHeader from '../components/PageHeader/PageHeader'
import Panel from '../components/Panel/Panel'
import StatusBadge from '../components/StatusBadge/StatusBadge'
import type { Account, WorkspaceContent } from '../types'
import { fillTemplate } from '../utils'
import styles from './ApiView.module.css'
import views from './views.module.css'

type ApiViewProps = {
  account: Account
  content: WorkspaceContent
}

const ApiView = ({ account, content }: ApiViewProps) => {
  const { api, statuses, accountTypes } = content
  const planName = accountTypes[account.type]

  // UI only: key management and upgrades are not wired to the API yet
  const handleCreateKey = () => undefined
  const handleRotateKey = () => undefined
  const handleUpgrade = () => undefined

  return (
    <AccountShell account={account} content={content}>
      <PageHeader
        action={<Button href={api.documentationHref}>{api.documentation}</Button>}
        description={api.description}
        title={api.title}
        variant="detail"
      />
      <div className={views.stack}>
        {account.api.trialDaysLeft ? (
          <Panel tone="warning">
            <h2 className={views.panelTitleSmall}>
              {fillTemplate(api.trial.title, { days: account.api.trialDaysLeft, plan: planName })}
            </h2>
            <p className={views.panelTextMuted}>{api.trial.text}</p>
            <Button href={api.trial.href} type="primary">
              {api.trial.action}
            </Button>
          </Panel>
        ) : null}
        <Panel>
          <div className={styles.summary}>
            <div className={styles.summaryItem}>
              <p className={styles.summaryLabel}>{api.plan}</p>
              <p className={styles.summaryValue}>{planName}</p>
              <StatusBadge label={statuses.active} tone="success" />
            </div>
            <div className={styles.summaryItem}>
              <div>
                <p className={styles.summaryLabel}>{api.rateLimits}</p>
                <p className={styles.summaryValue}>{account.api.rateLimit}</p>
                <p className={styles.summaryLabel}>{api.rateUnit}</p>
              </div>
              <Button className={styles.summaryAction} onClick={handleUpgrade} type="primary">
                {api.upgrade}
              </Button>
            </div>
          </div>
        </Panel>
        <Panel>
          <div className={styles.keysHeader}>
            <div>
              <h2 className={styles.keysTitle}>{api.keys.title}</h2>
              <p className={views.panelTextMuted}>{api.keys.description}</p>
            </div>
            <Button onClick={handleCreateKey} type="text">
              {api.keys.create}
            </Button>
          </div>
          <ul className={styles.keys}>
            {account.api.keys.map((key) => (
              <li className={styles.key} key={key.id}>
                <UnlockOutlined aria-hidden="true" className={styles.keyIcon} />
                <span className={styles.keyLabel}>{key.label}</span>
                <span className={styles.keyValue}>
                  <span>{key.maskedKey}</span>
                  <span className={styles.keyMeta}>
                    {fillTemplate(api.keys.created, { date: key.createdOn })} ·{' '}
                    {fillTemplate(api.keys.lastUsed, { time: key.lastUsed })}
                  </span>
                </span>
                <Button
                  aria-label={`${api.keys.rotate} ${key.label}`}
                  className={styles.keyAction}
                  onClick={handleRotateKey}
                  type="text"
                >
                  {api.keys.rotate}
                </Button>
              </li>
            ))}
          </ul>
        </Panel>
        <Panel>
          <h2 className={views.panelTitleSmall}>{api.build.title}</h2>
          <p className={styles.buildText}>{api.build.text}</p>
          <Button href={api.documentationHref}>{api.build.action}</Button>
        </Panel>
      </div>
    </AccountShell>
  )
}

export default ApiView
