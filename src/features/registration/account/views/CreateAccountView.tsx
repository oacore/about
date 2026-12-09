'use client'

import { Button, Checkbox, Form, Input } from 'antd'
import { useRouter } from 'next/navigation'

import Markdown from '@components/Markdown/Markdown'
import CountrySelect from '@components/pages/components/modal/registration/country-select'
import OrganisationInput from '@components/pages/components/modal/registration/institution-select'
import type { Country } from '@features/registration/types'

import AccountCard from '../components/AccountCard'
import AccountLayout from '../components/AccountLayout'
import { ACCOUNT_ROUTES } from '../routes'
import styles from '../styles.module.css'
import type { AccountContent } from '../types'

type CreateAccountValues = {
  accountName: string
  email: string
  organisation?: string
  country: string
  terms: boolean
  privacy: boolean
  productEmails: boolean
  newsletter: boolean
}

type CreateAccountViewProps = {
  content: AccountContent
  countries: Country[]
}

const requiredConsent = (message?: string) => ({
  validator: (_: unknown, value: boolean) =>
    value ? Promise.resolve() : Promise.reject(new Error(message)),
})

const CreateAccountView = ({ content, countries }: CreateAccountViewProps) => {
  const router = useRouter()
  const [form] = Form.useForm<CreateAccountValues>()
  const { aside, fields, createAccount } = content
  const { consents } = createAccount

  // UI only: registration API is not wired yet, so continue to the next step of the flow
  const handleSubmit = () => {
    router.push(ACCOUNT_ROUTES.verifyEmail)
  }

  return (
    <AccountLayout aside={aside}>
      <AccountCard
        description={createAccount.description}
        kicker={createAccount.kicker}
        title={createAccount.title}
      >
        <Form
          className={styles.form}
          form={form}
          layout="vertical"
          onFinish={handleSubmit}
          requiredMark={false}
        >
          <Form.Item
            className={styles.field}
            label={fields.accountName.label}
            name="accountName"
            rules={[{ required: true, whitespace: true, message: fields.accountName.requiredMessage }]}
          >
            <Input autoComplete="name" placeholder={fields.accountName.placeholder} />
          </Form.Item>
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
          <div className={styles.fieldRow}>
            <Form.Item className={styles.field} label={fields.organisation.label} name="organisation">
              <OrganisationInput placeholder={fields.organisation.placeholder} />
            </Form.Item>
            <Form.Item
              className={styles.field}
              label={fields.country.label}
              name="country"
              rules={[{ required: true, message: fields.country.requiredMessage }]}
            >
              <CountrySelect countries={countries} placeholder={fields.country.placeholder} />
            </Form.Item>
          </div>
          <p className={styles.hint}>{createAccount.organisationHint}</p>
          <div className={styles.consents}>
            <Form.Item
              className={styles.consent}
              name="terms"
              rules={[requiredConsent(consents.terms.requiredMessage)]}
              valuePropName="checked"
            >
              <Checkbox>
                <Markdown className={styles.consentLabel}>{consents.terms.label}</Markdown>
              </Checkbox>
            </Form.Item>
            <Form.Item
              className={styles.consent}
              name="privacy"
              rules={[requiredConsent(consents.privacy.requiredMessage)]}
              valuePropName="checked"
            >
              <Checkbox>
                <Markdown className={styles.consentLabel}>{consents.privacy.label}</Markdown>
              </Checkbox>
            </Form.Item>
            <Form.Item className={styles.consent} name="productEmails" valuePropName="checked">
              <Checkbox>
                <Markdown className={styles.consentLabel}>{consents.productEmails.label}</Markdown>
              </Checkbox>
            </Form.Item>
            <Form.Item className={styles.consent} name="newsletter" valuePropName="checked">
              <Checkbox>
                <Markdown className={styles.consentLabel}>{consents.newsletter.label}</Markdown>
              </Checkbox>
            </Form.Item>
          </div>
          <p className={styles.note}>{createAccount.existingServices}</p>
          <Button className={styles.submit} htmlType="submit" type="primary">
            {createAccount.submit}
          </Button>
        </Form>
      </AccountCard>
    </AccountLayout>
  )
}

export default CreateAccountView
