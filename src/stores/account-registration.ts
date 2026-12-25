'use client'

import { create } from 'zustand'

type AccountRegistrationStore = {
  email: string
  setEmail: (email: string) => void
}

// Carries the email to the "Check your inbox" step without exposing it in the URL
export const useAccountRegistrationStore = create<AccountRegistrationStore>()((set) => ({
  email: '',
  setEmail: (email) => set({ email }),
}))
