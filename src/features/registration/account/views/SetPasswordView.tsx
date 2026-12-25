'use client'

import { Button, Form } from 'antd'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'

import {
  completeRegistration,
  getFieldErrors,
  isExpiredLinkError,
  type SetPasswordInput,
} from '@services/accounts'
import { useAccountRegistrationStore } from '@stores/account-registration'

import AccountCard from '../components/AccountCard'
import AccountLayout from '../components/AccountLayout'
import PasswordInput from '../components/PasswordInput'
import { useEmailVerification } from '../hooks/useEmailVerification'
import { useVerificationToken } from '../hooks/useVerificationToken'
import { ACCOUNT_ROUTES } from '../routes'
import styles from '../styles.module.css'
import type { AccountContent } from '../types'

const API_FIELDS = ['password', 'confirmPassword'] as const

// At least 12 characters with a number and a symbol, as the hint under the form says
const PASSWORD_PATTERN = /^(?=.*\d)(?=.*[^\p{L}\d\s]).{12,}$/u

type SetPasswordViewProps = {
  content: AccountContent
}

const SetPasswordView = ({ content }: SetPasswordViewProps) => {
  const router = useRouter()
  const token = useVerificationToken()
  const { status, setStatus } = useEmailVerification(token)
  const email = useAccountRegistrationStore((state) => state.registration?.email)
  const [form] = Form.useForm<SetPasswordInput>()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [hasRequestFailed, setHasRequestFailed] = useState(false)
  const { aside, emailFallback, fields, setPassword } = content

  // Without a token there is nothing to verify: send the user back to "Check your inbox"
  useEffect(() => {
    if (token === null || token === '') {
      router.replace(ACCOUNT_ROUTES.verifyEmail)
    }
  }, [router, token])

  const showErrors = (error: unknown) => {
    if (isExpiredLinkError(error)) {
      setStatus('expired')
      return
    }

    const invalidFields = getFieldErrors(error, API_FIELDS)

    form.setFields(invalidFields)
    setHasRequestFailed(!invalidFields.length)
  }

  const handleSubmit = async (values: SetPasswordInput) => {
    setIsSubmitting(true)
    setHasRequestFailed(false)

    try {
      await completeRegistration(values)
      router.push(ACCOUNT_ROUTES.signIn)
    } catch (error) {
      showErrors(error)
      setIsSubmitting(false)
    }
  }

  const handleStartAgain = () => {
    router.push(ACCOUNT_ROUTES.registration)
  }

  if (status === 'expired' || status === 'failed') {
    return (
      <AccountLayout aside={aside}>
        <AccountCard kicker={setPassword.kicker} title={setPassword.title}>
          <p className={styles.formError} role="alert">
            {status === 'expired' ? setPassword.expiredMessage : setPassword.errorMessage}
          </p>
          {status === 'expired' ? (
            <Button className={styles.submit} onClick={handleStartAgain} type="primary">
              {setPassword.startAgain}
            </Button>
          ) : null}
        </AccountCard>
      </AccountLayout>
    )
  }

  return (
    <AccountLayout aside={aside}>
      <AccountCard kicker={setPassword.kicker} title={setPassword.title}>
        {status === 'verified' ? (
          <p className={styles.verified}>
            {setPassword.verified} {email || emailFallback}
          </p>
        ) : null}
        <p className={styles.body}>{setPassword.description}</p>
        <Form
          className={styles.form}
          form={form}
          layout="vertical"
          onFinish={handleSubmit}
          requiredMark={false}
        >
          <Form.Item
            className={styles.field}
            label={fields.password.label}
            name="password"
            rules={[
              { required: true, message: fields.password.requiredMessage },
              { pattern: PASSWORD_PATTERN, message: fields.password.invalidMessage },
            ]}
          >
            <PasswordInput autoComplete="new-password" />
          </Form.Item>
          <Form.Item
            className={styles.field}
            dependencies={['password']}
            label={fields.confirmPassword.label}
            name="confirmPassword"
            rules={[
              { required: true, message: fields.confirmPassword.requiredMessage },
              ({ getFieldValue }) => ({
                validator: (_, value: string) =>
                  !value || getFieldValue('password') === value
                    ? Promise.resolve()
                    : Promise.reject(new Error(fields.confirmPassword.mismatchMessage)),
              }),
            ]}
          >
            <PasswordInput autoComplete="new-password" />
          </Form.Item>
          <p className={styles.hint}>{setPassword.hint}</p>
          {hasRequestFailed ? (
            <p className={styles.formError} role="alert">
              {setPassword.errorMessage}
            </p>
          ) : null}
          <Button
            className={styles.submit}
            htmlType="submit"
            loading={isSubmitting || status === 'verifying'}
            type="primary"
          >
            {setPassword.submit}
          </Button>
        </Form>
      </AccountCard>
    </AccountLayout>
  )
}

export default SetPasswordView
