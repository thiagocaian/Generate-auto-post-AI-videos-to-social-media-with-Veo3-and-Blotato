import type { PortalMedia, PortalPlatform, PortalPost, PortalSubmission } from './types'

const PLATFORMS = new Set<PortalPlatform>(['tiktok', 'instagram', 'facebook'])

export function mapPlatforms(value: unknown): PortalPlatform[] {
  if (!Array.isArray(value)) return []
  return value.filter((item): item is PortalPlatform => typeof item === 'string' && PLATFORMS.has(item as PortalPlatform))
}

export function mapPost(row: {
  id: string
  is_sample?: boolean | null
  caption: string
  hashtags?: string[] | null
  platforms: unknown
  status: PortalPost['status']
  scheduled_for?: string | null
  preview_label?: string | null
  preview_path?: string | null
  client_feedback?: string | null
}): PortalPost | null {
  const platforms = mapPlatforms(row.platforms)
  if (platforms.length === 0) return null
  return {
    id: row.id,
    sample: Boolean(row.is_sample),
    caption: row.caption,
    hashtags: Array.isArray(row.hashtags) ? row.hashtags : [],
    platforms,
    status: row.status,
    scheduledFor: row.scheduled_for ?? null,
    previewLabel: row.preview_label?.trim() || 'Draft',
    previewPath: row.preview_path ?? null,
    feedback: row.client_feedback ?? null,
  }
}

export function mapMedia(row: {
  id: string
  file_name: string
  mime_type: string
  size_bytes: number
  kind: string
  storage_path: string
}): PortalMedia | null {
  if (row.kind !== 'image' && row.kind !== 'video') return null
  return {
    id: row.id,
    fileName: row.file_name,
    mimeType: row.mime_type,
    sizeBytes: row.size_bytes,
    kind: row.kind,
    storagePath: row.storage_path,
  }
}

export function mapSubmission(row: {
  id: string
  week_start: string
  narrative: string
  notes?: string | null
  preferred_days?: string[] | null
  status: string
  created_at: string
}, media: PortalMedia[]): PortalSubmission {
  return {
    id: row.id,
    weekStart: row.week_start,
    narrative: row.narrative,
    notes: row.notes ?? '',
    preferredDays: Array.isArray(row.preferred_days) ? row.preferred_days : [],
    status: row.status,
    createdAt: row.created_at,
    media,
  }
}
