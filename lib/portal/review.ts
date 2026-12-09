import { clientMaySetPostStatus } from './access'
import { emptyTikTokForStorage, tiktokColumns } from './samples'
import type { TikTokSettings } from './tiktok'
import { tiktokApprovalErrors } from './tiktok'
import type { PortalPlatform } from './types'

export type ReviewablePost = {
  status: string
  platforms: PortalPlatform[]
  sample: boolean
}

export function reviewDecision(input: {
  post: ReviewablePost | null
  action: 'approve' | 'changes'
  tiktok?: TikTokSettings
  feedback?: string
  reviewedAt: string
}): { ok: true; patch: Record<string, unknown> } | { ok: false; status: 400 | 404 | 409; error: string } {
  if (!input.post) return { ok: false, status: 404, error: 'Post not found' }
  if (input.post.sample) return { ok: false, status: 400, error: 'Example posts are not saved.' }

  if (input.action === 'changes') {
    if (!clientMaySetPostStatus(input.post.status, 'changes_requested')) {
      return { ok: false, status: 409, error: 'This post can no longer be changed.' }
    }
    const feedback = input.feedback?.trim() ?? ''
    if (feedback.length < 5) return { ok: false, status: 400, error: 'Say what you would like changed.' }
    return {
      ok: true,
      patch: {
        status: 'changes_requested',
        client_feedback: feedback,
        reviewed_at: input.reviewedAt,
      },
    }
  }

  if (!clientMaySetPostStatus(input.post.status, 'approved')) {
    return { ok: false, status: 409, error: 'This post can no longer be approved.' }
  }

  const targetsTikTok = input.post.platforms.includes('tiktok')
  if (targetsTikTok) {
    if (!input.tiktok) return { ok: false, status: 400, error: 'Choose the TikTok settings before approving.' }
    const errors = tiktokApprovalErrors(input.tiktok)
    if (errors.length > 0) return { ok: false, status: 400, error: errors[0] }
    return {
      ok: true,
      patch: {
        status: 'approved',
        client_feedback: null,
        reviewed_at: input.reviewedAt,
        ...tiktokColumns(input.tiktok),
      },
    }
  }

  return {
    ok: true,
    patch: {
      status: 'approved',
      client_feedback: null,
      reviewed_at: input.reviewedAt,
      ...emptyTikTokForStorage(),
    },
  }
}

export function buildStoragePath(clientId: string, submissionId: string, ext: string, objectId: string): string {
  return `${clientId}/${submissionId}/${objectId}.${ext}`
}
