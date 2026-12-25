'use client'

import { create } from 'zustand'

import type { AccountRegistrationInput } from '@services/accounts'

type AccountRegistrationStore = {
  registration: AccountRegistrationInput | null
  setRegistration: (registration: AccountRegistrationInput) => void
}

// Carries the submitted details to the "Check your inbox" step, which shows the email and can resend
// the request. Kept in memory only, so personal data stays out of the URL and the browser storage
export const useAccountRegistrationStore = create<AccountRegistrationStore>()((set) => ({
  registration: null,
  setRegistration: (registration) => set({ registration }),
}))
