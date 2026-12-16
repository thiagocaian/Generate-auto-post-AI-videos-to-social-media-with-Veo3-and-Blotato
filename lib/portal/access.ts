import { PORTAL_BUCKET } from './files'

export const SUBMISSION_STATUSES = ['received', 'in_review', 'scheduled', 'published'] as const
export type SubmissionStatus = (typeof SUBMISSION_STATUSES)[number]

export const POST_STATUSES = ['draft', 'changes_requested', 'approved', 'published'] as const
export type PostStatus = (typeof POST_STATUSES)[number]

const EDITABLE_SUBMISSION = new Set<SubmissionStatus>(['received', 'in_review'])

/** Mirrors content_submissions / media / scheduled_posts SELECT policies. */
export function clientCanReadRow(viewerId: string | null | undefined, rowClientId: string): boolean {
  return Boolean(viewerId) && viewerId === rowClientId
}

export function submissionEditable(status: string): boolean {
  return EDITABLE_SUBMISSION.has(status as SubmissionStatus)
}

export function isSubmissionStatus(value: string): value is SubmissionStatus {
  return (SUBMISSION_STATUSES as readonly string[]).includes(value)
}

/**
 * Object keys are `{clientId}/{submissionId}/{file}`.
 * The storage policy allows the first folder to equal auth.uid() only.
 */
export function storagePathOwnedBy(clientId: string, storagePath: string): boolean {
  if (!clientId || !storagePath) return false
  if (storagePath.startsWith('/') || storagePath.includes('\\') || storagePath.includes('..')) return false
  if (storagePath.includes('//')) return false
  const parts = storagePath.split('/')
  if (parts.length < 3) return false
  if (parts.some(part => part.length === 0)) return false
  return parts[0] === clientId
}

export function storageObjectAllowed(input: { clientId: string; bucket: string; storagePath: string }): boolean {
  return input.bucket === PORTAL_BUCKET && storagePathOwnedBy(input.clientId, input.storagePath)
}

export function clientMaySetPostStatus(current: string, next: string): boolean {
  if (current === 'published' || next === 'published' || next === 'draft') return false
  if (next !== 'approved' && next !== 'changes_requested') return false
  return current === 'draft' || current === 'changes_requested' || current === 'approved'
}

export function downloadDecision(input: {
  isAdmin: boolean
  media: { clientId: string; storagePath: string } | null
}): { ok: true; path: string } | { ok: false; status: 403 | 404; error: string } {
  if (!input.isAdmin) return { ok: false, status: 403, error: 'Forbidden' }
  if (!input.media || !storagePathOwnedBy(input.media.clientId, input.media.storagePath)) {
    return { ok: false, status: 404, error: 'File not found' }
  }
  return { ok: true, path: input.media.storagePath }
}

export function isMissingPortalSchema(error: { code?: string; message?: string } | null | undefined): boolean {
  if (!error) return false
  if (error.code === '42P01' || error.code === 'PGRST205') return true
  const message = (error.message ?? '').toLowerCase()
  return message.includes('schema cache') || (message.includes('does not exist') && message.includes('content_'))
}

export function readCompanyName(member: unknown): string | null {
  if (!member || typeof member !== 'object') return null
  const companies = (member as { companies?: unknown }).companies
  const row = Array.isArray(companies) ? companies[0] : companies
  if (!row || typeof row !== 'object' || !('name' in row)) return null
  const name = (row as { name?: unknown }).name
  return typeof name === 'string' && name.trim() ? name.trim() : null
}
