import { NextResponse } from 'next/server'
import { forbidden, getAdminClient, getRequestUser, isCompanyAdminEmail, unauthorized } from '@/lib/auth'
import { downloadDecision } from '@/lib/portal/access'
import { PORTAL_BUCKET } from '@/lib/portal/files'
import { downloadBodySchema } from '@/lib/portal/validation'

export const dynamic = 'force-dynamic'

const EXPIRES_IN = 120

export async function POST(request: Request) {
  const user = await getRequestUser()
  if (!user) return unauthorized()
  if (!isCompanyAdminEmail(user.email)) return forbidden()

  const parsed = downloadBodySchema.safeParse(await request.json().catch(() => null))
  if (!parsed.success) return NextResponse.json({ error: 'File not found' }, { status: 404 })

  const admin = getAdminClient()
  const media = await admin
    .from('content_submission_media')
    .select('id, client_id, storage_path')
    .eq('id', parsed.data.mediaId)
    .maybeSingle()

  const decision = downloadDecision({
    isAdmin: true,
    media: media.data ? { clientId: media.data.client_id, storagePath: media.data.storage_path } : null,
  })
  if (!decision.ok) return NextResponse.json({ error: decision.error }, { status: decision.status })

  const signed = await admin.storage.from(PORTAL_BUCKET).createSignedUrl(decision.path, EXPIRES_IN)
  if (signed.error || !signed.data?.signedUrl) {
    return NextResponse.json({ error: 'That file is not available.' }, { status: 404 })
  }
  return NextResponse.json({ url: signed.data.signedUrl, expiresIn: EXPIRES_IN })
}
