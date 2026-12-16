import { postStatusLabel, submissionStatusLabel } from '@/lib/portal/labels'

export type PortalTone = 'done' | 'pending' | 'error' | 'scheduled'

export function postTone(status: string): PortalTone {
  if (status === 'published' || status === 'approved') return 'done'
  if (status === 'changes_requested') return 'error'
  return 'pending'
}

export function submissionTone(status: string): PortalTone {
  if (status === 'published') return 'done'
  if (status === 'scheduled') return 'scheduled'
  return 'pending'
}

export function StatusPill({ status, kind }: { status: string; kind: 'post' | 'submission' }) {
  const tone = kind === 'post' ? postTone(status) : submissionTone(status)
  const label = kind === 'post' ? postStatusLabel(status) : submissionStatusLabel(status)
  return <span className={`portal-pill portal-pill-${tone}`}>{label}</span>
}
