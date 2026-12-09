import type { Metadata } from 'next'

import { CreateAccountView } from '@features/registration/account'

import { loadRegistrationAssets } from '../services/loadRegistrationAssets'
import { loadAccountContent } from './loadAccountContent'

export const generateMetadata = async (): Promise<Metadata> => {
  const { createAccount } = await loadAccountContent()

  return {
    title: createAccount.title,
    description: createAccount.description,
  }
}

const RegistrationRoutePage = async () => {
  const [content, { countries }] = await Promise.all([
    loadAccountContent(),
    loadRegistrationAssets(),
  ])

  return <CreateAccountView content={content} countries={countries} />
}

export default RegistrationRoutePage
