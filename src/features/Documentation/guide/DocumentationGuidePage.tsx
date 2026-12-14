'use client'

import {
  DocumentationGuidePage as CoreDocumentationGuidePage,
  type DocumentationGuidePageProps as CoreDocumentationGuidePageProps,
} from '@core/core-ui'
import { usePathname, useRouter } from 'next/navigation'

import Markdown, { GfmMarkdown } from '@components/Markdown/Markdown'

import { DOCUMENTATION_SWITCHER_OPTIONS, DOCUMENTATION_SWITCHER_TITLES } from './constants'

export type DocumentationGuidePageProps = Omit<
  CoreDocumentationGuidePageProps,
  'switcher' | 'markdownComponent'
> & {
  // Render section text as GitHub Flavored Markdown (the Graph API docs use tables)
  gfm?: boolean
}

const DocumentationGuidePage = ({ gfm = false, ...props }: DocumentationGuidePageProps) => {
  const router = useRouter()
  const pathname = usePathname()

  const switcher = {
    options: DOCUMENTATION_SWITCHER_TITLES,
    onChange: (title: string) => {
      const target = DOCUMENTATION_SWITCHER_OPTIONS.find((option) => option.title === title)

      if (target && target.href !== pathname) {
        router.push(target.href)
      }
    },
  }

  return (
    <CoreDocumentationGuidePage
      {...props}
      markdownComponent={gfm ? GfmMarkdown : Markdown}
      switcher={switcher}
    />
  )
}

export default DocumentationGuidePage
