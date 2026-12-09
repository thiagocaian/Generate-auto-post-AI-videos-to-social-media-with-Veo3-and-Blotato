import { NextResponse } from 'next/server'
import { forbidden, getAdminClient, getRequestUser, isCompanyAdminEmail, unauthorized } from '@/lib/auth'
import { isMissingPortalSchema } from '@/lib/portal/access'
import { mapMedia } from '@/lib/portal/map'
import type { PortalMedia } from '@/lib/portal/types'

export const dynamic = 'force-dynamic'

type MediaRow = {
  id: string
  file_name: string
  mime_type: string
  size_bytes: number
  kind: string
  storage_path: string
}

export async function GET() {
  const user = await getRequestUser()
  if (!user) return unauthorized()
  if (!isCompanyAdminEmail(user.email)) return forbidden()

  const admin = getAdminClient()
  const listed = await admin
    .from('content_submissions')
    .select('id, client_id, week_start, narrative, notes, preferred_days, status, created_at, content_submission_media(id, file_name, mime_type, size_bytes, kind, storage_path)')
    .order('created_at', { ascending: false })
    .limit(200)

  if (isMissingPortalSchema(listed.error)) {
    return NextResponse.json({ setupRequired: true, submissions: [] })
  }
  if (listed.error) return NextResponse.json({ error: 'Could not load submissions.' }, { status: 500 })

  const emails = new Map<string, string>()
  for (let page = 1; page <= 5; page += 1) {
    const { data, error } = await admin.auth.admin.listUsers({ page, perPage: 200 })
    if (error || !data?.users?.length) break
    for (const account of data.users) emails.set(account.id, account.email ?? account.id)
    if (data.users.length < 200) break
  }

  const submissions = (listed.data ?? []).map(row => {
    const mediaRows = (row.content_submission_media ?? []) as MediaRow[]
    const media = mediaRows.map(mapMedia).filter((item): item is PortalMedia => item !== null)
    return {
      id: row.id,
      clientId: row.client_id,
      clientEmail: emails.get(row.client_id) ?? 'Unknown login',
      weekStart: row.week_start,
      narrative: row.narrative,
      notes: row.notes ?? '',
      preferredDays: row.preferred_days ?? [],
      status: row.status,
      createdAt: row.created_at,
      media: media.map(item => ({
        id: item.id,
        fileName: item.fileName,
        mimeType: item.mimeType,
        sizeBytes: item.sizeBytes,
        kind: item.kind,
      })),
    }
  })

  return NextResponse.json({ setupRequired: false, submissions })
}
