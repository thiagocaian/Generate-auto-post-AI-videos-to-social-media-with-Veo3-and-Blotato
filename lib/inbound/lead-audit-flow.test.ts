import { randomUUID } from 'node:crypto'
import { afterEach, beforeEach, describe, expect, it, vi, type MockInstance } from 'vitest'
import { hashIp } from '@/lib/ip-hash'
import { createRateLimiter, PUBLIC_RATE_LIMIT, PUBLIC_RATE_WINDOW_MS } from '@/lib/rate-limit'
import { brisbaneDay } from '@/lib/validation/lead-audit'
import { normalizeBusinessName, normalizeEmail } from '@/lib/validation/lead-audit-limit'
import { logRoute } from './log'
import { processLeadAudit, SERVICE_UNAVAILABLE } from './process-lead-audit'
import { StorageError, type InboundRepository, type LeadInsert } from './repository'

const { send } = vi.hoisted(() => ({
  send: vi.fn(),
}))

vi.mock('resend', () => ({
  Resend: class Resend {
    emails = { send }
  },
}))

const MAIL_KEYS = ['RESEND_API_KEY', 'RESEND_FROM_ADDRESS', 'CYTRON_NOTIFY_EMAIL'] as const
const previousMailEnv = Object.fromEntries(MAIL_KEYS.map(key => [key, process.env[key]]))
const INTERNAL_TO = 'notify@example.com'

function restoreMailEnv() {
  for (const key of MAIL_KEYS) {
    const value = previousMailEnv[key]
    if (value === undefined) delete process.env[key]
    else process.env[key] = value
  }
}

function useMailEnv() {
  process.env.RESEND_API_KEY = 're_test_key'
  process.env.RESEND_FROM_ADDRESS = 'CYTRON <hello@cytronai.com>'
  process.env.CYTRON_NOTIFY_EMAIL = INTERNAL_TO
}

let consoleError: MockInstance | undefined
let consoleWarn: MockInstance | undefined

const TENANT = '11111111-1111-4111-8111-111111111111'
const NOW = new Date('2026-11-10T02:00:00.000Z')
const IP = '203.0.113.44'

const draft = {
  score: 72,
  fit: 'high' as const,
  reasons: ['They described missed calls.'],
  questions: ['Who answers the phone?'],
  audit_title: 'Internal audit for Acme',
  audit_markdown: '## Internal\nMissed calls were stated by the lead.',
}

function payload(overrides: Record<string, unknown> = {}) {
  return {
    name: 'Jane Smith',
    businessName: 'Acme Plumbing Pty Ltd',
    email: 'jane@acme.com.au',
    phone: '0400000000',
    industry: 'Trades',
    website: 'https://acme.example',
    monthlyEnquiries: '40',
    responseProcess: 'We miss calls while on the tools.',
    preferredDate: '2026-11-12',
    preferredTime: '10:00 AM',
    consent: true,
    honeypot: '',
    ...overrides,
  }
}

function createRepo(seedRate = 0) {
  const leads: Array<LeadInsert & { id: string; email_normalized: string; company_normalized: string; score: number | null; fit: string | null; qualification_summary: string | null; qualification_json: unknown; created_at: string; status: string }> = []
  const drafts: Array<Record<string, unknown> & { id: string }> = []
  const activities: Array<Record<string, unknown> & { id: string; type: string; lead_id: string }> = []
  const workflows: Array<Record<string, unknown> & { id: string; tenant_id: string; status: string; step: string | null; error: string | null }> = []
  const rateKeys: string[] = []
  let rate = seedRate
  let forceUnique = false

  const repo: InboundRepository = {
    async tenantId() { return TENANT },
    async existsNormalized(column, value) {
      return leads.some(lead => lead.tenant_id === TENANT && lead[column] === value)
    },
    async consumeRate(key) {
      rateKeys.push(key)
      rate += 1
      return rate
    },
    async insertLead(row) {
      if (forceUnique) throw new StorageError('23505')
      const id = randomUUID()
      leads.push({ ...row, id, score: null, fit: null, qualification_summary: null, qualification_json: null, created_at: NOW.toISOString(), status: 'stored' })
      return { id }
    },
    async updateLead(id, tenantId, patch) {
      const lead = leads.find(item => item.id === id && item.tenant_id === tenantId)
      if (!lead) throw new StorageError('missing')
      Object.assign(lead, patch)
    },
    async insertDraft(row) {
      const id = randomUUID()
      drafts.push({ ...row, id })
      return { id }
    },
    async insertActivity(row) {
      const id = randomUUID()
      activities.push({ ...row, id, lead_id: row.lead_id, type: row.type })
      return { id }
    },
    async insertWorkflow(row) {
      const id = randomUUID()
      workflows.push({ ...row, id, error: null, step: row.step, status: row.status, tenant_id: row.tenant_id })
      return { id }
    },
    async updateWorkflow(id, tenantId, patch) {
      const row = workflows.find(item => item.id === id && item.tenant_id === tenantId)
      if (!row) throw new StorageError('missing')
      Object.assign(row, patch)
    },
    async listLeads() { return [] },
    async listDrafts() { return [] },
    async getLead() { return null },
    async listActivities() { return [] },
  }

  return { repo, leads, drafts, activities, workflows, rateKeys, setForceUnique(value: boolean) { forceUnique = value } }
}

async function submit(store: ReturnType<typeof createRepo>, overrides: Record<string, unknown> = {}, extra: {
  memoryAllow?: (ip: string) => boolean
  repo?: InboundRepository | null
  qualify?: () => Promise<{ ok: false; error: string } | { ok: true; data: typeof draft }>
  notify?: (text: string) => Promise<void>
  jsonOk?: boolean
  raw?: unknown
} = {}) {
  const alerts: string[] = []
  const seen: unknown[] = []
  const logs: string[] = []
  const result = await processLeadAudit({
    raw: extra.raw === undefined ? payload(overrides) : extra.raw,
    jsonOk: extra.jsonOk ?? true,
    ip: IP,
    userAgent: 'SecretBrowser/9',
    now: NOW,
    memoryAllow: extra.memoryAllow ?? (() => true),
    repo: extra.repo === undefined ? store.repo : extra.repo,
    model: 'gemini-test',
    qualify: async lead => {
      seen.push(lead)
      if (extra.qualify) return extra.qualify()
      return { ok: true, data: draft }
    },
    notify: extra.notify ?? (async text => { alerts.push(text) }),
    hashIp: value => hashIp(value, 'test-secret'),
    adminUrl: id => `https://preview.example/admin/audits/${id}`,
    log: (event, fields) => logs.push(JSON.stringify({ event, fields })),
  })
  return { result, alerts, seen, logs }
}

describe('POST /api/lead-audit flow', () => {
  beforeEach(() => {
    send.mockReset()
    send.mockResolvedValue({ data: { id: 'email_1' }, error: null })
    restoreMailEnv()
    consoleError = vi.spyOn(console, 'error').mockImplementation(() => {})
    consoleWarn = vi.spyOn(console, 'warn').mockImplementation(() => {})
  })

  afterEach(() => {
    consoleError?.mockRestore()
    consoleWarn?.mockRestore()
    restoreMailEnv()
  })

  it('T-01 rejects a missing or false consent and writes nothing', async () => {
    const store = createRepo()
    for (const raw of [payload({ consent: false }), payload({ consent: undefined }), payload({ consent: 'true' })]) {
      const { result } = await submit(store, {}, { raw })
      expect(result.status).toBe(400)
      expect(result.body).toEqual({ error: 'Consent is required.' })
    }
    expect(store.leads).toHaveLength(0)
    expect(store.drafts).toHaveLength(0)
    expect(store.activities).toHaveLength(0)
  })

  it('T-02 rejects a body that is not a JSON object', async () => {
    const store = createRepo()
    const missing = await submit(store, {}, { jsonOk: false, raw: undefined })
    expect(missing.result).toEqual({ status: 400, body: { error: 'Invalid JSON' } })
    const nulled = await submit(store, {}, { raw: null })
    expect(nulled.result.status).toBe(400)
    expect(store.leads).toHaveLength(0)
  })

  it('T-03 returns 422 for an invalid email, date, or time and writes nothing', async () => {
    const store = createRepo()
    const email = await submit(store, { email: 'not-an-email' })
    const date = await submit(store, { preferredDate: '2020-01-01' })
    const time = await submit(store, { preferredTime: '7:00 AM' })
    expect(email.result.status).toBe(422)
    expect(date.result).toMatchObject({ status: 422, body: { error: 'Choose a date in the next 14 days' } })
    expect(time.result.status).toBe(422)
    expect(store.leads).toHaveLength(0)
  })

  it('T-04 accepts a filled honeypot with the public success body and writes nothing', async () => {
    const store = createRepo()
    const { result, seen } = await submit(store, { honeypot: 'http://spam.test', email: 'not-an-email', consent: false })
    expect(result).toEqual({ status: 200, body: { success: true, emailSent: false } })
    expect(store.leads).toHaveLength(0)
    expect(store.drafts).toHaveLength(0)
    expect(store.activities).toHaveLength(0)
    expect(seen).toHaveLength(0)
  })

  it('T-05 blocks the fourth request in memory and again after a cold start', async () => {
    const warm = createRepo()
    const allow = createRateLimiter(PUBLIC_RATE_LIMIT, PUBLIC_RATE_WINDOW_MS)
    const statuses: number[] = []
    for (let i = 0; i < 4; i += 1) {
      const { result } = await submit(warm, { email: `person${i}@example.com`, businessName: `Shop ${i} Pty Ltd` }, { memoryAllow: allow })
      statuses.push(result.status)
    }
    expect(statuses.slice(0, 3)).toEqual([200, 200, 200])
    expect(statuses[3]).toBe(429)
    expect(warm.leads).toHaveLength(3)

    const cold = createRepo(3)
    const { result } = await submit(cold, { email: 'fresh@example.com', businessName: 'Fresh Shop Pty Ltd' }, { memoryAllow: () => true })
    expect(result).toEqual({ status: 429, body: { error: 'Too many requests. Please try again later.' } })
    expect(cold.leads).toHaveLength(0)
    expect(cold.rateKeys[0]?.startsWith('ip:')).toBe(true)
    expect(cold.rateKeys[0]).not.toContain(IP)
  })

  it('T-06 blocks the same email or the same normalised business', async () => {
    const store = createRepo()
    const first = await submit(store)
    const sameEmail = await submit(store, { email: ' JANE@acme.com.au ', businessName: 'Another Co' })
    expect(first.result.status).toBe(200)
    expect(sameEmail.result).toMatchObject({ status: 409, body: { code: 'already_requested' } })

    const other = createRepo()
    await submit(other, { email: 'owner@acme.com.au', businessName: 'Acme Plumbing Pty Ltd' })
    const sameBusiness = await submit(other, { email: 'boss@elsewhere.com.au', businessName: 'acme plumbing, pty. ltd.' })
    expect(sameBusiness.result.status).toBe(409)
    expect(other.leads).toHaveLength(1)
    expect(normalizeEmail(' JANE@acme.com.au ')).toBe(other.leads[0] ? normalizeEmail('jane@acme.com.au') : '')
    expect(normalizeBusinessName('acme plumbing, pty. ltd.')).toBe(normalizeBusinessName('Acme Plumbing Pty Ltd'))
  })

  it('T-15 stores an internal draft and answers without the draft or an email', async () => {
    const store = createRepo()
    const { result, alerts, seen, logs } = await submit(store)
    expect(result).toEqual({ status: 200, body: { success: true, emailSent: false } })
    expect(JSON.stringify(result.body)).not.toContain('audit_markdown')
    expect(JSON.stringify(result.body)).not.toContain('Missed calls were stated')
    expect(store.leads).toHaveLength(1)
    expect(store.leads[0]?.tenant_id).toBe(TENANT)
    expect(store.leads[0]?.status).toBe('audit_drafted')
    expect(store.leads[0]?.score).toBe(72)
    expect(store.drafts[0]).toMatchObject({ status: 'draft', tenant_id: TENANT })
    expect(store.activities.map(item => item.type).sort()).toEqual(['audit_draft', 'form_submit', 'qualification', 'telegram_alert'])
    expect(store.workflows[0]).toMatchObject({ status: 'notified', step: 'telegram' })
    expect(JSON.stringify(seen[0])).not.toContain('jane@acme.com.au')
    expect(JSON.stringify(seen[0])).not.toContain('0400000000')
    expect(alerts[0]).toContain('Jane Smith')
    expect(alerts[0]).toContain('Acme Plumbing Pty Ltd')
    expect(alerts[0]).toContain('Fit high · score 72')
    expect(alerts[0]).toContain('/admin/audits/')
    expect(alerts[0]).not.toContain('0400000000')
    expect(alerts[0]).not.toContain('jane@acme.com.au')
    expect(alerts[0]).not.toContain('on the tools')
    expect(alerts[0]).not.toContain('## Internal')
    expect(alerts[0]).not.toContain('SecretBrowser/9')
    expect(logs.join(' ')).not.toContain('jane@acme.com.au')
    expect(logs.join(' ')).not.toContain('0400000000')
    expect(logs.join(' ')).not.toContain('SecretBrowser/9')
  })

  it('T-16 keeps a stored lead when Gemini fails', async () => {
    const store = createRepo()
    const { result } = await submit(store, {}, { qualify: async () => ({ ok: false, error: 'Gemini HTTP 500' }) })
    expect(result).toEqual({ status: 200, body: { success: true, emailSent: false } })
    expect(store.leads[0]?.status).toBe('stored')
    expect(store.drafts).toHaveLength(0)
    expect(store.workflows[0]).toMatchObject({ status: 'failed', step: 'gemini' })
  })

  it('T-17 keeps the lead and the draft when Telegram fails', async () => {
    const store = createRepo()
    const { result } = await submit(store, {}, { notify: async () => { throw new Error('Telegram HTTP 500') } })
    expect(result.status).toBe(200)
    expect(store.leads[0]?.status).toBe('audit_drafted')
    expect(store.drafts[0]?.status).toBe('draft')
    expect(store.workflows[0]).toMatchObject({ status: 'failed', step: 'telegram' })
    expect(store.activities.some(item => item.type === 'telegram_alert' && JSON.stringify(item.payload) === '{"delivered":false}')).toBe(true)
  })

  it('T-30 accepts Brisbane today and today+14, and rejects the days outside that window', async () => {
    const inside = createRepo()
    const today = await submit(inside, { email: 'today@example.com', businessName: 'Today Co', preferredDate: brisbaneDay(NOW, 0) })
    const last = await submit(inside, { email: 'last@example.com', businessName: 'Last Co', preferredDate: brisbaneDay(NOW, 14) })
    expect(today.result.status).toBe(200)
    expect(last.result.status).toBe(200)

    const outside = createRepo()
    const tomorrowTooFar = await submit(outside, { preferredDate: brisbaneDay(NOW, 15) })
    const yesterday = await submit(outside, { preferredDate: brisbaneDay(NOW, -1) })
    expect(tomorrowTooFar.result.status).toBe(422)
    expect(yesterday.result.status).toBe(422)
    expect(outside.leads).toHaveLength(0)
  })

  it('T-36 stores an HMAC of the IP, never the address itself', async () => {
    const store = createRepo()
    await submit(store)
    const hash = store.leads[0]?.ip_hash
    expect(hash).toMatch(/^[a-f0-9]{64}$/)
    expect(hash).toBe(hashIp(IP, 'test-secret'))
    expect(hash).not.toContain(IP)
    expect(store.leads[0]?.user_agent).toBe('SecretBrowser/9')
  })

  it('returns 503 when the clients project is not configured and 409 on a unique race', async () => {
    const store = createRepo()
    const missing = await submit(store, {}, { repo: null })
    expect(missing.result).toEqual({ status: 503, body: { error: SERVICE_UNAVAILABLE } })
    expect(store.leads).toHaveLength(0)

    store.setForceUnique(true)
    const raced = await submit(store, { email: 'race@example.com', businessName: 'Race Co' })
    expect(raced.result.status).toBe(409)
  })

  it('emails the internal address with the lead fields after insert_ok', async () => {
    useMailEnv()
    const store = createRepo()
    const { result, alerts } = await submit(store)
    expect(result).toEqual({ status: 200, body: { success: true, emailSent: false } })
    expect(send).toHaveBeenCalledTimes(1)
    const payload = send.mock.calls[0]?.[0] as {
      from: string
      to: string
      cc?: string
      bcc?: string
      replyTo: string
      subject: string
      html: string
    }
    expect(payload.from).toBe('CYTRON <hello@cytronai.com>')
    expect(payload.to).toBe(INTERNAL_TO)
    expect(payload.replyTo).toBe('jane@acme.com.au')
    expect(payload.subject).toBe('New free-audit request: Jane Smith / Acme Plumbing Pty Ltd')
    expect(payload.html).toContain('Jane Smith')
    expect(payload.html).toContain('Acme Plumbing Pty Ltd')
    expect(payload.html).toContain('jane@acme.com.au')
    expect(payload.html).toContain('0400000000')
    expect(payload.html).toContain('https://acme.example')
    expect(payload.html).toContain('We miss calls while on the tools.')
    expect(payload.html).toContain(`https://preview.example/admin/audits/${store.leads[0]?.id}`)
    expect(alerts[0]).toContain('Jane Smith')
    expect(alerts[0]).toContain(`/admin/audits/${store.leads[0]?.id}`)
    expect(alerts[0]).not.toContain('jane@acme.com.au')
  })

  it('never addresses the internal email to the lead', async () => {
    useMailEnv()
    const store = createRepo()
    await submit(store)
    const payload = send.mock.calls[0]?.[0] as { to?: unknown; cc?: unknown; bcc?: unknown; replyTo?: unknown }
    const recipients = [payload.to, payload.cc, payload.bcc].flat().filter(Boolean)
    expect(recipients).toEqual([INTERNAL_TO])
    expect(recipients).not.toContain('jane@acme.com.au')
    expect(JSON.stringify(recipients)).not.toContain('jane@acme.com.au')
  })

  it('does not send an internal email when the insert fails', async () => {
    useMailEnv()
    const failed = createRepo()
    failed.repo.insertLead = async () => {
      throw new StorageError('insert_failed')
    }
    const failure = await submit(failed)
    expect(failure.result).toEqual({ status: 500, body: { error: 'Could not save your request. Please try again.' } })
    expect(send).not.toHaveBeenCalled()

    const raced = createRepo()
    raced.setForceUnique(true)
    const race = await submit(raced, { email: 'race@example.com', businessName: 'Race Co' })
    expect(race.result.status).toBe(409)
    expect(send).not.toHaveBeenCalled()
  })

  it('returns the normal success response when the internal email throws', async () => {
    useMailEnv()
    send.mockRejectedValue(new Error('resend down'))
    const store = createRepo()
    const { result } = await submit(store)
    expect(result).toEqual({ status: 200, body: { success: true, emailSent: false } })
    expect(store.leads).toHaveLength(1)
    expect(store.leads[0]?.status).toBe('audit_drafted')
    expect(store.drafts).toHaveLength(1)
    const logged = consoleError?.mock.calls.map(call => call.map(item => String(item)).join(' ')).join('\n') ?? ''
    expect(logged).toContain('Email notification rejected')
    expect(logged).not.toContain('re_test_key')
  })

  it('returns the normal success response when Resend returns an error', async () => {
    useMailEnv()
    send.mockResolvedValue({ data: null, error: { message: 'invalid from', name: 'validation_error' } })
    const store = createRepo()
    const { result } = await submit(store, { email: 'resend-error@example.com', businessName: 'Resend Error Co' })
    expect(result).toEqual({ status: 200, body: { success: true, emailSent: false } })
    expect(store.leads[0]?.status).toBe('audit_drafted')
    const logged = consoleError?.mock.calls.map(call => call.map(item => String(item)).join(' ')).join('\n') ?? ''
    expect(logged).toContain('Email notification error')
    expect(logged).not.toContain('re_test_key')
  })

  it('still succeeds when Resend is not configured', async () => {
    delete process.env.RESEND_API_KEY
    const store = createRepo()
    const { result } = await submit(store, { email: 'nokey@example.com', businessName: 'No Key Co' })
    expect(result).toEqual({ status: 200, body: { success: true, emailSent: false } })
    expect(send).not.toHaveBeenCalled()
    const logged = consoleWarn?.mock.calls.map(call => call.map(item => String(item)).join(' ')).join('\n') ?? ''
    expect(logged).toContain('RESEND_API_KEY not configured')
    expect(logged).not.toContain('re_test_key')
  })

  it('escapes lead-supplied fields in the internal email', async () => {
    useMailEnv()
    const store = createRepo()
    const { result } = await submit(store, {
      name: '<script>alert(1)</script>',
      businessName: `Tom & "Jerry"'s`,
      email: 'hostile@example.com',
      phone: '0400<&>000',
      responseProcess: '<img src=x onerror=alert(1)>',
    })
    expect(result.status).toBe(200)
    const html = send.mock.calls[0]?.[0].html as string
    expect(html.includes('<script>')).toBe(false)
    expect(html.includes('<img')).toBe(false)
    expect(html).toContain('&lt;script&gt;alert(1)&lt;/script&gt;')
    expect(html).toContain('Tom &amp; &quot;Jerry&quot;&#x27;s')
    expect(html).toContain('0400&lt;&amp;&gt;000')
    expect(html).toContain('&lt;img src=x onerror=alert(1)&gt;')
    expect(send.mock.calls[0]?.[0].to).toBe(INTERNAL_TO)
  })

  it('sends the internal email when qualification fails', async () => {
    useMailEnv()
    const store = createRepo()
    const { result } = await submit(store, { email: 'gemfail@example.com', businessName: 'Gem Fail Co' }, {
      qualify: async () => ({ ok: false, error: 'Gemini HTTP 500' }),
    })
    expect(result).toEqual({ status: 200, body: { success: true, emailSent: false } })
    expect(store.leads[0]?.status).toBe('stored')
    expect(send).toHaveBeenCalledTimes(1)
    expect(send.mock.calls[0]?.[0].to).toBe(INTERNAL_TO)
    expect(send.mock.calls[0]?.[0].html).toContain(`https://preview.example/admin/audits/${store.leads[0]?.id}`)
  })

  it('qualifies the lead while a slow Resend call is still in flight', async () => {
    useMailEnv()
    let release: (() => void) | undefined
    const gate = new Promise<void>(resolve => {
      release = resolve
    })
    send.mockImplementation(() => gate.then(() => ({ data: { id: 'email_1' }, error: null })))
    let qualified = false
    const store = createRepo()
    const pending = submit(store, { email: 'slow@example.com', businessName: 'Slow Co' }, {
      qualify: async () => {
        qualified = true
        return { ok: true, data: draft }
      },
    })
    let settled: Awaited<ReturnType<typeof submit>> | undefined
    try {
      await vi.waitFor(() => expect(qualified).toBe(true))
      expect(send).toHaveBeenCalledTimes(1)
    } finally {
      release?.()
      settled = await pending
    }
    expect(settled.result).toEqual({ status: 200, body: { success: true, emailSent: false } })
  })

  it('drops unsafe log fields (T-37)', () => {
    const lines: string[] = []
    const original = console.info
    console.info = (...args: unknown[]) => { lines.push(args.map(arg => typeof arg === 'string' ? arg : JSON.stringify(arg)).join(' ')) }
    logRoute('[lead-audit]', 'insert_ok', { lead_id: 'abc', email: 'jane@acme.com.au', phone: '0400000000', token: 'secret' })
    console.info = original
    expect(lines[0]).toContain('insert_ok')
    expect(lines[0]).toContain('abc')
    expect(lines[0]).not.toContain('jane@acme.com.au')
    expect(lines[0]).not.toContain('0400000000')
    expect(lines[0]).not.toContain('secret')
  })
})
