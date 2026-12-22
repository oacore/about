'use client'

import {
  DocumentationGuidePage as CoreDocumentationGuidePage,
  type DocumentationGuidePageProps as CoreDocumentationGuidePageProps,
} from '@core/core-ui'
import { usePathname, useRouter } from 'next/navigation'

import Markdown, { type MarkdownProps } from '@components/Markdown/Markdown'

import { DOCUMENTATION_SWITCHER_OPTIONS, DOCUMENTATION_SWITCHER_TITLES } from './constants'

export type DocumentationGuidePageProps = Omit<
  CoreDocumentationGuidePageProps,
  'switcher' | 'markdownComponent'
> & {
  // Render section text as GitHub Flavored Markdown (the Graph API docs use tables)
  gfm?: boolean
}

// Section text in every guide: quotes show as yellow notes; GFM (tables) only where asked
const DocsMarkdown = (props: MarkdownProps) => <Markdown {...props} quoteNotes />
const DocsGfmMarkdown = (props: MarkdownProps) => <Markdown {...props} gfm quoteNotes />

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
      markdownComponent={gfm ? DocsGfmMarkdown : DocsMarkdown}
      switcher={switcher}
    />
  )
}

export default DocumentationGuidePage
