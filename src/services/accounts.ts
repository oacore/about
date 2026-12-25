import { isAxiosError } from 'axios'
import Cookies from 'js-cookie'

import { http } from '@config/axios'
import { SIGNED_IN_COOKIE } from '@config/cookies'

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

export type SetPasswordInput = {
  password: string
  confirmPassword: string
}

export type SignInInput = {
  email: string
  password: string
}

// Failed requests answer with `{ error: code }`, rejected fields with `{ errors: { [field]: message } }`
type AccountErrorResponse = {
  error?: string
  errors?: Record<string, string>
}

const EXPIRED_LINK_CODES = ['invalid_or_expired_token', 'invalid_or_expired_registration']

export const registerAccount = async (data: AccountRegistrationInput): Promise<void> => {
  await http.post('accounts/registrations', data)
}

/** Confirms the email with the token from the email link; `completeRegistration` relies on it. */
export const verifyRegistration = async (token: string): Promise<void> => {
  await http.post('accounts/registrations/verify', { token })
}

export const completeRegistration = async (data: SetPasswordInput): Promise<void> => {
  await http.post('accounts/registrations/complete', data)
}

export const signInToAccount = async (data: SignInInput): Promise<void> => {
  await http.post('accounts/login', data)
  Cookies.set(SIGNED_IN_COOKIE, 'true', { sameSite: 'lax' })
}

// TODO: call the API logout endpoint once it exists; until then the API session lasts until it expires
export const signOutOfAccount = () => {
  Cookies.remove(SIGNED_IN_COOKIE)
}

const getErrorResponse = (error: unknown): AccountErrorResponse =>
  (isAxiosError<AccountErrorResponse>(error) && error.response?.data) || {}

/** API messages for the given fields, in the shape of antd `form.setFields` */
export const getFieldErrors = <Name extends string>(error: unknown, names: readonly Name[]) => {
  const { errors = {} } = getErrorResponse(error)

  return names.flatMap((name) => (errors[name] ? [{ name, errors: [errors[name]] }] : []))
}

export const isExpiredLinkError = (error: unknown): boolean =>
  EXPIRED_LINK_CODES.includes(getErrorResponse(error).error ?? '')

export const isInvalidCredentialsError = (error: unknown): boolean =>
  isAxiosError(error) && error.response?.status === 401
