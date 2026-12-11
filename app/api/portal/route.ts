import { NextResponse } from 'next/server'
import { getRequestSupabase, isCompanyAdminEmail } from '@/lib/auth'
import { isMissingPortalSchema, readCompanyName } from '@/lib/portal/access'
import { mapMedia, mapPost, mapSubmission } from '@/lib/portal/map'
import { SAMPLE_POSTS } from '@/lib/portal/samples'
import type { PortalHome, PortalMedia } from '@/lib/portal/types'
import { formatWeekLabel, weekStartISO } from '@/lib/portal/week'

export const dynamic = 'force-dynamic'

function unavailable(message: string, status: number) {
  return NextResponse.json({ error: message }, { status })
}

export async function GET() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  if (!url || !key) return unavailable('Sign-in is not available right now.', 503)

  const supabase = await getRequestSupabase()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return unavailable('Unauthorized', 401)

  const weekStart = weekStartISO()
  const weekLabel = formatWeekLabel(weekStart)
  const { data: member } = await supabase
    .from('company_members')
    .select('companies(name)')
    .eq('user_id', user.id)
    .maybeSingle()

  const base = {
    email: user.email ?? '',
    companyName: readCompanyName(member),
    isAdmin: isCompanyAdminEmail(user.email),
    weekStart,
    weekLabel,
  }

  const submissionQuery = await supabase
    .from('content_submissions')
    .select('id, week_start, narrative, notes, preferred_days, status, created_at')
    .eq('client_id', user.id)
    .eq('week_start', weekStart)
    .maybeSingle()

  if (isMissingPortalSchema(submissionQuery.error)) {
    const body: PortalHome = {
      ...base,
      setupRequired: true,
      submission: null,
      posts: SAMPLE_POSTS,
      usingExamples: true,
    }
    return NextResponse.json(body)
  }
  if (submissionQuery.error) return unavailable('Could not load your week.', 500)

  let media: PortalMedia[] = []
  if (submissionQuery.data) {
    const mediaQuery = await supabase
      .from('content_submission_media')
      .select('id, file_name, mime_type, size_bytes, kind, storage_path')
      .eq('submission_id', submissionQuery.data.id)
      .order('created_at', { ascending: true })
    if (mediaQuery.error && !isMissingPortalSchema(mediaQuery.error)) {
      return unavailable('Could not load your files.', 500)
    }
    media = (mediaQuery.data ?? []).map(mapMedia).filter((item): item is PortalMedia => item !== null)
  }

  const postsQuery = await supabase
    .from('scheduled_posts')
    .select('id, is_sample, caption, hashtags, platforms, status, scheduled_for, preview_label, preview_path, client_feedback')
    .eq('client_id', user.id)
    .order('created_at', { ascending: false })

  if (isMissingPortalSchema(postsQuery.error)) {
    const body: PortalHome = {
      ...base,
      setupRequired: true,
      submission: submissionQuery.data ? mapSubmission(submissionQuery.data, media) : null,
      posts: SAMPLE_POSTS,
      usingExamples: true,
    }
    return NextResponse.json(body)
  }
  if (postsQuery.error) return unavailable('Could not load your posts.', 500)

  const posts = (postsQuery.data ?? []).map(mapPost).filter((item): item is NonNullable<typeof item> => item !== null)
  const usingExamples = posts.length === 0
  const body: PortalHome = {
    ...base,
    setupRequired: false,
    submission: submissionQuery.data ? mapSubmission(submissionQuery.data, media) : null,
    posts: usingExamples ? SAMPLE_POSTS : posts,
    usingExamples,
  }
  return NextResponse.json(body)
}
