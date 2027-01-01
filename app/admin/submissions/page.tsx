import type { Metadata } from 'next'
import { AdminSubmissions } from '@/components/portal/admin-submissions'

export const metadata: Metadata = {
  title: 'Client submissions | Cytron',
  robots: { index: false, follow: false },
}

export default function AdminSubmissionsPage() {
  return <AdminSubmissions />
}
