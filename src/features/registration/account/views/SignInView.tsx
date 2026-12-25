'use client'

import { Button, Form, Input } from 'antd'
import { useRouter } from 'next/navigation'
import { useState } from 'react'

import { ACCOUNT_AREA_ROUTES } from '@features/account/routes'
import { isInvalidCredentialsError, signInToAccount, type SignInInput } from '@services/accounts'

import AccountCard from '../components/AccountCard'
import AccountLayout from '../components/AccountLayout'
import PasswordInput from '../components/PasswordInput'
import { ACCOUNT_ROUTES } from '../routes'
import styles from '../styles.module.css'
import type { AccountContent } from '../types'

type SignInViewProps = {
  content: AccountContent
}

const SignInView = ({ content }: SignInViewProps) => {
  const router = useRouter()
  const [form] = Form.useForm<SignInInput>()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [failure, setFailure] = useState<'credentials' | 'request' | null>(null)
  const { aside, fields, signIn } = content

  const handleSubmit = async ({ email, password }: SignInInput) => {
    setIsSubmitting(true)
    setFailure(null)

    try {
      await signInToAccount({ email: email.trim(), password })
      router.push(ACCOUNT_AREA_ROUTES.root)
    } catch (error) {
      setFailure(isInvalidCredentialsError(error) ? 'credentials' : 'request')
      setIsSubmitting(false)
    }
  }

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
          {failure ? (
            <p className={styles.formError} role="alert">
              {failure === 'credentials' ? signIn.invalidMessage : signIn.errorMessage}
            </p>
          ) : null}
          <div className={styles.actions}>
            <Button className={styles.textButton} onClick={handleForgotPassword} type="text">
              {signIn.forgotPassword}
            </Button>
            <Button className={styles.submit} htmlType="submit" loading={isSubmitting} type="primary">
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
