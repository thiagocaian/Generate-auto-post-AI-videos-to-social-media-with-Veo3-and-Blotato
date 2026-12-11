import { NextResponse } from 'next/server'
import { forbidden, getAdminClient, getRequestUser, isCompanyAdminEmail, unauthorized } from '@/lib/auth'
import { submissionStatusSchema } from '@/lib/portal/validation'

export const dynamic = 'force-dynamic'

export async function PATCH(request: Request) {
  const user = await getRequestUser()
  if (!user) return unauthorized()
  if (!isCompanyAdminEmail(user.email)) return forbidden()

  const parsed = submissionStatusSchema.safeParse(await request.json().catch(() => null))
  if (!parsed.success) return NextResponse.json({ error: 'Choose a valid status.' }, { status: 400 })

  const admin = getAdminClient()
  const updated = await admin
    .from('content_submissions')
    .update({ status: parsed.data.status })
    .eq('id', parsed.data.submissionId)
    .select('id, status')
    .maybeSingle()

  if (updated.error || !updated.data) return NextResponse.json({ error: 'Could not update that submission.' }, { status: 400 })
  return NextResponse.json({ id: updated.data.id, status: updated.data.status })
}
