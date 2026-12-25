import type { Metadata } from 'next'

import { VerifyEmailView } from '@features/registration/account'

import { loadAccountContent } from '../loadAccountContent'

export const generateMetadata = async (): Promise<Metadata> => {
  const { verifyEmail } = await loadAccountContent()

  return { title: verifyEmail.title }
}

const VerifyEmailRoutePage = async () => {
  const content = await loadAccountContent()

  return <VerifyEmailView content={content} />
}

export default VerifyEmailRoutePage
