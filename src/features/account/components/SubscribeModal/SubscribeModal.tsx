'use client'

import { InfoCircleOutlined } from '@ant-design/icons'
import { MODAL_WIDTH, ModalShell } from '@core/core-ui'
import { Button, Checkbox, Form, Input } from 'antd'

import floating from '@components/FloatingField/FloatingField.module.css'
import Markdown from '@components/Markdown/Markdown'

import type { SubscribeModalContent, WorkspaceContent } from '../../types'
import styles from './SubscribeModal.module.css'

type SubscribeModalValues = {
  consents?: boolean[]
  libraryEmail?: string
  useCase: string
}

type SubscribeModalProps = {
  content: SubscribeModalContent
  fields: WorkspaceContent['subscribe']['modalFields']
  onCancel: () => void
}

const SubscribeModal = ({ content, fields, onCancel }: SubscribeModalProps) => {
  const [form] = Form.useForm<SubscribeModalValues>()

  // UI only: the subscription request is not wired to the API yet
  const handleSubmit = () => {
    onCancel()
  }

  return (
    <ModalShell
      ariaLabel={content.title}
      onCancel={onCancel}
      title={content.title}
      width={MODAL_WIDTH.form}
    >
      <Form
        className={styles.form}
        form={form}
        layout="vertical"
        onFinish={handleSubmit}
        requiredMark={false}
      >
        {content.intro ? <Markdown className={styles.intro}>{content.intro}</Markdown> : null}
        {content.box ? (
          <div className={styles.box}>
            {content.boxTitle ? (
              <div className={styles.boxHeader}>
                <h3 className={styles.boxTitle}>{content.boxTitle}</h3>
                {content.boxInfo ? (
                  <InfoCircleOutlined aria-label={fields.membershipInfo} className={styles.boxIcon} />
                ) : null}
              </div>
            ) : null}
            <Markdown className={styles.boxText}>{content.box}</Markdown>
          </div>
        ) : null}
        {content.consents?.map((consent, index) => (
          <Form.Item
            className={styles.consent}
            key={consent}
            name={['consents', index]}
            rules={[
              {
                validator: (_, value: boolean) =>
                  value ? Promise.resolve() : Promise.reject(new Error(fields.consentRequired)),
              },
            ]}
            valuePropName="checked"
          >
            <Checkbox>
              <Markdown className={styles.consentText}>{consent}</Markdown>
            </Checkbox>
          </Form.Item>
        ))}
        {content.libraryEmail ? (
          <Form.Item
            className={floating.outlined}
            label={fields.libraryEmail}
            name="libraryEmail"
            rules={[{ type: 'email', message: fields.libraryEmailInvalid }]}
          >
            <Input placeholder="library@institution.org" type="email" />
          </Form.Item>
        ) : null}
        <Form.Item
          className={floating.outlined}
          extra={content.useCaseHint}
          label={fields.useCase}
          name="useCase"
          rules={[{ required: true, whitespace: true, message: fields.useCaseRequired }]}
        >
          <Input.TextArea placeholder={fields.useCase} rows={4} />
        </Form.Item>
        <div className={styles.actions}>
          <Button onClick={onCancel} type="text">
            {fields.cancel}
          </Button>
          <Button htmlType="submit" type="primary">
            {fields.continue}
          </Button>
        </div>
      </Form>
    </ModalShell>
  )
}

export default SubscribeModal
