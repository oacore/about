'use client'

import { useSyncExternalStore } from 'react'

const subscribeToHash = (onChange: () => void) => {
  window.addEventListener('hashchange', onChange)
  return () => window.removeEventListener('hashchange', onChange)
}

const getToken = () => new URLSearchParams(window.location.hash.slice(1)).get('token')

const getServerToken = () => undefined

/**
 * Token from the verification email link (`/account/verify#token=…`).
 * The hash never reaches the server, so it is `undefined` until hydrated and `null` when missing.
 */
export const useVerificationToken = () =>
  useSyncExternalStore<string | null | undefined>(subscribeToHash, getToken, getServerToken)
