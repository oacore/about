import classNames from 'classnames'
import type { ReactNode } from 'react'

import styles from './PageHeader.module.css'

type PageHeaderProps = {
  title: string
  description: string
  action?: ReactNode
  /** "section": smaller h2 (e.g. "Recommended for enterprise"); "detail": regular-weight h1 (service pages) */
  variant?: 'page' | 'section' | 'detail'
}

const PageHeader = ({ title, description, action, variant = 'page' }: PageHeaderProps) => {
  const Heading = variant === 'section' ? 'h2' : 'h1'

  return (
    <header className={classNames(styles.header, {
        [styles.section]: variant === 'section',
        [styles.detail]: variant === 'detail',
      })}>
      <div className={styles.text}>
        <Heading className={styles.title}>{title}</Heading>
        <p className={styles.description}>{description}</p>
      </div>
      {action ? <div className={styles.action}>{action}</div> : null}
    </header>
  )
}

export default PageHeader
