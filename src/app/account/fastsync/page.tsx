import type { Metadata } from 'next'

import { FastSyncView, getMockAccount, type AccountPreview } from '@features/account'

import { loadFastSyncContent } from '../loadFastSyncContent'
import { loadWorkspaceContent } from '../loadWorkspaceContent'

type PageProps = {
  searchParams: Promise<AccountPreview>
}

export const generateMetadata = async (): Promise<Metadata> => {
  const [content, fastSync] = await Promise.all([loadWorkspaceContent(), loadFastSyncContent()])

  return { title: `${fastSync.title} | ${content.appBar.title}` }
}

const AccountFastSyncRoutePage = async ({ searchParams }: PageProps) => {
  const [content, fastSync, preview] = await Promise.all([
    loadWorkspaceContent(),
    loadFastSyncContent(),
    searchParams,
  ])

  // TODO: replace the mock with the signed-in account once the API is wired
  return <FastSyncView account={getMockAccount(preview)} content={content} fastSync={fastSync} />
}

export default AccountFastSyncRoutePage
