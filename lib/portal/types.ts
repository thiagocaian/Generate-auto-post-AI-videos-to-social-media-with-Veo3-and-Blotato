export type PortalPlatform = 'tiktok' | 'instagram' | 'facebook'

export type PortalPost = {
  id: string
  sample: boolean
  caption: string
  hashtags: string[]
  platforms: PortalPlatform[]
  status: 'draft' | 'changes_requested' | 'approved' | 'published'
  scheduledFor: string | null
  previewLabel: string
  previewPath: string | null
  feedback: string | null
}

export type PortalMedia = {
  id: string
  fileName: string
  mimeType: string
  sizeBytes: number
  kind: 'image' | 'video'
  storagePath: string
}

export type PortalSubmission = {
  id: string
  weekStart: string
  narrative: string
  notes: string
  preferredDays: string[]
  status: string
  createdAt: string
  media: PortalMedia[]
}

export type PortalHome = {
  email: string
  companyName: string | null
  isAdmin: boolean
  weekStart: string
  weekLabel: string
  setupRequired: boolean
  submission: PortalSubmission | null
  posts: PortalPost[]
  usingExamples: boolean
}
