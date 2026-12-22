import { InfoCircleOutlined } from '@ant-design/icons'
import { Table, type TableColumnsType } from 'antd'

import Markdown from '@components/Markdown/Markdown'

import type { DocBlock, DocFieldRow, DocSectionContent } from '../../types'
import Panel from '../Panel/Panel'
import styles from './DocSection.module.css'

type DocSectionProps = {
  /** Display number, e.g. "01" */
  number: string
  section: DocSectionContent
}

const renderBlock = (block: DocBlock) => {
  switch (block.type) {
    case 'text':
      return <Markdown className={styles.text}>{block.text}</Markdown>

    case 'step':
      return <h4 className={styles.step}>{block.title}</h4>

    case 'code':
      return (
        <figure className={styles.box}>
          <figcaption className={styles.codeLabel}>{block.label}</figcaption>
          <pre className={styles.code}>
            <code>{block.code}</code>
          </pre>
        </figure>
      )

    case 'note':
      return (
        <div className={styles.note} role="note">
          <InfoCircleOutlined aria-hidden="true" className={styles.noteIcon} />
          <div>
            <h4 className={styles.step}>{block.title}</h4>
            <Markdown className={styles.text}>{block.text}</Markdown>
          </div>
        </div>
      )

    case 'fields': {
      const columns: TableColumnsType<DocFieldRow> = [
        {
          title: block.columns.name,
          dataIndex: 'name',
          key: 'name',
          width: 226,
          render: (name: string) => <code className={styles.fieldName}>{name}</code>,
        },
        {
          title: block.columns.description,
          dataIndex: 'description',
          key: 'description',
          render: (description: string) => (
            <Markdown className={styles.fieldText}>{description}</Markdown>
          ),
        },
      ]

      return (
        <Table<DocFieldRow>
          className={styles.fields}
          columns={columns}
          dataSource={block.rows}
          pagination={false}
          rowKey="name"
          scroll={{ x: 560 }}
        />
      )
    }

    default:
      return null
  }
}

// Numbered documentation card built from the content blocks of `account/fastsync.json`
const DocSection = ({ number, section }: DocSectionProps) => (
  <div className={styles.anchor} id={section.id}>
    <Panel>
      <h3 className={styles.title}>
        <span className={styles.number}>{number}</span>
        {section.title}
      </h3>
      <div className={styles.blocks}>
        {section.blocks.map((block, index) => (
          // Static content: the order never changes, so the index is a stable key
          <div className={styles[`${block.type}Block`]} key={`${block.type}-${index}`}>
            {renderBlock(block)}
          </div>
        ))}
      </div>
    </Panel>
  </div>
)

export default DocSection
