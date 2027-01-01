import { readFileSync } from 'node:fs'
import path from 'node:path'
import { describe, expect, it } from 'vitest'
import {
  clientCanReadRow,
  clientMaySetPostStatus,
  downloadDecision,
  isMissingPortalSchema,
  readCompanyName,
  storageObjectAllowed,
  storagePathOwnedBy,
  submissionEditable,
} from './access'
import { buildStoragePath, reviewDecision } from './review'
import { defaultTikTokSettings, tiktokApprovalErrors, tiktokConsentText, tiktokCreatorDisplay } from './tiktok'
import { weekStartISO, formatWeekLabel } from './week'

const root = path.resolve(__dirname, '../..')
const migration = readFileSync(path.join(root, 'supabase/migrations/20261209120000_client_portal.sql'), 'utf8')
const executableSql = migration.replace(/--.*$/gm, '')

describe('portal row access', () => {
  const client = '11111111-1111-4111-8111-111111111111'
  const other = '22222222-2222-4222-8222-222222222222'

  it('lets a client read only their own rows', () => {
    expect(clientCanReadRow(client, client)).toBe(true)
    expect(clientCanReadRow(client, other)).toBe(false)
    expect(clientCanReadRow(null, client)).toBe(false)
    expect(clientCanReadRow(undefined, client)).toBe(false)
    expect(clientCanReadRow('', client)).toBe(false)
  })

  it('keeps storage keys inside the client folder', () => {
    const path = buildStoragePath(client, 'submission', 'jpg', 'file')
    expect(path).toBe(`${client}/submission/file.jpg`)
    expect(storagePathOwnedBy(client, path)).toBe(true)
    expect(storagePathOwnedBy(other, path)).toBe(false)
    expect(storagePathOwnedBy(client, `${other}/submission/file.jpg`)).toBe(false)
    expect(storagePathOwnedBy(client, `${client}/../${other}/file.jpg`)).toBe(false)
    expect(storagePathOwnedBy(client, `/${client}/submission/file.jpg`)).toBe(false)
    expect(storagePathOwnedBy(client, `${client}/file.jpg`)).toBe(false)
    expect(storageObjectAllowed({ clientId: client, bucket: 'client-content', storagePath: path })).toBe(true)
    expect(storageObjectAllowed({ clientId: client, bucket: 'marketing-uploads', storagePath: path })).toBe(false)
  })

  it('issues a signed download only to staff, and only for the stored path', () => {
    const media = { clientId: client, storagePath: `${client}/submission/file.jpg` }
    expect(downloadDecision({ isAdmin: false, media })).toMatchObject({ ok: false, status: 403 })
    expect(downloadDecision({ isAdmin: true, media: null })).toMatchObject({ ok: false, status: 404 })
    expect(downloadDecision({ isAdmin: true, media: { clientId: client, storagePath: `${other}/x/y.jpg` } })).toMatchObject({ status: 404 })
    expect(downloadDecision({ isAdmin: true, media })).toEqual({ ok: true, path: media.storagePath })
  })

  it('locks a submission once Cytron has scheduled it, and blocks client publishing', () => {
    expect(submissionEditable('received')).toBe(true)
    expect(submissionEditable('in_review')).toBe(true)
    expect(submissionEditable('scheduled')).toBe(false)
    expect(submissionEditable('published')).toBe(false)
    expect(clientMaySetPostStatus('draft', 'approved')).toBe(true)
    expect(clientMaySetPostStatus('draft', 'published')).toBe(false)
    expect(clientMaySetPostStatus('published', 'approved')).toBe(false)
    expect(clientMaySetPostStatus('approved', 'draft')).toBe(false)
  })

  it('reads the company name without assuming the join shape', () => {
    expect(readCompanyName({ companies: { name: '  Harbour  ' } })).toBe('Harbour')
    expect(readCompanyName({ companies: [{ name: 'Harbour' }] })).toBe('Harbour')
    expect(readCompanyName({ companies: null })).toBe(null)
    expect(readCompanyName(null)).toBe(null)
  })

  it('treats a missing portal table as not set up yet', () => {
    expect(isMissingPortalSchema({ code: 'PGRST205', message: 'schema cache' })).toBe(true)
    expect(isMissingPortalSchema({ code: '42P01', message: 'relation content_submissions does not exist' })).toBe(true)
    expect(isMissingPortalSchema({ message: 'permission denied' })).toBe(false)
    expect(isMissingPortalSchema(null)).toBe(false)
  })
})

describe('TikTok approval rules', () => {
  it('starts with no privacy and with every interaction off', () => {
    const settings = defaultTikTokSettings()
    expect(settings.privacy).toBe('')
    expect(settings.allowComment).toBe(false)
    expect(settings.allowDuet).toBe(false)
    expect(settings.allowStitch).toBe(false)
    expect(settings.commercial).toBe(false)
    expect(settings.consent).toBe(false)
    expect(tiktokApprovalErrors(settings).length).toBeGreaterThan(0)
  })

  it('requires privacy, consent, and a commercial type when disclosure is on', () => {
    const settings = {
      ...defaultTikTokSettings(),
      privacy: 'public' as const,
      consent: true,
      commercial: true,
    }
    expect(tiktokApprovalErrors(settings)).toContain('Choose a commercial content type.')
    expect(tiktokApprovalErrors({ ...settings, brandOrganic: true })).toEqual([])
    expect(tiktokApprovalErrors({
      ...settings,
      brandedContent: true,
      privacy: 'only_me',
    })).toContain('Branded content cannot be set to Only me.')
  })

  it('changes the consent sentence when branded content is selected', () => {
    expect(tiktokConsentText({ commercial: false, brandedContent: false })).toMatch(/Music Usage Confirmation/)
    expect(tiktokConsentText({ commercial: true, brandedContent: true })).toMatch(/Branded Content Policy/)
  })

  it('shows an example creator only on example posts, never a pretend live account', () => {
    expect(tiktokCreatorDisplay({ sample: true, connected: false }).mode).toBe('example')
    expect(tiktokCreatorDisplay({ sample: false, connected: false }).mode).toBe('missing')
    expect(tiktokCreatorDisplay({ sample: false, connected: true, nickname: 'Cafe' })).toMatchObject({
      mode: 'connected',
      nickname: 'Cafe',
    })
  })

  it('refuses to approve an example or a TikTok draft that skipped the form', () => {
    const reviewedAt = '2026-12-09T00:00:00.000Z'
    expect(reviewDecision({
      post: { status: 'draft', platforms: ['tiktok'], sample: true },
      action: 'approve',
      reviewedAt,
    })).toMatchObject({ ok: false, status: 400 })

    expect(reviewDecision({
      post: { status: 'draft', platforms: ['tiktok'], sample: false },
      action: 'approve',
      reviewedAt,
    })).toMatchObject({ ok: false, error: 'Choose the TikTok settings before approving.' })

    const approved = reviewDecision({
      post: { status: 'draft', platforms: ['instagram'], sample: false },
      action: 'approve',
      reviewedAt,
    })
    expect(approved.ok).toBe(true)
    if (approved.ok) {
      expect(approved.patch.status).toBe('approved')
      expect(approved.patch.tiktok_allow_comment).toBe(false)
      expect(approved.patch.tiktok_privacy).toBe(null)
      expect(approved.patch).not.toHaveProperty('caption')
    }
  })

  it('stores TikTok choices only after the form is complete, and does not publish', () => {
    const decision = reviewDecision({
      post: { status: 'draft', platforms: ['tiktok', 'instagram'], sample: false },
      action: 'approve',
      reviewedAt: '2026-12-09T00:00:00.000Z',
      tiktok: {
        ...defaultTikTokSettings(),
        privacy: 'friends',
        consent: true,
      },
    })
    expect(decision.ok).toBe(true)
    if (decision.ok) {
      expect(decision.patch).toMatchObject({
        status: 'approved',
        tiktok_privacy: 'friends',
        tiktok_allow_comment: false,
        tiktok_allow_duet: false,
        tiktok_allow_stitch: false,
        tiktok_consent: true,
      })
      expect(decision.patch.status).not.toBe('published')
    }
  })
})

describe('portal week', () => {
  it('uses the Monday of the Brisbane week', () => {
    expect(weekStartISO(new Date('2026-12-09T00:00:00Z'))).toBe('2026-12-07')
    expect(weekStartISO(new Date('2026-12-06T13:00:00Z'))).toBe('2026-11-30')
    expect(formatWeekLabel('2026-12-07')).toBe('Week of 7 December 2026')
  })
})

describe('portal migration contract', () => {
  it('enables and forces row level security on every new table', () => {
    for (const table of ['content_submissions', 'content_submission_media', 'scheduled_posts']) {
      expect(executableSql).toContain(`alter table public.${table} enable row level security`)
      expect(executableSql).toContain(`alter table public.${table} force row level security`)
    }
  })

  it('scopes client policies to auth.uid() and never to user metadata', () => {
    expect(executableSql).toContain('client_id = (select auth.uid())')
    expect(executableSql).toContain("(storage.foldername(name))[1] = (select auth.uid())::text")
    expect(executableSql.toLowerCase()).not.toContain('user_metadata')
    expect(executableSql.toLowerCase()).not.toContain('auth.role()')
    expect(executableSql).not.toMatch(/grant [^;]* to anon/i)
    expect(executableSql).toContain('revoke all on table public.content_submissions from public, anon')
  })

  it('creates a private bucket and leaves interaction switches off by default', () => {
    expect(executableSql).toContain("'client-content'")
    expect(executableSql).toContain('public = false')
    expect(executableSql).toContain('tiktok_allow_comment boolean not null default false')
    expect(executableSql).toContain('tiktok_allow_duet boolean not null default false')
    expect(executableSql).toContain('tiktok_allow_stitch boolean not null default false')
    expect(executableSql).toContain('tiktok_commercial boolean not null default false')
    expect(executableSql).not.toMatch(/^\s*insert into public\.scheduled_posts/im)
  })

  it('keeps the optional seed commented out', () => {
    const seed = readFileSync(path.join(root, 'supabase/seeds/client_portal_examples.sql'), 'utf8')
    const live = seed.replace(/--.*$/gm, '').trim()
    expect(live).toBe('')
    expect(seed).toContain('Example:')
    expect(seed).toContain('is_sample')
  })
})
