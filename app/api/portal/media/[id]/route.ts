import { NextResponse } from 'next/server'
import { getRequestSupabase } from '@/lib/auth'
import { submissionEditable } from '@/lib/portal/access'
import { PORTAL_BUCKET } from '@/lib/portal/files'

export const dynamic = 'force-dynamic'

export async function DELETE(_request: Request, context: { params: Promise<{ id: string }> }) {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  if (!url || !key) return NextResponse.json({ error: 'Sign-in is not available right now.' }, { status: 503 })

  const supabase = await getRequestSupabase()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { data: media } = await supabase
    .from('content_submission_media')
    .select('id, storage_path, submission_id')
    .eq('id', (await context.params).id)
    .maybeSingle()
  if (!media) return NextResponse.json({ error: 'File not found' }, { status: 404 })

  const { data: submission } = await supabase
    .from('content_submissions')
    .select('status')
    .eq('id', media.submission_id)
    .maybeSingle()
  if (!submission || !submissionEditable(submission.status)) {
    return NextResponse.json({ error: 'This week can no longer be edited.' }, { status: 409 })
  }

  await supabase.storage.from(PORTAL_BUCKET).remove([media.storage_path])
  const removed = await supabase
    .from('content_submission_media')
    .delete()
    .eq('id', media.id)
    .select('id')
  if (removed.error || !removed.data?.length) {
    return NextResponse.json({ error: 'Could not remove that file.' }, { status: 400 })
  }
  return NextResponse.json({ ok: true })
}
