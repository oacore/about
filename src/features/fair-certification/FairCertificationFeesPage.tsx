'use client'

import { Layout, Section } from '@core/core-ui'
import { Breadcrumb } from 'antd'
import Link from 'next/link'

import type { FairCertificationFeePlan, FairCertificationFeesData } from './types'

import styles from './styles.module.css'

const PRICE_FORMAT = new Intl.NumberFormat('en-GB', {
  style: 'currency',
  currency: 'GBP',
  maximumFractionDigits: 0,
})

type FairCertificationFeesPageProps = {
  data: FairCertificationFeesData
}

const PlanPrice = ({ plan }: { plan: FairCertificationFeePlan }) => {
  if (plan.free) {
    return <span className={styles.price}>Free</span>
  }

  if (plan.price == null) {
    return null
  }

  return (
    <>
      <span className={styles.price}>
        {PRICE_FORMAT.format(plan.price)}
        {plan.note ? '*' : null}
      </span>
      {plan.original != null && plan.original !== plan.price ? (
        <s className={styles.original}>{PRICE_FORMAT.format(plan.original)}</s>
      ) : null}
    </>
  )
}

const FairCertificationFeesPage = ({ data }: FairCertificationFeesPageProps) => {
  // Keep prices on one line across groups when only some plans have a sub-heading
  const hasPlanTitles = data.groups.some((group) => group.plans.some((plan) => plan.title))

  return (
    <Layout>
      <Breadcrumb
        className={styles.breadcrumb}
        items={[
          { title: <Link href="/services/fair-certification">FAIR Certification</Link> },
          { title: data.breadcrumb ?? 'Fees' },
        ]}
        separator=">"
      />

      <Section className={styles.section} id="fees">
        <h1 className={styles.title}>{data.title}</h1>

        <div className={styles.groups}>
          {data.groups.map((group) => (
            <section
              className={styles.group}
              key={group.title}
              style={{ flexGrow: group.plans.length }}
            >
              <h2 className={styles.groupTitle}>{group.title}</h2>
              <div className={styles.plans}>
                {group.plans.map((plan, index) => (
                  <div className={styles.plan} key={plan.title ?? index}>
                    {hasPlanTitles ? (
                      <h3
                        aria-hidden={!plan.title}
                        className={plan.title ? styles.planTitle : styles.planTitlePlaceholder}
                      >
                        {plan.title ?? ' '}
                      </h3>
                    ) : null}
                    <div className={styles.prices}>
                      <PlanPrice plan={plan} />
                    </div>
                    {plan.note ? <p className={styles.note}>{plan.note}</p> : null}
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>
      </Section>
    </Layout>
  )
}

export default FairCertificationFeesPage
