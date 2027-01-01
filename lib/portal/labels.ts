export const PREFERRED_DAY_OPTIONS = [
  { id: 'mon', label: 'Monday' },
  { id: 'tue', label: 'Tuesday' },
  { id: 'wed', label: 'Wednesday' },
  { id: 'thu', label: 'Thursday' },
  { id: 'fri', label: 'Friday' },
  { id: 'sat', label: 'Saturday' },
  { id: 'sun', label: 'Sunday' },
] as const

export function submissionStatusLabel(status: string): string {
  switch (status) {
    case 'received': return 'Received'
    case 'in_review': return 'In review'
    case 'scheduled': return 'Scheduled'
    case 'published': return 'Published'
    default: return 'Received'
  }
}

export function postStatusLabel(status: string): string {
  switch (status) {
    case 'draft': return 'In review'
    case 'changes_requested': return 'Changes requested'
    case 'approved': return 'Approved'
    case 'published': return 'Published'
    default: return 'In review'
  }
}

export function platformLabel(platform: string): string {
  switch (platform) {
    case 'tiktok': return 'TikTok'
    case 'instagram': return 'Instagram'
    case 'facebook': return 'Facebook'
    default: return platform
  }
}
