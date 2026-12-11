import type { Metadata } from 'next'
import { AccountsView } from '@/components/portal/accounts-view'

export const metadata: Metadata = {
  title: 'Connected accounts | Cytron',
  robots: { index: false, follow: false },
}

export default function AccountsPage() {
  return <AccountsView />
}
