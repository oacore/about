'use client'

import { Layout, SectionNavLinks } from '@core/core-ui'
import classNames from 'classnames'
import Header from '@components/Header/Header'
import Markdown from '@components/Markdown/Markdown'
import type { ResearchOutputsPageData } from '@features/research-outputs/types'

import ResearchOutputsSection from './ResearchOutputsSection'

import styles from './styles.module.css'

type ResearchOutputsPageProps = {
  data: ResearchOutputsPageData
}

const ResearchOutputsPage = ({ data }: ResearchOutputsPageProps) => {
  const header = data.header?.header
  const sections = data.sections?.sections ?? []

  const navLinks = header?.links ? (
    <SectionNavLinks
      ariaLabel="Research outputs page sections"
      links={header.links.content ?? []}
    />
  ) : undefined

  return (
    <Layout>
      {header ? (
        <Header
          className={classNames(styles.header, styles.headerStyleWrapper)}
          contentClassName={styles.innerWrapper}
          descriptionNode={<Markdown className={styles.description}>{header.description}</Markdown>}
          hideButtons
          id={header.id}
          navLinks={navLinks}
          navLinksClassName={styles.navLinksWrap}
          title={header.title}
          titleClassName={styles.title}
        />
      ) : null}

      {sections.map((section) => (
        <ResearchOutputsSection key={section.id} {...section} />
      ))}
    </Layout>
  )
}

export default ResearchOutputsPage
