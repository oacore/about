'use client'

import ReactMarkdown from 'react-markdown'
import rehypeRaw from 'rehype-raw'
import remarkGfm from 'remark-gfm'

import { resolveRouteAlias } from '@utils/resolveRouteAlias'

import styles from './Markdown.module.css'

export type MarkdownProps = {
  children?: string | number | null
  className?: string
  // GitHub Flavored Markdown (tables, strikethrough, bare-URL autolinks). Opt-in: autolinking
  // would change existing pages (e.g. URLs inside the Data Provider's Guide XML examples)
  gfm?: boolean
}

const resolveHref = (href?: string): string | undefined =>
  href ? resolveRouteAlias(href) : href

const Markdown = ({ children = '', className, gfm = false }: MarkdownProps) => {
  const content = String(children ?? '')

  if (!content.trim()) {
    return null
  }

  return (
    <div className={[styles.markdown, gfm && styles.gfm, className].filter(Boolean).join(' ')}>
      <ReactMarkdown
        remarkPlugins={gfm ? [remarkGfm] : undefined}
        rehypePlugins={[rehypeRaw]}
        components={{
          a: ({ href, children: linkChildren, title, className: linkClassName }) => {
            const resolvedHref = resolveHref(href)

            if (!resolvedHref) {
              return <span>{linkChildren}</span>
            }

            const isExternal = resolvedHref.startsWith('http')

            return (
              <a
                className={linkClassName}
                href={resolvedHref}
                rel={isExternal ? 'noopener noreferrer' : undefined}
                target={isExternal ? '_blank' : undefined}
                title={title}
              >
                {linkChildren}
              </a>
            )
          },
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  )
}

export const GfmMarkdown = (props: Omit<MarkdownProps, 'gfm'>) => <Markdown {...props} gfm />

export default Markdown
