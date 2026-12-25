import { NextResponse, type NextRequest } from 'next/server'

import { SIGNED_IN_COOKIE } from '@config/cookies'
import { ACCOUNT_ROUTES } from '@features/registration/account/routes'

/** The account area is for signed-in users only: everyone else goes to the sign in page */
export const proxy = (request: NextRequest) => {
  if (request.cookies.has(SIGNED_IN_COOKIE)) {
    return NextResponse.next()
  }

  return NextResponse.redirect(new URL(ACCOUNT_ROUTES.signIn, request.url))
}

export const config = {
  // `/account/verify` stays open: it is opened from the verification email, before the first login
  matcher: ['/account', '/account/((?!verify$).*)'],
}
