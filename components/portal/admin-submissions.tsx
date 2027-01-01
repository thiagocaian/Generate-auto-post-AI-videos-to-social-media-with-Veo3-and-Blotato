'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { CytronLogo } from '@/components/site'
import { SUBMISSION_STATUSES } from '@/lib/portal/access'
import { submissionStatusLabel } from '@/lib/portal/labels'
import { formatWeekLabel } from '@/lib/portal/week'
import { cardClass, fieldClass, mutedClass, pageClass, primaryBtn, secondaryBtn } from './styles'

type AdminMedia = {
  id: string
  fileName: string
  mimeType: string
  sizeBytes: number
  kind: 'image' | 'video'
}

type AdminSubmission = {
  id: string
  clientId: string
  clientEmail: string
  weekStart: string
  narrative: string
  notes: string
  preferredDays: string[]
  status: string
  createdAt: string
  media: AdminMedia[]
}

export function AdminSubmissions() {
  const [rows, setRows] = useState<AdminSubmission[] | null>(null)
  const [setupRequired, setSetupRequired] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [notice, setNotice] = useState<string | null>(null)

  async function load() {
    const response = await fetch('/api/admin/submissions', { cache: 'no-store' })
    const body = await response.json().catch(() => null)
    if (response.status === 401) {
      window.location.href = '/login'
      return
    }
    if (!response.ok) {
      setError(typeof body?.error === 'string' ? body.error : 'You do not have access to client submissions.')
      setRows([])
      return
    }
    setSetupRequired(Boolean(body.setupRequired))
    setRows(body.submissions ?? [])
  }

  useEffect(() => {
    void load()
  }, [])

  async function setStatus(submissionId: string, status: string) {
    setNotice(null)
    const response = await fetch('/api/admin/submissions/status', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ submissionId, status }),
    })
    const body = await response.json().catch(() => null)
    if (!response.ok) {
      setNotice(typeof body?.error === 'string' ? body.error : 'Could not update that status.')
      return
    }
    setRows(current => (current ?? []).map(row => row.id === submissionId ? { ...row, status } : row))
  }

  async function download(mediaId: string) {
    setNotice(null)
    const response = await fetch('/api/admin/submissions/download', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ mediaId }),
    })
    const body = await response.json().catch(() => null)
    if (!response.ok || typeof body?.url !== 'string') {
      setNotice(typeof body?.error === 'string' ? body.error : 'That file is not available.')
      return
    }
    window.open(body.url, '_blank', 'noopener,noreferrer')
  }

  const groups = new Map<string, AdminSubmission[]>()
  for (const row of rows ?? []) {
    const key = row.clientEmail
    groups.set(key, [...(groups.get(key) ?? []), row])
  }

  return (
    <div className={pageClass}>
      <header className="border-b border-[#e7e6f0] bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
          <div className="flex items-center gap-2.5">
            <CytronLogo size={32} />
            <div>
              <p className="text-sm font-semibold">Cytron</p>
              <p className="text-xs text-[#5c6178]">Client submissions</p>
            </div>
          </div>
          <div className="flex gap-4 text-sm font-semibold text-[#3f37a2]">
            <Link href="/dashboard">Portal</Link>
            <Link href="/admin">Admin</Link>
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-6xl space-y-5 px-5 py-8">
        <h1 className="text-3xl font-semibold tracking-tight">All submissions</h1>
        <p className={mutedClass}>Every client&apos;s weekly photos, video, and notes. Download links expire after two minutes.</p>
        {setupRequired && <p className={cardClass}>Submissions are not available yet.</p>}
        {error && <p className={mutedClass}>{error}</p>}
        {notice && <p className={mutedClass} role="status">{notice}</p>}
        {rows === null && <p className={mutedClass}>Loading…</p>}
        {rows && rows.length === 0 && !error && <p className={mutedClass}>No submissions yet.</p>}
        {Array.from(groups.entries()).map(([email, items]) => (
          <section key={email} className="space-y-3">
            <h2 className="text-lg font-semibold">{email}</h2>
            {items.map(item => (
              <article key={item.id} className={cardClass}>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="font-semibold">{formatWeekLabel(item.weekStart)}</p>
                    <p className="text-xs text-[#5c6178]">{new Date(item.createdAt).toLocaleString('en-AU')}</p>
                  </div>
                  <label className="text-sm font-semibold">
                    Status{' '}
                    <select
                      className={`${fieldClass} mt-1`}
                      value={item.status}
                      onChange={event => void setStatus(item.id, event.target.value)}
                    >
                      {SUBMISSION_STATUSES.map(status => (
                        <option key={status} value={status}>{submissionStatusLabel(status)}</option>
                      ))}
                    </select>
                  </label>
                </div>
                <p className="mt-3 text-sm">{item.narrative}</p>
                {item.notes && <p className={`mt-2 ${mutedClass}`}>Notes: {item.notes}</p>}
                {item.preferredDays.length > 0 && (
                  <p className={`mt-2 ${mutedClass}`}>Preferred days: {item.preferredDays.join(', ')}</p>
                )}
                <ul className="mt-4 space-y-2">
                  {item.media.map(file => (
                    <li key={file.id} className="flex flex-wrap items-center justify-between gap-2 text-sm">
                      <span>{file.fileName} · {file.kind === 'video' ? 'Video' : 'Photo'} · {Math.ceil(file.sizeBytes / 1024)} KB</span>
                      <button type="button" className={secondaryBtn} onClick={() => void download(file.id)}>Download</button>
                    </li>
                  ))}
                  {item.media.length === 0 && <li className={mutedClass}>No files.</li>}
                </ul>
              </article>
            ))}
          </section>
        ))}
        <Link href="/dashboard" className={primaryBtn}>Back to the portal</Link>
      </main>
    </div>
  )
}
