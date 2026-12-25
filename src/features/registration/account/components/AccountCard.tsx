import type { ReactNode } from 'react'

import styles from '../styles.module.css'

type AccountCardProps = {
  kicker: string
  title: string
  description?: ReactNode
  children: ReactNode
}

const AccountCard = ({ kicker, title, description, children }: AccountCardProps) => (
  <section className={styles.card}>
    <p className={styles.kicker}>{kicker}</p>
    <h1 className={styles.title}>{title}</h1>
    {description ? <p className={styles.description}>{description}</p> : null}
    {children}
  </section>
)

export default AccountCard
