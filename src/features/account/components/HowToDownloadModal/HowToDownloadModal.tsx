'use client'

import { ModalShell } from '@core/core-ui'
import { Button } from 'antd'

import Markdown from '@components/Markdown/Markdown'

import type { WorkspaceContent } from '../../types'
import styles from './HowToDownloadModal.module.css'

type HowToDownloadModalProps = {
  content: WorkspaceContent['dataset']['howToDownload']
  onClose: () => void
}

const MODAL_WIDTH_WIDE = 986

const HowToDownloadModal = ({ content, onClose }: HowToDownloadModalProps) => (
  <ModalShell
    ariaLabel={content.title}
    onCancel={onClose}
    title={content.title}
    titleClassName={styles.title}
    width={MODAL_WIDTH_WIDE}
  >
    <div className={styles.columns}>
      <Markdown className={styles.text}>{content.instructions}</Markdown>
      <div>
        <h3 className={styles.exampleTitle}>{content.exampleTitle}</h3>
        <Markdown className={styles.example}>{content.example}</Markdown>
      </div>
    </div>
    <div className={styles.actions}>
      <Button onClick={onClose} type="primary">
        {content.close}
      </Button>
    </div>
  </ModalShell>
)

export default HowToDownloadModal
