'use client'

import { Button, Form, Input } from 'antd'
import { useRouter } from 'next/navigation'

import AccountCard from '../components/AccountCard'
import AccountLayout from '../components/AccountLayout'
import { ACCOUNT_ROUTES } from '../routes'
import styles from '../styles.module.css'
import type { AccountContent } from '../types'

type ForgotPasswordValues = {
  email: string
}

type ForgotPasswordViewProps = {
  content: AccountContent
}

const ForgotPasswordView = ({ content }: ForgotPasswordViewProps) => {
  const router = useRouter()
  const [form] = Form.useForm<ForgotPasswordValues>()
  const { aside, fields, forgotPassword } = content

  // UI only: password reset is not wired to the API yet
  const handleSubmit = () => undefined

  const handleBackToSignIn = () => {
    router.push(ACCOUNT_ROUTES.signIn)
  }

  return (
    <AccountLayout aside={aside}>
      <AccountCard kicker={forgotPassword.kicker} title={forgotPassword.title}>
        <p className={styles.body}>{forgotPassword.description}</p>
        <Form
          className={styles.form}
          form={form}
          layout="vertical"
          onFinish={handleSubmit}
          requiredMark={false}
        >
          <Form.Item
            className={styles.field}
            label={fields.email.label}
            name="email"
            rules={[
              { required: true, message: fields.email.requiredMessage },
              { type: 'email', message: fields.email.invalidMessage },
            ]}
          >
            <Input autoComplete="email" placeholder={fields.email.placeholder} type="email" />
          </Form.Item>
          <div className={styles.actions}>
            <Button className={styles.submit} htmlType="submit" type="primary">
              {forgotPassword.submit}
            </Button>
            <Button className={styles.textButton} onClick={handleBackToSignIn} type="text">
              {forgotPassword.backToSignIn}
            </Button>
          </div>
          <p className={styles.footnote}>{forgotPassword.hint}</p>
        </Form>
      </AccountCard>
    </AccountLayout>
  )
}

export default ForgotPasswordView
