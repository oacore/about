// URLs of the CORE account flow (registration, sign in, password recovery)
export const ACCOUNT_ROUTES = {
  registration: '/registration',
  verifyEmail: '/registration/verify-email',
  setPassword: '/registration/set-password',
  signIn: '/sign-in',
  forgotPassword: '/forgot-password',
} as const
