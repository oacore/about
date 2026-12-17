/* ---------- account data (comes from the API later; mocked for now) ---------- */

export type AccountType = 'personal' | 'academic' | 'nonAcademic'

export type ServiceId = 'api' | 'dataset'

export type Subscription = {
  planId: string
  subscribedOn: string
  activeUntil?: string
}

export type ApiKey = {
  id: string
  label: string
  maskedKey: string
  createdOn: string
  lastUsed: string
}

export type DatasetStatus = 'available' | 'notPurchased'

export type DatasetRelease = {
  id: string
  month: string
  name: string
  sizes: PlanSize[]
  text: string
  status: DatasetStatus
}

export type ArchivedFile = {
  name: string
  format: string
  size: string
  released: string
}

export type Account = {
  type: AccountType
  name: string
  email: string
  subscriptions: Partial<Record<ServiceId, Subscription>>
  /** Plans the subscribed dataset service gives access to */
  datasetPlans: string[]
  api: {
    rateLimit: string
    trialDaysLeft?: number
    keys: ApiKey[]
  }
  datasets: DatasetRelease[]
  archivedFiles: ArchivedFile[]
}

/* ---------- content repo: account/workspace.json ---------- */

export type PlanSize = {
  value: string
  label: string
}

export type PlanActionType = 'subscribe' | 'register' | 'upgrade'

export type PlanOffer = {
  id: string
  caption: string
  name: string
  value?: string
  unit?: string
  text: string
  sizes?: PlanSize[]
  available: boolean
  action: {
    label: string
    type: PlanActionType
  }
}

export type FastSyncAction = 'subscribe' | 'viewDetails'

export type AccountOffers = {
  api: PlanOffer[]
  dataset: PlanOffer[]
  fastSyncActions: FastSyncAction[]
}

export type SubscribeModalContent = {
  title: string
  intro?: string
  boxTitle?: string
  /** Shows the info icon next to the box title (membership boxes) */
  boxInfo?: boolean
  box?: string
  consents?: string[]
  libraryEmail?: boolean
  useCaseHint: string
}

export type ServiceCopy = {
  title: string
  description: string
}

export type WorkspaceContent = {
  appBar: {
    title: string
    settingsLabel: string
    signOut: string
  }
  accountTypes: Record<AccountType, string>
  nav: {
    label: string
    myServices: string
    api: string
    dataset: string
    subscribe: string
    myAccount: string
    settings: string
  }
  statuses: {
    notSubscribed: string
    active: string
    available: string
    notPurchased: string
  }
  myServices: {
    title: string
    description: string
    linkedDescription: string
    empty: { title: string; text: string; action: string }
    alreadyUsing: { title: string; text: string; action: string; href: string }
    linkedNotice: { title: string; text: string }
    services: Record<ServiceId, ServiceCopy & { action: string }>
    planLabel: string
    freeAccess: string
    subscribed: string
    expires: string
    subscribeAnother: string
  }
  subscribe: {
    title: string
    description: string
    actions: { subscribe: string; viewDetails: string; hideDetails: string }
    subscribedOn: string
    activeUntil: string
    currentPlan: string
    services: Record<ServiceId, ServiceCopy> & { fastSync: ServiceCopy & { details: string } }
    enterprise: { title: string; description: string }
    offers: Record<AccountType, AccountOffers>
    modals: Record<AccountType, Record<ServiceId, SubscribeModalContent>>
    modalFields: {
      libraryEmail: string
      libraryEmailInvalid: string
      useCase: string
      useCaseRequired: string
      consentRequired: string
      cancel: string
      continue: string
      membershipInfo: string
    }
  }
  api: {
    title: string
    description: string
    documentation: string
    documentationHref: string
    trial: { title: string; text: string; action: string; href: string }
    plan: string
    rateLimits: string
    rateUnit: string
    upgrade: string
    keys: {
      title: string
      description: string
      create: string
      rotate: string
      created: string
      lastUsed: string
    }
    build: { title: string; text: string; action: string }
  }
  dataset: {
    title: string
    description: string
    documentation: string
    documentationHref: string
    download: string
    upgrade: string
    archived: {
      title: string
      viewAll: string
      columns: Record<'file' | 'format' | 'size' | 'released' | 'access', string>
      downloadLabel: string
    }
    howToDownload: {
      title: string
      instructions: string
      exampleTitle: string
      example: string
      close: string
    }
  }
}
