import { NextResponse } from 'next/server'
import { getRequestSupabase } from '@/lib/auth'
import { mapPlatforms } from '@/lib/portal/map'
import { reviewDecision } from '@/lib/portal/review'
import { isSamplePostId } from '@/lib/portal/samples'
import type { PortalPlatform } from '@/lib/portal/types'
import { postReviewSchema } from '@/lib/portal/validation'

export const dynamic = 'force-dynamic'

export async function PATCH(request: Request, context: { params: Promise<{ id: string }> }) {
  const { id } = await context.params
  if (isSamplePostId(id)) {
    return NextResponse.json({ error: 'Example posts are not saved.' }, { status: 400 })
  }

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  if (!url || !key) return NextResponse.json({ error: 'Sign-in is not available right now.' }, { status: 503 })

  const supabase = await getRequestSupabase()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const parsed = postReviewSchema.safeParse(await request.json().catch(() => null))
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.issues[0]?.message ?? 'Check the form and try again.' }, { status: 400 })
  }

  const { data: row } = await supabase
    .from('scheduled_posts')
    .select('id, status, platforms, is_sample')
    .eq('id', id)
    .eq('client_id', user.id)
    .maybeSingle()

  const decision = reviewDecision({
    post: row
      ? {
          status: row.status,
          platforms: mapPlatforms(row.platforms) as PortalPlatform[],
          sample: Boolean(row.is_sample),
        }
      : null,
    action: parsed.data.action,
    tiktok: parsed.data.action === 'approve' ? parsed.data.tiktok : undefined,
    feedback: parsed.data.action === 'changes' ? parsed.data.feedback : undefined,
    reviewedAt: new Date().toISOString(),
  })
  if (!decision.ok) return NextResponse.json({ error: decision.error }, { status: decision.status })

  const updated = await supabase
    .from('scheduled_posts')
    .update(decision.patch)
    .eq('id', id)
    .eq('client_id', user.id)
    .select('id, status')
    .maybeSingle()

  if (updated.error || !updated.data) {
    return NextResponse.json({ error: 'Those settings could not be saved.' }, { status: 400 })
  }
  return NextResponse.json({ id: updated.data.id, status: updated.data.status })
}
