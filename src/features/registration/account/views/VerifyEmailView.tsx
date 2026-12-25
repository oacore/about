'use client'

import { Button } from 'antd'
import { useRouter } from 'next/navigation'

import { useAccountRegistrationStore } from '@stores/account-registration'

import AccountCard from '../components/AccountCard'
import AccountLayout from '../components/AccountLayout'
import { ACCOUNT_ROUTES } from '../routes'
import styles from '../styles.module.css'
import type { AccountContent } from '../types'

type VerifyEmailViewProps = {
  content: AccountContent
}

const VerifyEmailView = ({ content }: VerifyEmailViewProps) => {
  const router = useRouter()
  const email = useAccountRegistrationStore((state) => state.email)
  const { aside, emailFallback, verifyEmail } = content

  // UI only: resending is not wired to the API yet
  const handleResend = () => undefined

  const handleChangeEmail = () => {
    router.push(ACCOUNT_ROUTES.registration)
  }

  return (
    <AccountLayout aside={aside}>
      <AccountCard kicker={verifyEmail.kicker} title={verifyEmail.title}>
        <p className={styles.body}>{verifyEmail.sentTo}</p>
        <p className={styles.body}>{email || emailFallback}</p>
        <p className={styles.body}>{verifyEmail.instructions}</p>
        <p className={styles.hint}>{verifyEmail.hint}</p>
        <div className={styles.actions}>
          <Button className={styles.submit} onClick={handleResend} type="primary">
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
