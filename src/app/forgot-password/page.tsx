import type { Metadata } from 'next'

import { ForgotPasswordView } from '@features/registration/account'

import { loadAccountContent } from '../registration/loadAccountContent'

export const generateMetadata = async (): Promise<Metadata> => {
  const { forgotPassword } = await loadAccountContent()

  return { title: forgotPassword.title }
}

const ForgotPasswordRoutePage = async () => {
  const content = await loadAccountContent()

  return <ForgotPasswordView content={content} />
}

export default ForgotPasswordRoutePage
