'use client'

import { useMemo, useState } from 'react'
import { submissionEditable } from '@/lib/portal/access'
import { PORTAL_BUCKET, validatePortalFile } from '@/lib/portal/files'
import { PREFERRED_DAY_OPTIONS, submissionStatusLabel } from '@/lib/portal/labels'
import { usePortal } from './provider'
import { cardClass, eyebrowClass, fieldClass, labelClass, mutedClass, primaryBtn } from './styles'

type LocalFile = { key: string; file: File; error?: string }

export function SendForm() {
  const { home, loading, error, reload } = usePortal()
  const [narrative, setNarrative] = useState<string | null>(null)
  const [notes, setNotes] = useState<string | null>(null)
  const [days, setDays] = useState<string[] | null>(null)
  const [files, setFiles] = useState<LocalFile[]>([])
  const [message, setMessage] = useState<string | null>(null)
  const [saving, setSaving] = useState(false)

  const saved = home?.submission
  const narrativeValue = narrative ?? saved?.narrative ?? ''
  const notesValue = notes ?? saved?.notes ?? ''
  const dayValue = days ?? saved?.preferredDays ?? []
  const editable = !saved || submissionEditable(saved.status)

  const accept = '.jpg,.jpeg,.png,.heic,.heif,.mp4,.mov'

  function addFiles(list: FileList | File[]) {
    const next: LocalFile[] = []
    Array.from(list).forEach((file, index) => {
      const checked = validatePortalFile({ name: file.name, type: file.type, size: file.size })
      next.push({
        key: `${file.name}-${file.size}-${index}-${file.lastModified}`,
        file,
        error: checked.ok ? undefined : checked.error,
      })
    })
    setFiles(current => [...current, ...next].slice(0, 12))
  }

  function toggleDay(id: string) {
    setDays(current => {
      const base = current ?? saved?.preferredDays ?? []
      return base.includes(id) ? base.filter(day => day !== id) : [...base, id]
    })
  }

  const blocked = useMemo(() => files.some(item => item.error), [files])

  async function onSubmit(event: React.FormEvent) {
    event.preventDefault()
    if (!home || home.setupRequired || !editable) return
    setSaving(true)
    setMessage(null)
    try {
      const response = await fetch('/api/portal/submissions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          narrative: narrativeValue,
          notes: notesValue,
          preferredDays: dayValue,
          files: files.filter(item => !item.error).map(item => ({
            clientKey: item.key,
            name: item.file.name,
            type: item.file.type,
            size: item.file.size,
          })),
        }),
      })
      const body = await response.json().catch(() => null)
      if (!response.ok) {
        setMessage(typeof body?.error === 'string' ? body.error : 'Could not save this week.')
        setSaving(false)
        return
      }
      const uploads = (body?.uploads ?? []) as { clientKey: string; path: string; mime: string; mediaId?: string }[]
      const { supabase } = await import('@/lib/supabase')
      const failed: string[] = []
      for (const upload of uploads) {
        const match = files.find(item => item.key === upload.clientKey)
        if (!match) continue
        const result = await supabase.storage.from(PORTAL_BUCKET).upload(upload.path, match.file, {
          contentType: upload.mime,
          upsert: false,
        })
        if (result.error) {
          failed.push(match.file.name)
          if (upload.mediaId) {
            await fetch(`/api/portal/media/${upload.mediaId}`, { method: 'DELETE' })
          }
        }
      }
      setFiles([])
      await reload()
      setMessage(failed.length
        ? `Your note was saved. These files did not upload: ${failed.join(', ')}. Try them again.`
        : 'Saved. Cytron has this week\'s content.')
    } catch {
      setMessage('Could not save this week. Check your connection and try again.')
    }
    setSaving(false)
  }

  async function removeSaved(id: string) {
    const response = await fetch(`/api/portal/media/${id}`, { method: 'DELETE' })
    if (!response.ok) {
      const body = await response.json().catch(() => null)
      setMessage(typeof body?.error === 'string' ? body.error : 'Could not remove that file.')
      return
    }
    await reload()
  }

  if (loading) return <p className={mutedClass}>Loading the form…</p>
  if (error || !home) return <p className={mutedClass}>{error || 'Could not load the form.'}</p>

  return (
    <form className="space-y-6" onSubmit={onSubmit}>
      <div>
        <p className={eyebrowClass}>Intake</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight">Send this week&apos;s content</h1>
        <p className={`mt-2 max-w-2xl ${mutedClass}`}>{home.weekLabel}. Photos and video stay private to your login and to Cytron.</p>
      </div>

      {saved && (
        <p className={mutedClass}>
          Status: {submissionStatusLabel(saved.status)}
          {!editable && ' This week is locked. Contact Cytron if something needs to change.'}
        </p>
      )}

      <section className={cardClass}>
        <label className={labelClass} htmlFor="narrative">What happened this week, offers, events</label>
        <textarea
          id="narrative"
          className={`${fieldClass} min-h-36`}
          value={narrativeValue}
          onChange={event => setNarrative(event.target.value)}
          maxLength={4000}
          required
          disabled={!editable || home.setupRequired}
          placeholder="A few sentences is enough. What should people see this week?"
        />
        <label className={`${labelClass} mt-5`} htmlFor="notes">Notes for Cytron</label>
        <textarea
          id="notes"
          className={`${fieldClass} min-h-24`}
          value={notesValue}
          onChange={event => setNotes(event.target.value)}
          maxLength={1000}
          disabled={!editable || home.setupRequired}
          placeholder="Optional. Anything we should avoid, tag, or hold back."
        />
        <fieldset className="mt-5" disabled={!editable || home.setupRequired}>
          <legend className={labelClass}>Preferred posting days</legend>
          <div className="flex flex-wrap gap-2">
            {PREFERRED_DAY_OPTIONS.map(day => {
              const on = dayValue.includes(day.id)
              return (
                <label key={day.id} className={`inline-flex min-h-11 cursor-pointer items-center rounded-lg px-3 text-sm font-semibold ${on ? 'bg-[#3f37a2] text-white' : 'bg-[#eeedf7] text-[#0f1222]'}`}>
                  <input
                    type="checkbox"
                    className="sr-only"
                    checked={on}
                    onChange={() => toggleDay(day.id)}
                  />
                  {day.label}
                </label>
              )
            })}
          </div>
          <p className={`mt-2 ${mutedClass}`}>Optional. We use these as a preference, not a guarantee.</p>
        </fieldset>
      </section>

      <section className={cardClass}>
        <h2 className="text-sm font-semibold uppercase tracking-wider">Photos and video</h2>
        <p className={`mt-2 ${mutedClass}`}>JPG, PNG, HEIC, MP4, or MOV. Photos up to 25 MB. Videos up to 200 MB. Up to 12 files a week.</p>
        <label className={`${primaryBtn} mt-4 cursor-pointer`}>
          Choose files
          <input
            type="file"
            className="sr-only"
            accept={accept}
            multiple
            disabled={!editable || home.setupRequired}
            onChange={event => {
              if (event.target.files) addFiles(event.target.files)
              event.target.value = ''
            }}
          />
        </label>
        <div
          className="mt-4 rounded-xl border border-dashed border-[#c9c5ff] bg-[#f6f5ff] px-4 py-8 text-center"
          onDragOver={event => event.preventDefault()}
          onDrop={event => {
            event.preventDefault()
            if (editable && !home.setupRequired) addFiles(event.dataTransfer.files)
          }}
        >
          <p className={mutedClass}>Or drop files here.</p>
        </div>
        {files.length > 0 && (
          <ul className="mt-4 space-y-2">
            {files.map(item => (
              <li key={item.key} className="flex items-center justify-between gap-3 text-sm">
                <span>
                  {item.file.name}
                  {item.error && <span className="ml-2 text-red-700">{item.error}</span>}
                </span>
                <button type="button" className="font-semibold text-[#3f37a2]" onClick={() => setFiles(current => current.filter(entry => entry.key !== item.key))}>
                  Remove
                </button>
              </li>
            ))}
          </ul>
        )}
        {saved && saved.media.length > 0 && (
          <ul className="mt-4 space-y-2">
            {saved.media.map(item => (
              <li key={item.id} className="flex items-center justify-between gap-3 rounded-lg bg-[#f6f5ff] px-3 py-2 text-sm">
                <span>{item.fileName} · {item.kind === 'video' ? 'Video' : 'Photo'}</span>
                {editable && (
                  <button type="button" className="font-semibold text-[#3f37a2]" onClick={() => void removeSaved(item.id)}>
                    Remove
                  </button>
                )}
              </li>
            ))}
          </ul>
        )}
      </section>

      {message && <p className={mutedClass} role="status">{message}</p>}
      <button type="submit" className={primaryBtn} disabled={saving || blocked || !editable || home.setupRequired}>
        {saving ? 'Saving…' : 'Save this week'}
      </button>
    </form>
  )
}
