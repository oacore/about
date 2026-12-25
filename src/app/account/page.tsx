import type { Metadata } from 'next'

import { MyServicesView, getMockAccount, type AccountPreview } from '@features/account'

import { loadWorkspaceContent } from './loadWorkspaceContent'

type PageProps = {
  searchParams: Promise<AccountPreview>
}

export const generateMetadata = async (): Promise<Metadata> => {
  const content = await loadWorkspaceContent()

  return { title: `${content.myServices.title} | ${content.appBar.title}` }
}

const MyServicesRoutePage = async ({ searchParams }: PageProps) => {
  const [content, preview] = await Promise.all([loadWorkspaceContent(), searchParams])

  // TODO: replace the mock with the signed-in account once the API is wired
  return <MyServicesView account={getMockAccount(preview)} content={content} />
}

export default MyServicesRoutePage
