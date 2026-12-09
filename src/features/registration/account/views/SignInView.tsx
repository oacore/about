'use client'

import { Button, Form, Input } from 'antd'
import { useRouter } from 'next/navigation'

import AccountCard from '../components/AccountCard'
import AccountLayout from '../components/AccountLayout'
import PasswordInput from '../components/PasswordInput'
import { ACCOUNT_ROUTES } from '../routes'
import styles from '../styles.module.css'
import type { AccountContent } from '../types'

type SignInValues = {
  email: string
  password: string
}

type SignInViewProps = {
  content: AccountContent
}

const SignInView = ({ content }: SignInViewProps) => {
  const router = useRouter()
  const [form] = Form.useForm<SignInValues>()
  const { aside, fields, signIn } = content

  // UI only: sign in is not wired to the API yet
  const handleSubmit = () => undefined

  const handleForgotPassword = () => {
    router.push(ACCOUNT_ROUTES.forgotPassword)
  }

  return (
    <AccountLayout aside={aside} asideLink="registration">
      <AccountCard description={signIn.description} kicker={signIn.kicker} title={signIn.title}>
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
          <Form.Item
            className={styles.field}
            label={fields.password.label}
            name="password"
            rules={[{ required: true, message: fields.password.requiredMessage }]}
          >
            <PasswordInput autoComplete="current-password" />
          </Form.Item>
          <div className={styles.actions}>
            <Button className={styles.textButton} onClick={handleForgotPassword} type="text">
              {signIn.forgotPassword}
            </Button>
            <Button className={styles.submit} htmlType="submit" type="primary">
              {signIn.submit}
            </Button>
          </div>
          <p className={styles.footnote}>{signIn.hint}</p>
        </Form>
      </AccountCard>
    </AccountLayout>
  )
}

export default SignInView
