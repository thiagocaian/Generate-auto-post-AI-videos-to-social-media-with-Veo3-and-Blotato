import { NextResponse } from 'next/server'
import { getRequestSupabase } from '@/lib/auth'
import { isMissingPortalSchema, submissionEditable } from '@/lib/portal/access'
import { validatePortalFile, validatePortalFileList } from '@/lib/portal/files'
import { buildStoragePath } from '@/lib/portal/review'
import { submissionBodySchema } from '@/lib/portal/validation'
import { weekStartISO } from '@/lib/portal/week'

export const dynamic = 'force-dynamic'

const setupMessage = 'Sending content is not available yet. Contact Cytron and we will take it from here.'

export async function POST(request: Request) {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  if (!url || !key) return NextResponse.json({ error: 'Sign-in is not available right now.' }, { status: 503 })

  const supabase = await getRequestSupabase()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const parsed = submissionBodySchema.safeParse(await request.json().catch(() => null))
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0]?.message ?? 'Check the form and try again.' }, { status: 400 })
  }

  const files = parsed.data.files ?? []
  const notes = parsed.data.notes ?? ''
  const preferredDays = Array.from(new Set(parsed.data.preferredDays ?? []))
  const weekStart = weekStartISO()

  const existing = await supabase
    .from('content_submissions')
    .select('id, status')
    .eq('client_id', user.id)
    .eq('week_start', weekStart)
    .maybeSingle()

  if (isMissingPortalSchema(existing.error)) {
    return NextResponse.json({ error: setupMessage, setupRequired: true }, { status: 503 })
  }
  if (existing.error) return NextResponse.json({ error: 'Could not save this week.' }, { status: 500 })
  if (existing.data && !submissionEditable(existing.data.status)) {
    return NextResponse.json({ error: 'This week is already with Cytron and can no longer be edited.' }, { status: 409 })
  }

  let alreadyStored = 0
  if (existing.data) {
    const counted = await supabase
      .from('content_submission_media')
      .select('id', { count: 'exact', head: true })
      .eq('submission_id', existing.data.id)
    if (counted.error) return NextResponse.json({ error: 'Could not check the files already sent.' }, { status: 500 })
    alreadyStored = counted.count ?? 0
  }

  const fileCheck = validatePortalFileList(files, alreadyStored)
  if (!fileCheck.ok) return NextResponse.json({ error: fileCheck.error }, { status: 400 })

  let submissionId = existing.data?.id
  if (!submissionId) {
    const inserted = await supabase
      .from('content_submissions')
      .insert({
        client_id: user.id,
        week_start: weekStart,
        narrative: parsed.data.narrative,
        notes,
        preferred_days: preferredDays,
      })
      .select('id')
      .single()
    if (isMissingPortalSchema(inserted.error)) {
      return NextResponse.json({ error: setupMessage, setupRequired: true }, { status: 503 })
    }
    if (inserted.error?.code === '23505') {
      return NextResponse.json({ error: 'This week was just saved. Refresh and try again.' }, { status: 409 })
    }
    if (inserted.error || !inserted.data) return NextResponse.json({ error: 'Could not save this week.' }, { status: 500 })
    submissionId = inserted.data.id
  } else {
    const updated = await supabase
      .from('content_submissions')
      .update({
        narrative: parsed.data.narrative,
        notes,
        preferred_days: preferredDays,
      })
      .eq('id', submissionId)
      .eq('client_id', user.id)
      .select('id')
      .maybeSingle()
    if (updated.error || !updated.data) {
      return NextResponse.json({ error: 'Could not update this week.' }, { status: 409 })
    }
  }

  const uploads: { clientKey: string; path: string; mime: string; mediaId: string }[] = []
  for (const file of files) {
    const checked = validatePortalFile(file)
    if (!checked.ok) return NextResponse.json({ error: checked.error }, { status: 400 })
    const storagePath = buildStoragePath(user.id, submissionId, checked.ext, crypto.randomUUID())
    const fileName = file.name.split(/[/\\]/).pop() || file.name
    const saved = await supabase
      .from('content_submission_media')
      .insert({
        submission_id: submissionId,
        client_id: user.id,
        storage_path: storagePath,
        file_name: fileName,
        mime_type: checked.mime,
        size_bytes: file.size,
        kind: checked.kind,
      })
      .select('id')
      .single()
    if (saved.error || !saved.data) {
      return NextResponse.json({
        error: 'Some files could not be registered. Refresh and send the missing ones again.',
        submissionId,
        uploads,
      }, { status: 500 })
    }
    uploads.push({ clientKey: file.clientKey, path: storagePath, mime: checked.mime, mediaId: saved.data.id })
  }

  return NextResponse.json({ submissionId, weekStart, uploads })
}
