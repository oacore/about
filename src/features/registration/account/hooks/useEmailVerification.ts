'use client'

import { useEffect, useState } from 'react'

import { isExpiredLinkError, verifyRegistration } from '@services/accounts'

export type VerificationStatus = 'verifying' | 'verified' | 'expired' | 'failed'

// The email link may work only once, so a token is sent a single time even if the page remounts
const verificationRequests = new Map<string, Promise<void>>()

const verifyOnce = (token: string): Promise<void> => {
  const request = verificationRequests.get(token) ?? verifyRegistration(token)
  verificationRequests.set(token, request)

  return request
}

export const useEmailVerification = (token?: string | null) => {
  const [status, setStatus] = useState<VerificationStatus>('verifying')

  useEffect(() => {
    if (!token) {
      return
    }

    verifyOnce(token)
      .then(() => setStatus('verified'))
      .catch((error: unknown) => setStatus(isExpiredLinkError(error) ? 'expired' : 'failed'))
  }, [token])

  return { status, setStatus }
}
