import { isAxiosError } from 'axios'

import { http } from '@config/axios'

export type AccountRegistrationInput = {
  accountName: string
  email: string
  institutionId: number | null
  countryCode: string
  termsAccepted: boolean
  privacyAccepted: boolean
  productEmails: boolean
  newsletter: boolean
}

export type AccountRegistrationErrors = Partial<Record<keyof AccountRegistrationInput, string>>

export const registerAccount = async (data: AccountRegistrationInput): Promise<void> => {
  await http.post('accounts/registrations', data)
}

// A rejected registration (422) answers with `{ errors: { [field]: message } }`
export const getRegistrationErrors = (error: unknown): AccountRegistrationErrors => {
  if (!isAxiosError<{ errors?: AccountRegistrationErrors }>(error)) {
    return {}
  }

  return error.response?.data?.errors ?? {}
}
