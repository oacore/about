import classNames from 'classnames'
import type { ReactNode } from 'react'

import Markdown from '@components/Markdown/Markdown'

import type { PlanOffer } from '../../types'
import styles from './PlanCard.module.css'

type PlanCardProps = {
  offer: PlanOffer
  /** The account already has this plan: green card with a solid name tag */
  isCurrent?: boolean
  caption?: string
  action: ReactNode
}

const PlanCard = ({ offer, isCurrent = false, caption, action }: PlanCardProps) => {
  const isHighlighted = offer.available || isCurrent

  return (
    <article
      className={classNames(styles.card, {
        [styles.current]: isCurrent,
        [styles.unavailable]: !isHighlighted,
      })}
    >
      <p className={styles.caption}>{caption ?? offer.caption}</p>
      <h3 className={styles.name}>{offer.name}</h3>
      {offer.value ? (
        <p className={styles.value}>
          <span className={styles.amount}>{offer.value}</span>
          <span className={styles.unit}>{offer.unit}</span>
        </p>
      ) : null}
      <Markdown className={styles.text}>{offer.text}</Markdown>
      {offer.sizes ? (
        <ul className={styles.sizes}>
          {offer.sizes.map((size) => (
            <li key={size.label}>
              <span className={styles.sizeValue}>{size.value}</span> - {size.label}
            </li>
          ))}
        </ul>
      ) : null}
      <div className={styles.action}>{action}</div>
    </article>
  )
}

export default PlanCard
