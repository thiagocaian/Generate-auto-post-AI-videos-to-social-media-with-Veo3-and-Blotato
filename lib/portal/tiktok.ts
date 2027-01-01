export const TIKTOK_PRIVACY = [
  { value: 'public', label: 'Public' },
  { value: 'friends', label: 'Friends' },
  { value: 'followers', label: 'Followers' },
  { value: 'only_me', label: 'Only me' },
] as const

export type TikTokPrivacy = (typeof TIKTOK_PRIVACY)[number]['value']

export type TikTokSettings = {
  privacy: '' | TikTokPrivacy
  allowComment: boolean
  allowDuet: boolean
  allowStitch: boolean
  commercial: boolean
  brandOrganic: boolean
  brandedContent: boolean
  consent: boolean
}

/** No privacy is selected. Interaction and commercial switches start off. */
export function defaultTikTokSettings(): TikTokSettings {
  return {
    privacy: '',
    allowComment: false,
    allowDuet: false,
    allowStitch: false,
    commercial: false,
    brandOrganic: false,
    brandedContent: false,
    consent: false,
  }
}

export function tiktokConsentText(settings: Pick<TikTokSettings, 'commercial' | 'brandedContent'>): string {
  if (settings.commercial && settings.brandedContent) {
    return "By posting, you agree to TikTok's Branded Content Policy and Music Usage Confirmation."
  }
  return "By posting, you agree to TikTok's Music Usage Confirmation."
}

const PRIVACY_VALUES = new Set<string>(TIKTOK_PRIVACY.map(option => option.value))

export function tiktokApprovalErrors(settings: TikTokSettings): string[] {
  const errors: string[] = []
  if (!PRIVACY_VALUES.has(settings.privacy)) errors.push('Choose who can view this TikTok.')
  if (settings.commercial && !settings.brandOrganic && !settings.brandedContent) {
    errors.push('Choose a commercial content type.')
  }
  if (!settings.commercial && (settings.brandOrganic || settings.brandedContent)) {
    errors.push('Turn on commercial disclosure before choosing a content type.')
  }
  if (settings.brandedContent && settings.privacy === 'only_me') {
    errors.push('Branded content cannot be set to Only me.')
  }
  if (!settings.consent) errors.push('Confirm the consent statement before approving.')
  return errors
}

export type TikTokCreator =
  | { mode: 'connected'; nickname: string; avatarUrl: string | null }
  | { mode: 'example'; nickname: string; avatarUrl: string | null }
  | { mode: 'missing' }

export function tiktokCreatorDisplay(input: {
  sample: boolean
  connected: boolean
  nickname?: string | null
  avatarUrl?: string | null
}): TikTokCreator {
  if (input.connected && input.nickname?.trim()) {
    return { mode: 'connected', nickname: input.nickname.trim(), avatarUrl: input.avatarUrl ?? null }
  }
  if (input.sample) {
    return { mode: 'example', nickname: 'Harbour & Co', avatarUrl: null }
  }
  return { mode: 'missing' }
}
