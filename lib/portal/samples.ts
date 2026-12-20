import type { TikTokSettings } from './tiktok'
import type { PortalPost } from './types'

export type { PortalPost }

export const SAMPLE_POSTS: PortalPost[] = [
  {
    id: 'sample-week-tiktok',
    sample: true,
    caption: 'Example: Monday at the counter, and the lunch special is back this week.',
    hashtags: ['Example', 'SampleOnly'],
    platforms: ['tiktok', 'instagram'],
    status: 'draft',
    scheduledFor: null,
    previewLabel: 'Example photo of the shop counter',
    previewPath: null,
    feedback: null,
  },
  {
    id: 'sample-week-instagram',
    sample: true,
    caption: 'Example: A short clip from Thursday’s workshop, saved for the weekend.',
    hashtags: ['Example'],
    platforms: ['instagram'],
    status: 'draft',
    scheduledFor: null,
    previewLabel: 'Example video still',
    previewPath: null,
    feedback: null,
  },
  {
    id: 'sample-week-facebook',
    sample: true,
    caption: 'Example: This weekend’s offer, written as a Facebook and Instagram post.',
    hashtags: ['Example'],
    platforms: ['facebook', 'instagram'],
    status: 'approved',
    scheduledFor: null,
    previewLabel: 'Example offer card',
    previewPath: null,
    feedback: null,
  },
]

export const SAMPLE_MONTH = {
  example: true as const,
  label: 'November 2026',
  postsPublished: 12,
  views: 18420,
  posts: [
    { title: 'Example: Monday lunch special', platforms: 'Instagram, TikTok', views: 4200 },
    { title: 'Example: Thursday workshop', platforms: 'Instagram', views: 3100 },
    { title: 'Example: Weekend offer', platforms: 'Facebook, Instagram', views: 5600 },
  ],
}

export const SAMPLE_TIKTOK_SETTINGS_NOTE =
  'Example account — not a live connection. Nothing on this screen is published.'

export function isSamplePostId(id: string): boolean {
  return id.startsWith('sample-')
}

export function emptyTikTokForStorage(): {
  tiktok_privacy: string | null
  tiktok_allow_comment: boolean
  tiktok_allow_duet: boolean
  tiktok_allow_stitch: boolean
  tiktok_commercial: boolean
  tiktok_brand_organic: boolean
  tiktok_branded_content: boolean
  tiktok_consent: boolean
} {
  return {
    tiktok_privacy: null,
    tiktok_allow_comment: false,
    tiktok_allow_duet: false,
    tiktok_allow_stitch: false,
    tiktok_commercial: false,
    tiktok_brand_organic: false,
    tiktok_branded_content: false,
    tiktok_consent: false,
  }
}

export function tiktokColumns(settings: TikTokSettings) {
  return {
    tiktok_privacy: settings.privacy || null,
    tiktok_allow_comment: settings.allowComment,
    tiktok_allow_duet: settings.allowDuet,
    tiktok_allow_stitch: settings.allowStitch,
    tiktok_commercial: settings.commercial,
    tiktok_brand_organic: settings.commercial && settings.brandOrganic,
    tiktok_branded_content: settings.commercial && settings.brandedContent,
    tiktok_consent: settings.consent,
  }
}
