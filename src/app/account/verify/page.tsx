import type { Metadata } from 'next'

import { SetPasswordView } from '@features/registration/account'

import { loadAccountContent } from '../../registration/loadAccountContent'

export const generateMetadata = async (): Promise<Metadata> => {
  const { setPassword } = await loadAccountContent()

  return { title: setPassword.title }
}

const SetPasswordRoutePage = async () => {
  const content = await loadAccountContent()

  return <SetPasswordView content={content} />
}

export default SetPasswordRoutePage
