import type { Metadata } from 'next'

import { GraphDocumentationPage } from '@features/Documentation/graph-documentation'

import { loadGraphDocumentationPage } from './loadGraphDocumentationPage'

export const generateMetadata = async (): Promise<Metadata> => {
  const { meta } = await loadGraphDocumentationPage()

  return {
    title: meta?.title,
    description: meta?.description ?? meta?.tagline,
  }
}

const GraphDocumentationRoutePage = async () => {
  const { docs, navigation } = await loadGraphDocumentationPage()

  return <GraphDocumentationPage docs={docs} navigation={navigation} />
}

export default GraphDocumentationRoutePage
