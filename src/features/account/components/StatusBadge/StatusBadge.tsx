import classNames from 'classnames'

import styles from './StatusBadge.module.css'

export type StatusBadgeTone = 'neutral' | 'success' | 'danger'

type StatusBadgeProps = {
  label: string
  tone?: StatusBadgeTone
  /** Leading dot, as on the Subscribe and Dataset pages */
  withDot?: boolean
}

const StatusBadge = ({ label, tone = 'neutral', withDot = true }: StatusBadgeProps) => (
  <span className={classNames(styles.badge, styles[tone], { [styles.withDot]: withDot })}>
    {label}
  </span>
)

export default StatusBadge
