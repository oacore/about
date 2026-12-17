'use client'

import { Button } from 'antd'
import { useRouter } from 'next/navigation'

import AccountShell from '../components/AccountShell/AccountShell'
import PageHeader from '../components/PageHeader/PageHeader'
import Panel from '../components/Panel/Panel'
import ServiceCard from '../components/ServiceCard/ServiceCard'
import StatusBadge from '../components/StatusBadge/StatusBadge'
import { useAccountHref } from '../hooks/useAccountHref'
import { ACCOUNT_AREA_ROUTES } from '../routes'
import type { Account, ServiceId, WorkspaceContent } from '../types'
import { fillTemplate } from '../utils'
import styles from './views.module.css'

type MyServicesViewProps = {
  account: Account
  content: WorkspaceContent
}

const SERVICE_ROUTES: Record<ServiceId, string> = {
  api: ACCOUNT_AREA_ROUTES.api,
  dataset: ACCOUNT_AREA_ROUTES.dataset,
}

const MyServicesView = ({ account, content }: MyServicesViewProps) => {
  const router = useRouter()
  const withQuery = useAccountHref()
  const { myServices, statuses, accountTypes } = content
  const subscribedServices = (Object.keys(account.subscriptions) as ServiceId[]).filter(
    (serviceId) => account.subscriptions[serviceId],
  )
  const hasServices = subscribedServices.length > 0

  const handleNavigate = (href: string) => () => {
    router.push(withQuery(href))
  }

  // "Personal plan · Subscribed 03 Dec 2026 · Expires 03 Dec 2027"
  const getServiceMeta = (serviceId: ServiceId): string => {
    const subscription = account.subscriptions[serviceId]

    if (!subscription) {
      return ''
    }

    const plan =
      serviceId === 'api'
        ? fillTemplate(myServices.planLabel, { plan: accountTypes[account.type] })
        : myServices.freeAccess

    return [
      plan,
      fillTemplate(myServices.subscribed, { date: subscription.subscribedOn }),
      serviceId === 'api' && subscription.activeUntil
        ? fillTemplate(myServices.expires, { date: subscription.activeUntil })
        : '',
    ]
      .filter(Boolean)
      .join(' · ')
  }

  return (
    <AccountShell account={account} content={content}>
      <PageHeader
        description={hasServices ? myServices.linkedDescription : myServices.description}
        title={myServices.title}
      />
      {hasServices ? (
        <div className={styles.stack}>
          <Panel tone="success">
            <p>{myServices.linkedNotice.title}</p>
            <p>{fillTemplate(myServices.linkedNotice.text, { email: account.email })}</p>
          </Panel>
          {subscribedServices.map((serviceId) => {
            const service = myServices.services[serviceId]

            return (
              <ServiceCard
                badge={<StatusBadge label={statuses.active} tone="success" withDot={false} />}
                description={service.description}
                emphasis
                key={serviceId}
                title={service.title}
              >
                <p className={styles.panelTextMuted}>{getServiceMeta(serviceId)}</p>
                <Button onClick={handleNavigate(SERVICE_ROUTES[serviceId])} type="primary">
                  {service.action}
                </Button>
              </ServiceCard>
            )
          })}
          <Button
            className={styles.linkButton}
            onClick={handleNavigate(ACCOUNT_AREA_ROUTES.subscribe)}
            type="text"
          >
            {myServices.subscribeAnother}
          </Button>
        </div>
      ) : (
        <div className={styles.stack}>
          <Panel>
            <div className={styles.empty}>
              <h2 className={styles.panelTitle}>{myServices.empty.title}</h2>
              <p className={styles.panelText}>{myServices.empty.text}</p>
              <Button onClick={handleNavigate(ACCOUNT_AREA_ROUTES.subscribe)} type="primary">
                {myServices.empty.action}
              </Button>
            </div>
          </Panel>
          <Panel>
            <h2 className={styles.panelTitleSmall}>{myServices.alreadyUsing.title}</h2>
            <p className={styles.panelTextMuted}>
              {fillTemplate(myServices.alreadyUsing.text, { email: account.email })}
            </p>
            <Button href={myServices.alreadyUsing.href}>{myServices.alreadyUsing.action}</Button>
          </Panel>
        </div>
      )}
    </AccountShell>
  )
}

export default MyServicesView
