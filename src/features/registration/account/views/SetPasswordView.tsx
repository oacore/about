'use client'

import { Button, Form } from 'antd'
import { useRouter } from 'next/navigation'

import AccountCard from '../components/AccountCard'
import AccountLayout from '../components/AccountLayout'
import PasswordInput from '../components/PasswordInput'
import { ACCOUNT_ROUTES } from '../routes'
import styles from '../styles.module.css'
import type { AccountContent } from '../types'

type SetPasswordValues = {
  password: string
  confirmPassword: string
}

type SetPasswordViewProps = {
  content: AccountContent
  email?: string
}

const SetPasswordView = ({ content, email }: SetPasswordViewProps) => {
  const router = useRouter()
  const [form] = Form.useForm<SetPasswordValues>()
  const { aside, emailFallback, fields, setPassword } = content

  // UI only: setting the password is not wired to the API yet
  const handleSubmit = () => {
    router.push(ACCOUNT_ROUTES.signIn)
  }

  return (
    <AccountLayout aside={aside}>
      <AccountCard kicker={setPassword.kicker} title={setPassword.title}>
        <p className={styles.verified}>
          {setPassword.verified} {email || emailFallback}
        </p>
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
            rules={[{ required: true, message: fields.password.requiredMessage }]}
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
          <Button className={styles.submit} htmlType="submit" type="primary">
            {setPassword.submit}
          </Button>
        </Form>
      </AccountCard>
    </AccountLayout>
  )
}

export default SetPasswordView
