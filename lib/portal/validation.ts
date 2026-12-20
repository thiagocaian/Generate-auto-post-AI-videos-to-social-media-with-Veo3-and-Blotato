import { z } from 'zod'
import { SUBMISSION_STATUSES } from './access'
import { TIKTOK_PRIVACY } from './tiktok'

export const PREFERRED_DAYS = ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'] as const

const fileSchema = z.object({
  clientKey: z.string().trim().min(1).max(80),
  name: z.string().trim().min(1).max(240),
  type: z.string().max(120),
  size: z.number().int().positive(),
})

export const submissionBodySchema = z.object({
  narrative: z.string().trim().min(10, 'Tell us a little more about the week.').max(4000),
  notes: z.string().trim().max(1000).optional(),
  preferredDays: z.array(z.enum(PREFERRED_DAYS)).max(7).optional(),
  files: z.array(fileSchema).max(12).optional(),
})

const privacyValues = TIKTOK_PRIVACY.map(option => option.value) as [
  (typeof TIKTOK_PRIVACY)[number]['value'],
  ...(typeof TIKTOK_PRIVACY)[number]['value'][],
]

export const tiktokBodySchema = z.object({
  privacy: z.enum(privacyValues),
  allowComment: z.boolean(),
  allowDuet: z.boolean(),
  allowStitch: z.boolean(),
  commercial: z.boolean(),
  brandOrganic: z.boolean(),
  brandedContent: z.boolean(),
  consent: z.boolean(),
})

export const postReviewSchema = z.discriminatedUnion('action', [
  z.object({
    action: z.literal('approve'),
    tiktok: tiktokBodySchema.optional(),
  }),
  z.object({
    action: z.literal('changes'),
    feedback: z.string().trim().min(5, 'Say what you would like changed.').max(2000),
  }),
])

export const submissionStatusSchema = z.object({
  submissionId: z.string().uuid(),
  status: z.enum(SUBMISSION_STATUSES),
})

export const downloadBodySchema = z.object({
  mediaId: z.string().uuid(),
})
