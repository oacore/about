import classNames from 'classnames'
import type { ReactNode } from 'react'

import styles from './ServiceCard.module.css'

type ServiceCardMeta = {
  label: string
  value: string
}

type ServiceCardProps = {
  icon?: ReactNode
  title: string
  description: string
  badge?: ReactNode
  /** "Subscribed on" / "Active until" lines under the badge */
  meta?: ServiceCardMeta[]
  children?: ReactNode
  /** Bold title and larger description, as on My services */
  emphasis?: boolean
}

const ServiceCard = ({
  icon,
  title,
  description,
  badge,
  meta,
  children,
  emphasis = false,
}: ServiceCardProps) => (
  <section className={classNames(styles.card, { [styles.emphasis]: emphasis })}>
    <div className={styles.header}>
      <div className={styles.heading}>
        <h2 className={styles.title}>
          {icon ? (
            <span aria-hidden="true" className={styles.icon}>
              {icon}
            </span>
          ) : null}
          {title}
        </h2>
        <p className={styles.description}>{description}</p>
      </div>
      <div className={styles.status}>
        {badge}
        {meta?.map((item) => (
          <p className={styles.meta} key={item.label}>
            <strong>{item.label}</strong>: {item.value}
          </p>
        ))}
      </div>
    </div>
    {children ? <div className={styles.body}>{children}</div> : null}
  </section>
)

export default ServiceCard
