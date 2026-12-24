'use client'

import { Button, Checkbox, Form, Input } from 'antd'
import { useRouter } from 'next/navigation'
import { useState } from 'react'

import Markdown from '@components/Markdown/Markdown'
import CountrySelect from '@components/pages/components/modal/registration/country-select'
import OrganisationInput from '@components/pages/components/modal/registration/institution-select'
import type { Country } from '@features/registration/types'
import {
  getRegistrationErrors,
  registerAccount,
  type AccountRegistrationInput,
} from '@services/accounts'
import { useAccountRegistrationStore } from '@stores/account-registration'

import AccountCard from '../components/AccountCard'
import AccountLayout from '../components/AccountLayout'
import { ACCOUNT_ROUTES } from '../routes'
import styles from '../styles.module.css'
import type { AccountContent } from '../types'

// Fields are named as in the API, so its validation errors map straight onto the form
type CreateAccountValues = Omit<AccountRegistrationInput, 'institutionId'> & {
  organisation?: string
}

const API_FIELDS = [
  'accountName',
  'email',
  'countryCode',
  'termsAccepted',
  'privacyAccepted',
  'productEmails',
  'newsletter',
] as const

const INITIAL_VALUES: Partial<CreateAccountValues> = {
  termsAccepted: false,
  privacyAccepted: false,
  productEmails: false,
  newsletter: false,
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
  const setEmail = useAccountRegistrationStore((state) => state.setEmail)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [hasRequestFailed, setHasRequestFailed] = useState(false)
  const { aside, fields, createAccount } = content
  const { consents } = createAccount

  const showErrors = (error: unknown) => {
    const errors = getRegistrationErrors(error)
    const invalidFields = API_FIELDS.filter((name) => errors[name])

    if (!invalidFields.length) {
      setHasRequestFailed(true)
      return
    }

    form.setFields(invalidFields.map((name) => ({ name, errors: [errors[name] ?? ''] })))
    form.scrollToField(invalidFields[0], { block: 'center' })
  }

  const handleSubmit = async ({ organisation: _organisation, ...values }: CreateAccountValues) => {
    setIsSubmitting(true)
    setHasRequestFailed(false)

    try {
      const email = values.email.trim()

      await registerAccount({
        ...values,
        accountName: values.accountName.trim(),
        email,
        // TODO: the API expects a CORE institution id, while the organisation search returns ROR ids
        institutionId: null,
      })
      setEmail(email)
      router.push(ACCOUNT_ROUTES.verifyEmail)
    } catch (error) {
      showErrors(error)
      setIsSubmitting(false)
    }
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
          initialValues={INITIAL_VALUES}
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
              name="countryCode"
              rules={[{ required: true, message: fields.country.requiredMessage }]}
            >
              <CountrySelect countries={countries} placeholder={fields.country.placeholder} />
            </Form.Item>
          </div>
          <p className={styles.hint}>{createAccount.organisationHint}</p>
          <div className={styles.consents}>
            <Form.Item
              className={styles.consent}
              name="termsAccepted"
              rules={[requiredConsent(consents.terms.requiredMessage)]}
              valuePropName="checked"
            >
              <Checkbox>
                <Markdown className={styles.consentLabel}>{consents.terms.label}</Markdown>
              </Checkbox>
            </Form.Item>
            <Form.Item
              className={styles.consent}
              name="privacyAccepted"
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
          {hasRequestFailed ? (
            <p className={styles.formError} role="alert">
              {createAccount.errorMessage}
            </p>
          ) : null}
          <Button className={styles.submit} htmlType="submit" loading={isSubmitting} type="primary">
            {createAccount.submit}
          </Button>
        </Form>
      </AccountCard>
    </AccountLayout>
  )
}

export default CreateAccountView
