import classNames from 'classnames'
import type { ReactNode } from 'react'

import styles from './Panel.module.css'

type PanelProps = {
  children: ReactNode
  className?: string
  /** Trial / warning banner background */
  tone?: 'default' | 'warning' | 'success'
}

// White bordered box used for every card on the account pages
const Panel = ({ children, className, tone = 'default' }: PanelProps) => (
  <section className={classNames(styles.panel, styles[tone], className)}>{children}</section>
)

export default Panel
