import type { Metadata } from 'next'

import { DatasetView, getMockAccount, type AccountPreview } from '@features/account'

import { loadWorkspaceContent } from '../loadWorkspaceContent'

type PageProps = {
  searchParams: Promise<AccountPreview>
}

export const generateMetadata = async (): Promise<Metadata> => {
  const content = await loadWorkspaceContent()

  return { title: `${content.dataset.title} | ${content.appBar.title}` }
}

const AccountDatasetRoutePage = async ({ searchParams }: PageProps) => {
  const [content, preview] = await Promise.all([loadWorkspaceContent(), searchParams])

  // TODO: replace the mock with the signed-in account once the API is wired
  return <DatasetView account={getMockAccount(preview)} content={content} />
}

export default AccountDatasetRoutePage
