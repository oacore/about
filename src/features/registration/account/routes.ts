// URLs of the CORE account flow (registration, sign in, password recovery)
export const ACCOUNT_ROUTES = {
  registration: '/registration',
  verifyEmail: '/registration/verify-email',
  // Opened from the verification email with the token in the hash: /account/verify#token=…
  setPassword: '/account/verify',
  signIn: '/sign-in',
  forgotPassword: '/forgot-password',
} as const
