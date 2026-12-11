'use client'

import { useEffect, useState } from 'react'
import { platformLabel, postStatusLabel } from '@/lib/portal/labels'
import { PORTAL_BUCKET } from '@/lib/portal/files'
import {
  TIKTOK_PRIVACY,
  defaultTikTokSettings,
  tiktokApprovalErrors,
  tiktokConsentText,
  tiktokCreatorDisplay,
  type TikTokSettings,
} from '@/lib/portal/tiktok'
import type { PortalPost } from '@/lib/portal/types'
import { usePortal } from './provider'
import { cardClass, examplePill, eyebrowClass, fieldClass, labelClass, mutedClass, primaryBtn, secondaryBtn } from './styles'

export function PostsView() {
  const { home, loading, error, reload } = usePortal()
  if (loading) return <p className={mutedClass}>Loading posts…</p>
  if (error || !home) return <p className={mutedClass}>{error || 'Could not load posts.'}</p>

  return (
    <div className="space-y-6">
      <div>
        <p className={eyebrowClass}>Approval</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight">Posts for approval</h1>
        <p className={`mt-2 max-w-2xl ${mutedClass}`}>
          Review the caption, hashtags, and where it will go. Approving tells Cytron the draft is ready. Nothing is published from this screen.
        </p>
      </div>
      {home.usingExamples && (
        <p className={`${cardClass} ${mutedClass}`}>
          <span className={`${examplePill} mr-2`}>Example</span>
          These posts are samples. You can try the approval form. Nothing is saved or published.
        </p>
      )}
      <div className="space-y-5">
        {home.posts.map(post => (
          <PostCard key={post.id} post={post} onSaved={() => void reload()} />
        ))}
      </div>
    </div>
  )
}

function PostCard({ post, onSaved }: { post: PortalPost; onSaved: () => void }) {
  const [settings, setSettings] = useState<TikTokSettings>(defaultTikTokSettings)
  const [feedback, setFeedback] = useState('')
  const [asking, setAsking] = useState(false)
  const [message, setMessage] = useState<string | null>(null)
  const [busy, setBusy] = useState(false)
  const targetsTikTok = post.platforms.includes('tiktok')
  const creator = tiktokCreatorDisplay({ sample: post.sample, connected: false })
  const locked = post.status === 'published'

  async function approve() {
    setMessage(null)
    if (targetsTikTok) {
      const errors = tiktokApprovalErrors(settings)
      if (errors.length) {
        setMessage(errors[0])
        return
      }
    }
    if (post.sample) {
      setMessage('This is an example, so nothing was saved or published.')
      return
    }
    setBusy(true)
    const response = await fetch(`/api/portal/posts/${post.id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        action: 'approve',
        tiktok: targetsTikTok ? settings : undefined,
      }),
    })
    const body = await response.json().catch(() => null)
    setBusy(false)
    if (!response.ok) {
      setMessage(typeof body?.error === 'string' ? body.error : 'Could not save your approval.')
      return
    }
    setMessage('Approved. Cytron will take it from here. Nothing was published from this screen.')
    onSaved()
  }

  async function requestChanges() {
    setMessage(null)
    if (feedback.trim().length < 5) {
      setMessage('Say what you would like changed.')
      return
    }
    if (post.sample) {
      setMessage('This is an example, so the note was not saved.')
      return
    }
    setBusy(true)
    const response = await fetch(`/api/portal/posts/${post.id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: 'changes', feedback }),
    })
    const body = await response.json().catch(() => null)
    setBusy(false)
    if (!response.ok) {
      setMessage(typeof body?.error === 'string' ? body.error : 'Could not send that note.')
      return
    }
    setMessage('Sent. Cytron will revise this draft.')
    setAsking(false)
    onSaved()
  }

  return (
    <article className={cardClass}>
      <div className="flex flex-wrap items-center gap-2">
        {post.sample && <span className={examplePill}>Example</span>}
        <span className="text-xs font-semibold uppercase tracking-wide text-[#5c6178]">{postStatusLabel(post.status)}</span>
      </div>
      <MediaPreview post={post} />
      <p className="mt-4 text-base font-medium text-[#0f1222]">{post.caption}</p>
      {post.hashtags.length > 0 && (
        <p className={`mt-2 ${mutedClass}`}>{post.hashtags.map(tag => `#${tag.replace(/^#/, '')}`).join(' ')}</p>
      )}
      <p className="mt-3 text-sm font-semibold text-[#3f37a2]">{post.platforms.map(platformLabel).join(' · ')}</p>
      {post.feedback && <p className={`mt-3 ${mutedClass}`}>Your note: {post.feedback}</p>}

      {targetsTikTok && !locked && (
        <TikTokFields idPrefix={post.id} settings={settings} onChange={setSettings} creator={creator} sample={post.sample} />
      )}

      {message && <p className={`mt-4 ${mutedClass}`} role="status">{message}</p>}

      {!locked && (
        <div className="mt-5 flex flex-wrap gap-3">
          <button type="button" className={primaryBtn} disabled={busy} onClick={() => void approve()}>
            Approve
          </button>
          <button type="button" className={secondaryBtn} disabled={busy} onClick={() => setAsking(open => !open)}>
            Request changes
          </button>
        </div>
      )}
      {asking && !locked && (
        <div className="mt-4">
          <label className={labelClass} htmlFor={`feedback-${post.id}`}>What should change?</label>
          <textarea
            id={`feedback-${post.id}`}
            className={`${fieldClass} min-h-24`}
            value={feedback}
            onChange={event => setFeedback(event.target.value)}
            maxLength={2000}
          />
          <button type="button" className={`${primaryBtn} mt-3`} disabled={busy} onClick={() => void requestChanges()}>
            Send note
          </button>
        </div>
      )}
    </article>
  )
}

function MediaPreview({ post }: { post: PortalPost }) {
  const [url, setUrl] = useState<string | null>(null)
  useEffect(() => {
    if (!post.previewPath || post.sample) return
    let cancelled = false
    void import('@/lib/supabase').then(({ supabase }) =>
      supabase.storage.from(PORTAL_BUCKET).createSignedUrl(post.previewPath as string, 60)
    ).then(result => {
      if (!cancelled && result.data?.signedUrl) setUrl(result.data.signedUrl)
    }).catch(() => undefined)
    return () => { cancelled = true }
  }, [post.previewPath, post.sample])

  const ext = post.previewPath?.split('.').pop()?.toLowerCase()
  const video = ext === 'mp4' || ext === 'mov'
  return (
    <div className="mt-4 overflow-hidden rounded-xl bg-[#0B1020]">
      {url && video && <video src={url} controls className="max-h-80 w-full" />}
      {url && !video && (
        // Signed private preview. next/image cannot take a short-lived URL host.
        // eslint-disable-next-line @next/next/no-img-element
        <img src={url} alt={post.previewLabel} className="max-h-80 w-full object-cover" />
      )}
      {!url && (
        <div className="flex min-h-40 items-end p-4">
          <p className="text-sm font-semibold text-[#C9CAFF]">{post.previewLabel}</p>
        </div>
      )}
    </div>
  )
}

function TikTokFields({
  idPrefix,
  settings,
  onChange,
  creator,
  sample,
}: {
  idPrefix: string
  settings: TikTokSettings
  onChange: (next: TikTokSettings) => void
  creator: ReturnType<typeof tiktokCreatorDisplay>
  sample: boolean
}) {
  const consent = tiktokConsentText(settings)
  function patch(partial: Partial<TikTokSettings>) {
    onChange({ ...settings, ...partial })
  }

  return (
    <fieldset className="mt-5 space-y-4 rounded-xl border border-[#e7e6f0] bg-[#f6f5ff] p-4">
      <legend className="px-1 text-sm font-semibold">TikTok settings</legend>
      <div className="flex items-center gap-3">
        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#0B1020] text-sm font-semibold text-white" aria-hidden="true">
          {creator.mode === 'missing' ? '?' : initials(creator.nickname)}
        </span>
        <div>
          {creator.mode === 'connected' && <p className="text-sm font-semibold">Posting as {creator.nickname}</p>}
          {creator.mode === 'example' && (
            <>
              <p className="text-sm font-semibold">Posting as {creator.nickname}</p>
              <p className="text-xs text-[#5c6178]">{sample ? 'Example account. Not a live connection.' : 'Example'}</p>
            </>
          )}
          {creator.mode === 'missing' && (
            <>
              <p className="text-sm font-semibold">TikTok is not connected yet</p>
              <p className="text-xs text-[#5c6178]">When the account is connected, the nickname and photo will show here.</p>
            </>
          )}
        </div>
      </div>

      <label className={labelClass} htmlFor={`${idPrefix}-privacy`}>Who can view this</label>
      <select
        id={`${idPrefix}-privacy`}
        className={fieldClass}
        value={settings.privacy}
        onChange={event => patch({ privacy: event.target.value as TikTokSettings['privacy'] })}
      >
        <option value="">Select privacy</option>
        {TIKTOK_PRIVACY.map(option => (
          <option key={option.value} value={option.value}>{option.label}</option>
        ))}
      </select>

      <div className="space-y-2">
        <Toggle label="Allow comment" checked={settings.allowComment} onChange={allowComment => patch({ allowComment })} />
        <Toggle label="Allow Duet" checked={settings.allowDuet} onChange={allowDuet => patch({ allowDuet })} />
        <Toggle label="Allow Stitch" checked={settings.allowStitch} onChange={allowStitch => patch({ allowStitch })} />
      </div>
      <p className="text-xs text-[#5c6178]">Comments, Duet, and Stitch stay off until you turn them on.</p>

      <Toggle
        label="Disclose commercial content"
        checked={settings.commercial}
        onChange={commercial => patch({
          commercial,
          brandOrganic: commercial ? settings.brandOrganic : false,
          brandedContent: commercial ? settings.brandedContent : false,
        })}
      />
      {settings.commercial && (
        <div className="space-y-2 pl-1">
          <Toggle label="Your brand" checked={settings.brandOrganic} onChange={brandOrganic => patch({ brandOrganic })} />
          <p className="text-xs text-[#5c6178]">You are promoting yourself or your own business.</p>
          <Toggle label="Branded content" checked={settings.brandedContent} onChange={brandedContent => patch({ brandedContent })} />
          <p className="text-xs text-[#5c6178]">You are promoting another brand, or this is a paid partnership. This cannot be set to Only me.</p>
        </div>
      )}

      <label className="flex items-start gap-3 text-sm leading-relaxed">
        <input
          type="checkbox"
          className="mt-1"
          checked={settings.consent}
          onChange={event => patch({ consent: event.target.checked })}
        />
        <span>
          {consent}{' '}
          <a className="font-semibold text-[#3f37a2]" href="https://www.tiktok.com/legal/page/global/music-usage-confirmation/en" target="_blank" rel="noreferrer">Music Usage Confirmation</a>
          {settings.commercial && settings.brandedContent && (
            <>
              {' · '}
              <a className="font-semibold text-[#3f37a2]" href="https://www.tiktok.com/legal/page/global/bc-policy/en" target="_blank" rel="noreferrer">Branded Content Policy</a>
            </>
          )}
        </span>
      </label>
    </fieldset>
  )
}

function Toggle({ label, checked, onChange }: { label: string; checked: boolean; onChange: (next: boolean) => void }) {
  return (
    <label className="flex min-h-11 items-center gap-3 text-sm font-medium">
      <input type="checkbox" checked={checked} onChange={event => onChange(event.target.checked)} />
      {label}
    </label>
  )
}

function initials(name: string) {
  return name.split(/\s+/).slice(0, 2).map(part => part[0]?.toUpperCase() ?? '').join('') || '?'
}
