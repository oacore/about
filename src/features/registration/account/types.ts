/** Shape of `account/account.json` in the content repo. */

export type AsideFeatureId = 'account' | 'services' | 'privacy'

export type AsideFeature = {
  id: AsideFeatureId
  title: string
  text: string
}

export type AccountAsideContent = {
  kicker: string
  title: string
  description: string
  features: AsideFeature[]
  signInPrompt: string
  registerPrompt: string
}

export type AccountField = {
  label: string
  placeholder?: string
  requiredMessage?: string
  invalidMessage?: string
  mismatchMessage?: string
}

export type AccountFields = Record<
  'accountName' | 'email' | 'organisation' | 'country' | 'password' | 'confirmPassword',
  AccountField
>

export type AccountConsent = {
  label: string
  requiredMessage?: string
}

export type CreateAccountContent = {
  kicker: string
  title: string
  description: string
  organisationHint: string
  consents: Record<'terms' | 'privacy' | 'productEmails' | 'newsletter', AccountConsent>
  existingServices: string
  errorMessage: string
  submit: string
}

export type VerifyEmailContent = {
  kicker: string
  title: string
  sentTo: string
  instructions: string
  hint: string
  resend: string
  resentMessage: string
  errorMessage: string
  changeEmail: string
}

export type SetPasswordContent = {
  kicker: string
  title: string
  verified: string
  description: string
  hint: string
  expiredMessage: string
  errorMessage: string
  startAgain: string
  submit: string
}

export type SignInContent = {
  kicker: string
  title: string
  description: string
  forgotPassword: string
  invalidMessage: string
  errorMessage: string
  submit: string
  hint: string
}

export type ForgotPasswordContent = {
  kicker: string
  title: string
  description: string
  submit: string
  backToSignIn: string
  hint: string
}

export type AccountContent = {
  aside: AccountAsideContent
  emailFallback: string
  fields: AccountFields
  createAccount: CreateAccountContent
  verifyEmail: VerifyEmailContent
  setPassword: SetPasswordContent
  signIn: SignInContent
  forgotPassword: ForgotPasswordContent
}
