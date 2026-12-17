'use client'

import { DatabaseOutlined, SettingOutlined, SyncOutlined } from '@ant-design/icons'
import { Button } from 'antd'
import { useRouter } from 'next/navigation'
import { useState, type ReactNode } from 'react'

import Markdown from '@components/Markdown/Markdown'

import AccountShell from '../components/AccountShell/AccountShell'
import PageHeader from '../components/PageHeader/PageHeader'
import PlanCard from '../components/PlanCard/PlanCard'
import ServiceCard from '../components/ServiceCard/ServiceCard'
import StatusBadge from '../components/StatusBadge/StatusBadge'
import SubscribeModal from '../components/SubscribeModal/SubscribeModal'
import { useAccountHref } from '../hooks/useAccountHref'
import { ACCOUNT_AREA_ROUTES } from '../routes'
import type { Account, PlanOffer, ServiceId, WorkspaceContent } from '../types'
import styles from './views.module.css'

type SubscribeViewProps = {
  account: Account
  content: WorkspaceContent
}

type ExpandableSection = ServiceId | 'fastSync'

// TODO: swap for the exact design SVGs once provided
const SERVICE_ICONS: Record<ExpandableSection, ReactNode> = {
  api: <SettingOutlined />,
  dataset: <DatabaseOutlined />,
  fastSync: <SyncOutlined />,
}

const SERVICE_ROUTES: Record<ServiceId, string> = {
  api: ACCOUNT_AREA_ROUTES.api,
  dataset: ACCOUNT_AREA_ROUTES.dataset,
}

const SubscribeView = ({ account, content }: SubscribeViewProps) => {
  const router = useRouter()
  const withQuery = useAccountHref()
  const { subscribe, statuses } = content
  const offers = subscribe.offers[account.type]
  const [expanded, setExpanded] = useState<Record<ExpandableSection, boolean>>({
    api: false,
    dataset: false,
    fastSync: false,
  })
  const [modalService, setModalService] = useState<ServiceId | null>(null)

  const handleToggle = (section: ExpandableSection) => () => {
    setExpanded((current) => ({ ...current, [section]: !current[section] }))
  }

  const handleOpenModal = (serviceId: ServiceId) => () => {
    setModalService(serviceId)
  }

  const handleCloseModal = () => {
    setModalService(null)
  }

  const handleNavigate = (href: string) => () => {
    router.push(withQuery(href))
  }

  const isCurrentPlan = (serviceId: ServiceId, offer: PlanOffer): boolean => {
    if (serviceId === 'api') {
      return account.subscriptions.api?.planId === offer.id
    }

    return Boolean(account.subscriptions.dataset) && account.datasetPlans.includes(offer.id)
  }

  // UI only: register / upgrade flows are not wired yet
  const renderPlanAction = (serviceId: ServiceId, offer: PlanOffer, isCurrent: boolean) => {
    if (isCurrent) {
      return (
        <Button onClick={handleNavigate(SERVICE_ROUTES[serviceId])} type="text">
          {subscribe.actions.viewDetails}
        </Button>
      )
    }

    if (offer.action.type === 'subscribe') {
      return (
        <Button onClick={handleOpenModal(serviceId)} type="primary">
          {offer.action.label}
        </Button>
      )
    }

    return (
      <Button type={offer.action.type === 'upgrade' ? 'primary' : 'default'}>
        {offer.action.label}
      </Button>
    )
  }

  const renderServiceSection = (serviceId: ServiceId) => {
    const subscription = account.subscriptions[serviceId]
    const isSubscribed = Boolean(subscription)
    const isExpanded = isSubscribed || expanded[serviceId]
    const service = subscribe.services[serviceId]

    return (
      <ServiceCard
        badge={
          <StatusBadge
            label={isSubscribed ? statuses.active : statuses.notSubscribed}
            tone={isSubscribed ? 'success' : 'neutral'}
          />
        }
        description={service.description}
        icon={SERVICE_ICONS[serviceId]}
        meta={
          subscription
            ? [
                { label: subscribe.subscribedOn, value: subscription.subscribedOn },
                { label: subscribe.activeUntil, value: subscription.activeUntil ?? '' },
              ]
            : undefined
        }
        title={service.title}
      >
        {isExpanded ? (
          <div className={styles.stack}>
            <div className={styles.planGrid}>
              {offers[serviceId].map((offer) => {
                const isCurrent = isCurrentPlan(serviceId, offer)

                return (
                  <PlanCard
                    action={renderPlanAction(serviceId, offer, isCurrent)}
                    caption={isCurrent && serviceId === 'api' ? subscribe.currentPlan : undefined}
                    isCurrent={isCurrent}
                    key={offer.id}
                    offer={offer}
                  />
                )
              })}
            </div>
            {isSubscribed ? null : (
              <Button
                aria-expanded
                className={styles.linkButton}
                onClick={handleToggle(serviceId)}
                type="text"
              >
                {subscribe.actions.hideDetails}
              </Button>
            )}
          </div>
        ) : (
          <Button aria-expanded={false} onClick={handleToggle(serviceId)} type="primary">
            {subscribe.actions.subscribe}
          </Button>
        )}
      </ServiceCard>
    )
  }

  const renderFastSyncActions = () => {
    const hasSubscribe = offers.fastSyncActions.includes('subscribe')

    return (
      <div className={styles.actions}>
        {hasSubscribe ? <Button type="primary">{subscribe.actions.subscribe}</Button> : null}
        {offers.fastSyncActions.includes('viewDetails') ? (
          <Button
            aria-expanded={false}
            onClick={handleToggle('fastSync')}
            type={hasSubscribe ? 'text' : 'primary'}
          >
            {subscribe.actions.viewDetails}
          </Button>
        ) : null}
      </div>
    )
  }

  return (
    <AccountShell account={account} content={content}>
      <PageHeader description={subscribe.description} title={subscribe.title} />
      <div className={styles.stack}>
        {renderServiceSection('api')}
        {renderServiceSection('dataset')}
        <PageHeader
          description={subscribe.enterprise.description}
          title={subscribe.enterprise.title}
          variant="section"
        />
        <ServiceCard
          badge={<StatusBadge label={statuses.notSubscribed} />}
          description={subscribe.services.fastSync.description}
          icon={SERVICE_ICONS.fastSync}
          title={subscribe.services.fastSync.title}
        >
          {expanded.fastSync ? (
            <div className={styles.stack}>
              <Markdown className={styles.details}>{subscribe.services.fastSync.details}</Markdown>
              <Button
                aria-expanded
                className={styles.linkButton}
                onClick={handleToggle('fastSync')}
                type="text"
              >
                {subscribe.actions.hideDetails}
              </Button>
            </div>
          ) : (
            renderFastSyncActions()
          )}
        </ServiceCard>
      </div>
      {modalService ? (
        <SubscribeModal
          content={subscribe.modals[account.type][modalService]}
          fields={subscribe.modalFields}
          onCancel={handleCloseModal}
        />
      ) : null}
    </AccountShell>
  )
}

export default SubscribeView
