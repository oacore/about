'use client'

import { DocumentationGuidePage, GRAPH_DOCUMENTATION_TITLE } from '@features/Documentation/guide'
import type { GraphDocumentationPageProps } from '@features/Documentation/graph-documentation/types'

import styles from './graphDocumentation.module.css'

const GraphDocumentationPage = ({ docs, navigation }: GraphDocumentationPageProps) => (
  <DocumentationGuidePage
    className={styles.page}
    docs={docs.items}
    docsTitle={GRAPH_DOCUMENTATION_TITLE}
    gfm
    numberedHeadings
    labels={docs.labels}
    navigation={navigation}
    tutorial={docs.tutorial}
  />
)

export default GraphDocumentationPage
