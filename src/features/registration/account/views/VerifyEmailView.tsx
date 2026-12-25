'use client'

import { Button } from 'antd'
import { useRouter } from 'next/navigation'
import { useState } from 'react'

import { registerAccount } from '@services/accounts'
import { useAccountRegistrationStore } from '@stores/account-registration'

import AccountCard from '../components/AccountCard'
import AccountLayout from '../components/AccountLayout'
import { ACCOUNT_ROUTES } from '../routes'
import styles from '../styles.module.css'
import type { AccountContent } from '../types'

type ResendStatus = 'idle' | 'sending' | 'sent' | 'failed'

type VerifyEmailViewProps = {
  content: AccountContent
}

const VerifyEmailView = ({ content }: VerifyEmailViewProps) => {
  const router = useRouter()
  const registration = useAccountRegistrationStore((state) => state.registration)
  const [resendStatus, setResendStatus] = useState<ResendStatus>('idle')
  const { aside, emailFallback, verifyEmail } = content

  // Repeating the registration request sends a new verification email
  const handleResend = async () => {
    // The details are lost after a page reload, so they have to be entered again
    if (!registration) {
      router.push(ACCOUNT_ROUTES.registration)
      return
    }

    setResendStatus('sending')

    try {
      await registerAccount(registration)
      setResendStatus('sent')
    } catch {
      setResendStatus('failed')
    }
  }

  const handleChangeEmail = () => {
    router.push(ACCOUNT_ROUTES.registration)
  }

  return (
    <AccountLayout aside={aside}>
      <AccountCard kicker={verifyEmail.kicker} title={verifyEmail.title}>
        <p className={styles.body}>{verifyEmail.sentTo}</p>
        <p className={styles.body}>{registration?.email ?? emailFallback}</p>
        <p className={styles.body}>{verifyEmail.instructions}</p>
        <p className={styles.hint}>{verifyEmail.hint}</p>
        {resendStatus === 'sent' ? (
          <p className={styles.body} role="status">
            {verifyEmail.resentMessage}
          </p>
        ) : null}
        {resendStatus === 'failed' ? (
          <p className={styles.formError} role="alert">
            {verifyEmail.errorMessage}
          </p>
        ) : null}
        <div className={styles.actions}>
          <Button
            className={styles.submit}
            loading={resendStatus === 'sending'}
            onClick={handleResend}
            type="primary"
          >
            {verifyEmail.resend}
          </Button>
          <Button className={styles.textButton} onClick={handleChangeEmail} type="text">
            {verifyEmail.changeEmail}
          </Button>
        </div>
      </AccountCard>
    </AccountLayout>
  )
}

export default VerifyEmailView
