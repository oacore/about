import type { Metadata } from 'next'

import { SignInView } from '@features/registration/account'

import { loadAccountContent } from '../registration/loadAccountContent'

export const generateMetadata = async (): Promise<Metadata> => {
  const { signIn } = await loadAccountContent()

  return { title: signIn.title }
}

const SignInRoutePage = async () => {
  const content = await loadAccountContent()

  return <SignInView content={content} />
}

export default SignInRoutePage
